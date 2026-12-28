"""Codex (Astra and Sol) spend per clean room, at API list price: fable-usage.py's twin.

Reads this machine's Codex rollouts (~/.codex/sessions/YYYY/MM/DD/*.jsonl,
sub-agent threads included). Each OpenAI response is counted once, by its
response_id in a token_usage_record (rollouts without those fall back to
token_count events and the turn's model). A rollout belongs to the clean room
it ran in (its cwd under ~/projects/game-demos). A job run from a scratch
folder belongs to the room in that folder's path, else to the room whose Claude
transcripts name the folder most, else to the room its own text names most. A run
in its own /private/tmp/<name>-XXXXXXXX folder (a blind playtest or critic) belongs
to the room whose rollouts name that folder most.

Codex, unlike Fable, records its weekly meter (rate_limits.primary.used_percent,
account-wide). Each rise of the meter is shared among the rooms by the Codex $
they spent since the previous rise, so % of a week is measured, not assumed.

  python3 -I codex-usage.py [--since ISO]   # markdown tables for fable-usage.md (default: START)

Every machine's rollouts read the same account meter, so the meter can't be
shared per machine and added up: two machines running Codex at once would
both claim the same rise. Each machine saves its timeline instead
(cleanroom-stats.py --save): stats/<machine>-codex-spend.csv, list-price $
per minute per room, and stats/<machine>-codex-meter.csv, the meter's new
highs. merged() shares the meter once over every machine's timeline.
A rise with no Codex spent in any timeline since the last one is
"(not in rollouts)": the account used elsewhere (the web, a machine that
never saved). Rollouts compressed to .jsonl.zst are read too.
"""
import bisect
import collections
import csv
import datetime
import importlib.util
import json
import math
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
from compression import zstd

HERE = pathlib.Path(__file__).resolve().parent
STATS = HERE / "stats"
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("fable_usage", HERE / "fable-usage.py")
fable_usage = importlib.util.module_from_spec(spec)  # machine() and its ALIASES
spec.loader.exec_module(fable_usage)
CODEX = pathlib.Path.home() / ".codex" / "sessions"
DEMOS = pathlib.Path.home() / "projects" / "game-demos"

# $/MTok list price, standard tier, short context (OpenAI pricing page, 2026-12-22):
# input, cached input, output. Output includes reasoning.
RATES = {
    "gpt-6.3-astra": (8, 0.40, 40),
    "gpt-6.2-astra": (8, 0.40, 40),
    "gpt-6.2-sol": (2, 0.10, 10),
    "gpt-6.1-sol": (2, 0.10, 10),
    "gpt-6-sol": (2, 0.20, 10),
}
# Folders that are a clean room's own work under another name.
ALSO = {"driftwood-astra-1": "driftwood"}
ROOM_CWD = re.compile(r"/projects/game-demos/([A-Za-z0-9-]+)")
ROOM_TEXT = re.compile(r"game-demos/([A-Za-z0-9-]+)-clean-room")
SCRATCH = re.compile(r"(/private/tmp/claude-501/[^\"\\]*?/scratchpad)")
SCRATCH_ROOM = re.compile(r"-game-demos-([A-Za-z0-9-]+-clean-room)/")
TMP = re.compile(r"/tmp/([a-z]+-[A-Za-z0-9]{8})\b")  # a run's own mktemp folder
IDLE = 10 * 60  # as cleanroom-stats.py: a longer gap between events is idle
# The first clean room (the Showcase, 11-25). Codex before it was other work,
# and its meter weeks would only blur the $ per 100% of a week.
START = "2026-11-25T00:00:00Z"


def family(model):
    """astra, sol or other (codex-auto-review and anything unpriced)."""
    for f in ("astra", "sol"):
        if model and f in model:
            return f
    return "other"


def cost(model, u):
    r = RATES.get(model)
    if not r:
        return 0.0
    cached = u.get("cached_input_tokens", 0) or 0
    fresh = (u.get("input_tokens", 0) or 0) - cached
    return (fresh * r[0] + cached * r[1] + (u.get("output_tokens", 0) or 0) * r[2]) / 1e6


def ts(s):
    return datetime.datetime.fromisoformat(s.replace("Z", "+00:00")).timestamp()


def zone(name):
    name = ALSO.get(name, name)
    return name.removesuffix("-clean-room").replace("-zone", "")


def is_room(name):
    return name.endswith("-clean-room") or name in ALSO


def scratch_rooms(keys):
    """{scratch folder: room}: the room its own path names, else the one whose Claude
    transcripts name it most (other rooms' sessions quote it too, when they look at that work)."""
    out = {k: zone(m[1]) for k in keys if (m := SCRATCH_ROOM.search(k))}
    keys = set(keys) - set(out)
    named = collections.defaultdict(collections.Counter)
    if not keys:
        return out
    # ripgrep reads the transcripts (gigabytes) in seconds, macOS grep in minutes; same matches.
    search = (["rg", "--no-config", "-uuu", "--text", "-j4", "-oINF"] if shutil.which("rg")
              else ["grep", "-rhoF"])
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as pats:
        pats.write("\n".join(sorted(keys)) + "\n")
        pats.flush()
        for room, d in fable_usage.folders():
            r = subprocess.run([*search, "-f", pats.name, str(d)], capture_output=True, text=True)
            for k, n in collections.Counter(r.stdout.split()).items():
                named[k][room] += n
    out.update((k, c.most_common(1)[0][0]) for k, c in named.items())
    return out


# The only event kinds read in full; every other line gives just its time.
WANT = ('"session_meta"', '"turn_context"', '"token_usage_record"', '"token_count"', '"role":"user"')


def read(f):
    """One rollout: cwd, source, calls [(t, response_id, model, usage)], event times, prompts, meter."""
    s = {"cwd": "", "source": "", "calls": [], "times": [], "prompts": [], "meter": [], "rooms": collections.Counter(),
         "tmp": collections.Counter()}
    model, fallback = None, []
    raw = zstd.open(f, "rt", errors="replace") if f.suffix == ".zst" else f.open(errors="replace")
    with raw as fh:
        for line in fh:
            head = line[:200]
            if "game-demos/" in line:
                s["rooms"].update(ROOM_TEXT.findall(line[:100000]))
            if "/tmp/" in line:
                s["tmp"].update(TMP.findall(line[:100000]))
            if not head.startswith('{"timestamp":"'):
                continue
            s["times"].append(ts(head[14:38]))
            if not any(k in head for k in WANT):
                continue
            d = json.loads(line)
            t, kind, p = d["timestamp"], d.get("type"), d.get("payload") or {}
            if kind == "session_meta" and not s["cwd"]:  # the first: a forked sub-agent replays its parent's after
                s["cwd"] = p.get("cwd", "")
                src = p.get("source")
                s["source"] = src if isinstance(src, str) else "subagent"
            elif kind == "turn_context":
                model = p.get("model") or model
            elif kind == "token_usage_record":
                s["calls"].append((t, p.get("response_id"), p.get("model") or model, p.get("usage") or {}))
            elif kind == "event_msg" and p.get("type") == "token_count":
                rl = (p.get("rate_limits") or {}).get("primary")
                if rl and rl.get("window_minutes") == 10080:
                    s["meter"].append((ts(t), rl["used_percent"], rl.get("resets_at") or 0))
                u = (p.get("info") or {}).get("last_token_usage")
                if u:
                    fallback.append((t, None, model, u))
            elif (kind == "response_item" and p.get("type") == "message" and p.get("role") == "user"
                  and s["source"] == "cli"):
                text = " ".join(c.get("text", "") for c in p.get("content") or [] if isinstance(c, dict))
                if text and not text.startswith("<"):
                    s["prompts"].append(ts(t))
    if not s["calls"]:
        s["calls"] = fallback
    return s


def active(times, since):
    """Active seconds (gaps up to IDLE) and the active intervals, from `since` on."""
    times = sorted(t for t in times if t >= since)
    secs, spans = 0.0, []
    for a, b in zip(times, times[1:]):
        if 0 < b - a <= IDLE:
            secs += b - a
            spans.append((a, b))
    return secs, spans


def tally(since=None):
    """{room: Counter} of astra/sol/other _usd, _tok, _out, _calls, agent_h, wall_h, prompts, week_pct.

    Rooms are clean rooms only; Codex spent elsewhere goes under "(not a clean room)"
    so the meter shares stay honest.
    """
    since = ts(START) if since is None else since
    sessions = []
    for f in sorted(CODEX.glob("*/*/*/*.jsonl*")):
        if f.stat().st_mtime < since:
            continue
        sessions.append(read(f))
    keys = set()
    for s in sessions:
        m = SCRATCH.search(s["cwd"])
        if m:
            keys.add(m[1])
    by_scratch = scratch_rooms(keys)
    by_tmp = collections.defaultdict(collections.Counter)  # {tmp folder: rooms whose rollouts name it}
    for s in sessions:
        m = ROOM_CWD.search(s["cwd"])
        if m and is_room(m[1]):
            for k, n in s["tmp"].items():
                by_tmp[k][zone(m[1])] += n
    out, seen, spend, spans = collections.defaultdict(collections.Counter), set(), [], collections.defaultdict(list)
    meter = []
    for s in sessions:
        m = ROOM_CWD.search(s["cwd"])
        sc = SCRATCH.search(s["cwd"])
        tm = TMP.search(s["cwd"])
        if m and is_room(m[1]):
            room = zone(m[1])
        elif tm and tm[1] in by_tmp:
            room = by_tmp[tm[1]].most_common(1)[0][0]
        elif sc and sc[1] in by_scratch:
            room = by_scratch[sc[1]]
        elif sc and s["rooms"]:
            room = zone(s["rooms"].most_common(1)[0][0])
        else:
            room = None
        meter += s["meter"]
        c = out[room or "(not a clean room)"]
        used = False
        for t, rid, model, u in s["calls"]:
            if rid and rid in seen:
                continue
            seen.add(rid)
            if ts(t) < since:
                continue
            used = True
            fam, usd = family(model), cost(model, u)
            c[fam + "_usd"] += usd
            c[fam + "_tok"] += u.get("total_tokens", 0) or 0
            c[fam + "_out"] += u.get("output_tokens", 0) or 0
            c[fam + "_calls"] += 1
            spend.append((ts(t), room or "(not a clean room)", usd, fam))
        if not used:
            continue
        secs, sp = active(s["times"], since)
        c["agent_h"] += secs / 3600
        if not tm and len(s["prompts"]) > 1:  # one prompt alone is a lane's brief, typed by an agent
            c["prompts"] += sum(1 for t in s["prompts"] if t >= since)
        c["sessions"] += 1
        spans[room or "(not a clean room)"] += sp
    for room, sp in spans.items():
        wall, end = 0.0, 0.0
        for a, b in sorted(sp):
            if b > end:
                wall += b - max(a, end)
                end = b
        out[room]["wall_h"] = wall / 3600
    share_meter(out, meter, spend, since)
    global TIMELINE, SPANS_BY_ROOM
    TIMELINE, SPANS_BY_ROOM = compact(spend, meter), spans
    return {r: c for r, c in out.items() if any(c.values())}


TIMELINE = None  # this machine's compact timeline, set by tally()
SPANS_BY_ROOM = {}  # {room: [(start, end)]} of its active Codex time, set by tally()


def compact(spend, meter):
    """The saved form of a timeline: $ per (minute, room, family), and the meter's new highs.

    Every machine's timeline, this one's included, is rounded the same way
    before merged() shares the meter, so the result doesn't depend on which
    machine runs it. Only a reading that sets a new high in its window can
    start or end a rise, so the others are dropped.
    """
    by = collections.Counter()
    for t, room, usd, fam in spend:
        if usd:
            by[(int(t) // 60 * 60, room, fam)] += usd
    highs, top = [], {}
    for t, pct, reset in sorted(set(meter)):
        w = reset // 600
        if w not in top or pct > top[w]:
            top[w] = pct
            highs.append((int(t), pct, reset))
    return by, highs


def save_timeline():
    """Write this machine's timeline to stats/ for the other machines to merge."""
    by, highs = TIMELINE
    name = fable_usage.machine()
    STATS.mkdir(exist_ok=True)
    rows = collections.defaultdict(lambda: [0.0, 0.0])
    for (t, room, fam), usd in by.items():
        if fam in ("astra", "sol"):
            rows[(t, room)][fam == "sol"] += usd
    iso = lambda t: datetime.datetime.fromtimestamp(t, datetime.UTC).strftime("%Y-%m-%dT%H:%M:%SZ")
    with (STATS / f"{name}-codex-spend.csv").open("w", newline="") as fh:
        w = csv.writer(fh, lineterminator="\n")
        w.writerow(["minute", "room", "astra_usd", "sol_usd"])
        for (t, room), (a, s) in sorted(rows.items()):
            w.writerow([iso(t)[:16], room, round(a, 4), round(s, 4)])
    with (STATS / f"{name}-codex-meter.csv").open("w", newline="") as fh:
        w = csv.writer(fh, lineterminator="\n")
        w.writerow(["time", "used_pct", "resets_at"])
        for t, pct, reset in highs:
            w.writerow([iso(t), pct, reset])


def saved_timelines():
    """{machine: (spend, meter)} from every other machine's saved files."""
    out = {}
    for f in sorted(STATS.glob("*-codex-spend.csv")):
        name = f.name.removesuffix("-codex-spend.csv")
        if name == fable_usage.machine():
            continue
        spend = []
        with f.open() as fh:
            for r in csv.DictReader(fh):
                t = ts(r["minute"] + ":00Z")
                for fam in ("astra", "sol"):
                    if float(r[fam + "_usd"]):
                        spend.append((t, r["room"], float(r[fam + "_usd"]), fam))
        meter = []
        m = STATS / f"{name}-codex-meter.csv"
        if m.exists():
            with m.open() as fh:
                meter = [(ts(r["time"]), float(r["used_pct"]), int(r["resets_at"])) for r in csv.DictReader(fh)]
        out[name] = (spend, meter)
    return out


def merged(since=None):
    """Every machine's Codex, meter shared once: ({room: Counter}, {machine: {room: $}}).

    Counters hold astra_usd, sol_usd and week_pct. Needs tally() run first
    (this machine's timeline); the others come from stats/.
    """
    since = ts(START) if since is None else since
    by, highs = TIMELINE
    timelines = {fable_usage.machine(): ([(t, room, usd, fam) for (t, room, fam), usd in by.items()],
                                         highs)}
    timelines.update(saved_timelines())
    out, machines, spend, meter = collections.defaultdict(collections.Counter), {}, [], []
    for name, (sp, me) in timelines.items():
        machines[name] = collections.Counter()
        for t, room, usd, fam in sp:
            if t < since:
                continue
            out[room][fam + "_usd"] += usd
            machines[name][room] += usd
            spend.append((t, room, usd, fam))
        meter += me
    share_meter(out, meter, spend, since)
    return out, machines


def share_meter(out, meter, spend, since):
    """Share each rise of the weekly meter among rooms by the Codex $ each spent since the last rise.

    Readings come every few seconds while anything runs, so the spend in view
    moves the meter 1% at a time. A bigger jump means spend these timelines
    can't see (before the Mac mini's was merged, its Astra runs went 3% to 45%
    between two MacBook readings): the rooms get what their spend explains, at
    the $ per 1% the 1% steps show, and the rest is "(not in rollouts)".
    """
    spend.sort()
    times = [t for t, *_ in spend]
    windows = collections.defaultdict(list)
    for t, pct, reset in sorted(set(meter)):
        windows[reset // 600].append((t, pct))  # resets_at jitters by a second or a minute
    rises = []  # (rise, {room: $ since the last rise})
    for readings in windows.values():
        top, last_t = None, None
        for t, pct in readings:
            if top is not None and pct > top and t >= since:
                lo, hi = bisect.bisect_right(times, last_t), bisect.bisect_right(times, t)
                by = collections.Counter()
                for _, room, usd, _ in spend[lo:hi]:
                    by[room] += usd
                rises.append((pct - top, by))
            if top is None or pct > top:
                top, last_t = pct, t
    steps = [sum(by.values()) for rise, by in rises if rise == 1]
    per_pct = sum(steps) / len(steps) if steps else None
    for rise, by in rises:
        total = sum(by.values())
        mine = rise if rise == 1 or not per_pct else min(rise, math.ceil(total / per_pct))
        if not total:
            mine = 0
        for room, usd in by.items():
            if total:
                out[room]["week_pct"] += mine * usd / total
        if rise > mine:
            out["(not in rollouts)"]["week_pct"] += rise - mine


def main():
    since = ts(START)
    if "--since" in sys.argv:
        since = ts(sys.argv[sys.argv.index("--since") + 1])
    rooms = tally(since)
    every, machines = merged(since)
    names = sorted(machines, key=lambda m: (m == fable_usage.machine(), m))  # this machine last
    key = lambda r: (r.startswith("("), -every[r]["astra_usd"] - every[r]["sol_usd"])
    t = collections.Counter()
    for r in every:
        t.update(every[r])
    cols = "".join(f" {m[:8]:>8} |" for m in names)  # each machine's Codex $
    print(f"| Clean room         |{cols} Astra $ | Sol $ | Week % |")
    print(f"|--------------------|{'---------:|' * len(names)}--------:|------:|-------:|")
    for r in sorted(every, key=key) + ["**total**"]:
        c = every.get(r, t)
        cells = "".join(f" {(machines[m][r] if r in every else sum(machines[m].values())):>8,.0f} |"
                        for m in names)
        print(f"| {r:<18} |{cells} {c['astra_usd']:>7,.0f} | {c['sol_usd']:>5,.0f} "
              f"| {c['week_pct']:>5.1f}% |")
    usd = t["astra_usd"] + t["sol_usd"]
    seen = t["week_pct"] - every.get("(not in rollouts)", {}).get("week_pct", 0)
    if seen:
        print(f"\n${usd / seen * 100:,.0f} of list-price Codex per 100% of the weekly meter"
              f" (${usd:,.0f} over the {seen:.0f}% every machine's rollouts moved it).")
    print(f"\nThis machine ({fable_usage.machine()}) only:\n")
    order = sorted(rooms, key=lambda r: (r.startswith("("), -rooms[r]["astra_usd"] - rooms[r]["sol_usd"]))
    t = collections.Counter()
    for r in rooms:
        t.update(rooms[r])
    print("| Clean room         | Runs | Wall h | Agent h | Astra # |  Sol # | Prompts |")
    print("|--------------------|-----:|-------:|--------:|--------:|-------:|--------:|")
    for r in order + ["**total**"]:
        c = rooms.get(r, t)
        if r == "(not in rollouts)":
            continue
        print(f"| {r:<18} | {c['sessions']:>4,} | {c['wall_h']:>6,.1f} | {c['agent_h']:>7,.1f} "
              f"| {c['astra_calls']:>7,} | {c['sol_calls']:>6,} | {c['prompts']:>7,} |")


if __name__ == "__main__":
    main()
