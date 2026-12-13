"""Codex (Astra and Sol) spend per clean room, at API list price: fable-usage.py's twin.

Reads this machine's Codex rollouts (~/.codex/sessions/YYYY/MM/DD/*.jsonl,
sub-agent threads included). Each OpenAI response is counted once, by its
response_id in a token_usage_record (rollouts without those fall back to
token_count events and the turn's model). A rollout belongs to the clean room
it ran in (its cwd under ~/projects/game-demos). A job run from a scratch
folder belongs to the room whose Claude transcript names that scratch folder
(the session that started it), else to the room its own text names most.

Codex, unlike Fable, records its weekly meter (rate_limits.primary.used_percent,
account-wide). Each rise of the meter is shared among the rooms by the Codex $
they spent since the previous rise, so % of a week is measured, not assumed.

  python3 -I codex-usage.py [--since ISO]   # markdown table for fable-usage.md (default: START)

A rise with no Codex spent in these rollouts since the last one is
"(not in rollouts)": the same account used elsewhere (the Mac mini's Astra
runs, the web). Rollouts compressed to .jsonl.zst are read too.
"""
import bisect
import collections
import datetime
import json
import math
import pathlib
import re
import subprocess
import sys
import tempfile
from compression import zstd

HERE = pathlib.Path(__file__).resolve().parent
CODEX = pathlib.Path.home() / ".codex" / "sessions"
CLAUDE = pathlib.Path.home() / ".claude" / "projects"
DEMOS = pathlib.Path.home() / "projects" / "game-demos"
CLAUDE_PREFIX = re.sub(r"[^A-Za-z0-9]", "-", str(DEMOS)) + "-"

# $/MTok list price, standard tier, short context (OpenAI pricing page, 2026-12-13):
# input, cached input, output. Output includes reasoning.
RATES = {
    "gpt-6.3-astra": (8, 0.40, 40),
    "gpt-6.2-astra": (8, 0.40, 40),
    "gpt-6.2-sol": (2, 0.10, 10),
    "gpt-6.1-sol": (2, 0.10, 10),
}
# Folders that are a clean room's own work under another name.
ALSO = {"driftwood-astra-1": "driftwood"}
ROOM_CWD = re.compile(r"/projects/game-demos/([A-Za-z0-9-]+)")
ROOM_TEXT = re.compile(r"game-demos/([A-Za-z0-9-]+)-clean-room")
SCRATCH = re.compile(r"(/private/tmp/claude-501/[^\"\\]*?/scratchpad)")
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
    """{scratch folder: room} from the clean rooms' Claude transcripts that name it."""
    out = {}
    if not keys:
        return out
    with tempfile.NamedTemporaryFile("w", suffix=".txt") as pats:
        pats.write("\n".join(sorted(keys)) + "\n")
        pats.flush()
        for d in sorted(CLAUDE.glob(CLAUDE_PREFIX + "*-clean-room")):
            r = subprocess.run(["grep", "-rhoF", "-f", pats.name, str(d)], capture_output=True, text=True)
            for k in set(r.stdout.split()):
                out.setdefault(k, zone(d.name[len(CLAUDE_PREFIX):]))
    return out


# The only event kinds read in full; every other line gives just its time.
WANT = ('"session_meta"', '"turn_context"', '"token_usage_record"', '"token_count"', '"role":"user"')


def read(f):
    """One rollout: cwd, source, calls [(t, response_id, model, usage)], event times, prompts, meter."""
    s = {"cwd": "", "source": "", "calls": [], "times": [], "prompts": [], "meter": [], "rooms": collections.Counter()}
    model, fallback = None, []
    raw = zstd.open(f, "rt", errors="replace") if f.suffix == ".zst" else f.open(errors="replace")
    with raw as fh:
        for line in fh:
            head = line[:200]
            if "game-demos/" in line:
                s["rooms"].update(ROOM_TEXT.findall(line[:100000]))
            if not head.startswith('{"timestamp":"'):
                continue
            s["times"].append(ts(head[14:38]))
            if not any(k in head for k in WANT):
                continue
            d = json.loads(line)
            t, kind, p = d["timestamp"], d.get("type"), d.get("payload") or {}
            if kind == "session_meta":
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
    out, seen, spend, spans = collections.defaultdict(collections.Counter), set(), [], collections.defaultdict(list)
    meter = []
    for s in sessions:
        m = ROOM_CWD.search(s["cwd"])
        sc = SCRATCH.search(s["cwd"])
        if m and is_room(m[1]):
            room = zone(m[1])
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
            spend.append((ts(t), room or "(not a clean room)", usd))
        if not used:
            continue
        secs, sp = active(s["times"], since)
        c["agent_h"] += secs / 3600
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
    return {r: c for r, c in out.items() if any(c.values())}


def share_meter(out, meter, spend, since):
    """Share each rise of the weekly meter among rooms by the Codex $ each spent since the last rise.

    Readings come every few seconds while anything runs, so this machine's own
    spend moves the meter 1% at a time. A bigger jump means spend these rollouts
    can't see (the Mac mini's Astra runs went 3% to 45% between two MacBook
    readings): this machine gets what its spend explains, at the $ per 1% its
    1% steps show, and the rest is "(not in rollouts)".
    """
    spend.sort()
    times = [t for t, _, _ in spend]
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
                for _, room, usd in spend[lo:hi]:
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
    order = sorted(rooms, key=lambda r: (r.startswith("("), -rooms[r]["astra_usd"] - rooms[r]["sol_usd"]))
    t = collections.Counter()
    for r in rooms:
        t.update(rooms[r])
    print("| Clean room         | Astra $ | Sol $ | Codex $ | % of a week |  Mtok |")
    print("|--------------------|--------:|------:|--------:|------------:|------:|")
    for r in order + ["**total**"]:
        c = rooms.get(r, t)
        tok = sum(c[f + "_tok"] for f in ("astra", "sol", "other"))
        print(f"| {r:<18} | {c['astra_usd']:>7,.0f} | {c['sol_usd']:>5,.0f} "
              f"| {c['astra_usd'] + c['sol_usd']:>7,.0f} | {c['week_pct']:>10.1f}% | {tok / 1e6:>5,.0f} |")
    print()
    print("| Clean room         | Runs | Wall h | Agent h | Astra # |  Sol # | Prompts |")
    print("|--------------------|-----:|-------:|--------:|--------:|-------:|--------:|")
    for r in order + ["**total**"]:
        c = rooms.get(r, t)
        print(f"| {r:<18} | {c['sessions']:>4,} | {c['wall_h']:>6,.1f} | {c['agent_h']:>7,.1f} "
              f"| {c['astra_calls']:>7,} | {c['sol_calls']:>6,} | {c['prompts']:>7,} |")
    usd = t["astra_usd"] + t["sol_usd"]
    here = t["week_pct"] - rooms.get("(not in rollouts)", {}).get("week_pct", 0)
    if here:
        print(f"\n${usd / here * 100:,.0f} of list-price Codex per 100% of the weekly meter"
              f" (${usd:,.0f} over the {here:.0f}% this machine's rollouts moved it).")


if __name__ == "__main__":
    main()
