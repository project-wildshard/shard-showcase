"""Clean-room activity per room per hour (UTC), for the Clean Room Stats dashboard.

One pass over this machine's clean-room transcripts (the same ones
fable-usage.py and cleanroom-stats.py read) and Codex rollouts, plus each
room's git log. Prints CSV: one row per room per hour that saw any
activity. Save it on each machine; cleanroom-usage-dashboard.py adds them:

  python3 -I cleanroom-hourly.py > stats/weekly/<machine>-hourly.csv

Columns: hour (UTC, ISO), room, fable_usd, opus_usd, codex_usd,
fable_turns, agent_h, fable_agent_h, wall_h, prompts, commits. agent_h and
wall_h are Claude and Codex together; prompts are Claude's. Dollars and turns are
counted as in fable-usage.py (each message once, list price). Hours are
counted as in cleanroom-stats.py (gaps of up to 10 minutes are work),
each gap booked to the hour it starts in; wall_h is the room's union of
active gaps, split at hour boundaries. Summing a room's rows gives its
totals in cleanroom-stats.md, give or take rounding.
"""
import collections
import csv
import datetime
import importlib.util
import json
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
DEMOS = pathlib.Path.home() / "projects" / "game-demos"
sys.dont_write_bytecode = True


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, HERE / file)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


fu = load("fable_usage", "fable-usage.py")
cs = load("cleanroom_stats", "cleanroom-stats.py")
cu = cs.codex_usage
HOUR = 3600


def hour_of(t):
    return int(t // HOUR) * HOUR


def room_rows(zone, room, files, seen):
    """room is its checkout, None when it's gone from this machine (no commits then)."""
    b = collections.defaultdict(collections.Counter)  # hour -> metric -> value
    intervals = []
    for f in files:
        main = "subagents" not in f.parts
        events = []
        for line in f.open(errors="replace"):
            if '"timestamp"' not in line:
                continue
            d = json.loads(line)
            if d.get("type") not in ("user", "assistant", "attachment", "system") or not d.get("timestamp"):
                continue
            t = cs.ts(d)
            m = d.get("message") if isinstance(d.get("message"), dict) else {}
            model = m.get("model") if d["type"] == "assistant" else None
            if not (model or "").startswith("claude-"):
                model = None
            u = m.get("usage")
            if model and m.get("id") not in seen:
                seen.add(m.get("id"))
                fam = model.split("-")[1]
                if u and model in fu.RATES:
                    b[hour_of(t)][f"{fam}_usd"] += fu.cost(model, u)
                if fam == "fable":
                    b[hour_of(t)]["fable_turns"] += 1
            if main and cs.is_prompt(d):
                b[hour_of(t)]["prompts"] += 1
            events.append((t, model))
        events.sort(key=lambda e: e[0])
        current = None
        for (t0, _), (t1, model) in zip(events, events[1:]):
            current = model or current
            gap = t1 - t0
            if 0 < gap <= cs.IDLE:
                b[hour_of(t0)]["agent_h"] += gap / HOUR
                if current and current.split("-")[1] == "fable":
                    b[hour_of(t0)]["fable_agent_h"] += gap / HOUR
                intervals.append((t0, t1))
    for a, c in cu.SPANS_BY_ROOM.get(zone, []):  # each Codex run's active gaps
        b[hour_of(a)]["agent_h"] += (c - a) / HOUR
        intervals.append((a, c))
    for (t, r, _), usd in cu.TIMELINE[0].items():
        if r == zone:
            b[hour_of(t)]["codex_usd"] += usd
    end = 0.0
    for a, c in sorted(intervals):
        a = max(a, end)
        while a < c:
            cut = min(c, hour_of(a) + HOUR)
            b[hour_of(a)]["wall_h"] += (cut - a) / HOUR
            a = cut
        end = max(end, c)
    log = cs.run("git", "log", "--format=%ct", cwd=room).split() if room else []
    for t in log:
        b[hour_of(int(t))]["commits"] += 1
    return zone, b


COLS = ["fable_usd", "opus_usd", "codex_usd", "fable_turns", "agent_h", "fable_agent_h", "wall_h", "prompts", "commits"]


def main():
    out = csv.writer(sys.stdout, lineterminator="\n")
    out.writerow(["hour", "room"] + COLS)
    cu.tally()
    files = collections.defaultdict(list)
    for z, f in cs.fable_usage.transcripts():
        files[z].append(f)
    seen = set()
    rows = []
    checkouts = {cs.zone_of(room): room for room in DEMOS.glob("*-clean-room")}
    for zone in sorted(set(checkouts) | set(files) | set(cu.SPANS_BY_ROOM)):
        if zone.startswith("("):
            continue
        zone, b = room_rows(zone, checkouts.get(zone), files[zone], seen)
        for h, c in b.items():
            rows.append((h, zone, c))
    for h, zone, c in sorted(rows, key=lambda r: (r[0], r[1])):
        iso = datetime.datetime.fromtimestamp(h, datetime.timezone.utc).strftime("%Y-%m-%dT%H:00Z")
        out.writerow([iso, zone] + [round(c[k], 3) if isinstance(c[k], float) else c[k] for k in COLS])


if __name__ == "__main__":
    main()
