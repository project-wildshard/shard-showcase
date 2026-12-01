"""Stats per clean room: code, files, commits, Fable and Opus spend.

Reads each ~/projects/game-demos/<zone>-clean-room checkout (git and
cloc, read-only) and this machine's Claude Code transcripts (through
fable-usage.py's tally). Prints markdown tables for cleanroom-stats.md.

  python3 -I cleanroom-stats.py          # markdown tables
  python3 -I cleanroom-stats.py --csv    # one CSV row per room, every column

Code is cloc's count of code lines (no blanks or comments) in
git-tracked files, without data and prose (JSON, Markdown, YAML and
the like). Untracked output (node_modules, dist, shots) never counts.
Files are git-tracked files; shots are files under shots/ on disk.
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

sys.dont_write_bytecode = True  # no __pycache__ left in the docs folder
spec = importlib.util.spec_from_file_location("fable_usage", HERE / "fable-usage.py")
fable_usage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fable_usage)


def run(*cmd, cwd):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ""


IDLE = 10 * 60  # a gap longer than this between two transcript events is idle, not work


def ts(d):
    return datetime.datetime.fromisoformat(d["timestamp"].replace("Z", "+00:00")).timestamp()


def is_prompt(d):
    """A message a person typed into the main session (not a tool result or injected text)."""
    if d.get("type") != "user" or d.get("isMeta") or d.get("isSidechain"):
        return False
    c = (d.get("message") or {}).get("content")
    if isinstance(c, str):
        return not c.startswith("<")
    return isinstance(c, list) and any(b.get("type") == "text" and not b.get("text", "").startswith("<")
                                       for b in c) and not any(b.get("type") == "tool_result" for b in c)


def time_stats(zone_dir):
    """Agent, Fable and wall hours, Fable calls and prompts for one room's transcripts."""
    hours = collections.Counter()
    calls, seen, intervals, prompts = collections.Counter(), set(), [], 0
    for f in zone_dir.glob("**/*.jsonl"):
        main = "subagents" not in f.parts
        events = []
        for line in f.open(errors="replace"):
            if '"timestamp"' not in line:
                continue
            d = json.loads(line)
            if d.get("type") not in ("user", "assistant", "attachment", "system") or not d.get("timestamp"):
                continue
            m = d.get("message") if isinstance(d.get("message"), dict) else {}
            model = m.get("model") if d["type"] == "assistant" else None
            if not (model or "").startswith("claude-"):
                model = None
            if model and m.get("id") not in seen:
                seen.add(m.get("id"))
                calls[model.split("-")[1]] += 1
            if main and is_prompt(d):
                prompts += 1
            events.append((ts(d), model))
        events.sort(key=lambda e: e[0])
        current = None
        for (t0, _), (t1, model) in zip(events, events[1:]):
            current = model or current
            gap = t1 - t0
            if 0 < gap <= IDLE:
                family = current.split("-")[1] if current else "other"
                hours[family] += gap / 3600
                hours["agent"] += gap / 3600
                intervals.append((t0, t1))
    wall, end = 0.0, 0.0
    for a, b in sorted(intervals):
        if b > end:
            wall += b - max(a, end)
            end = b
    return {"fable_h": hours["fable"], "agent_h": hours["agent"], "wall_h": wall / 3600,
            "fable_calls": calls["fable"], "prompts": prompts}


NOT_CODE = {"JSON", "Markdown", "YAML", "Text", "SVG", "XML", "CSV", "INI", "TOML"}


def cloc(room):
    """Code lines in git-tracked files, by top folder (src, tests, tools, other)."""
    out = run("cloc", "--json", "--quiet", "--vcs=git", "--by-file-by-lang", cwd=room)
    data = json.loads(out).get("by_file", {}) if out else {}
    by_dir, langs = collections.Counter(), collections.Counter()
    for path, v in data.items():
        if path in ("header", "SUM") or not isinstance(v, dict) or "language" not in v:
            continue
        if v["language"] in NOT_CODE:
            continue
        path = path.removeprefix("./")
        top = path.split("/")[0] if "/" in path else "other"
        by_dir[top if top in ("src", "tests", "tools") else "other"] += v["code"]
        langs[v["language"]] += v["code"]
    return by_dir, langs


def room_stats(room):
    s = {}
    by_dir, s["langs"] = cloc(room)
    for sub in ("src", "tests", "tools", "other"):
        s[sub] = by_dir[sub]
    s["code"] = sum(by_dir.values())
    s["files"] = len(run("git", "ls-files", cwd=room).splitlines())
    shots = room / "shots"
    s["shots"] = sum(1 for p in shots.rglob("*") if p.is_file()) if shots.is_dir() else 0
    s["commits"] = int(run("git", "rev-list", "--count", "HEAD", cwd=room) or 0)
    log = run("git", "log", "--format=%cd", "--date=format-local:%m-%d %H:%M", cwd=room,
              ).splitlines()
    s["first"], s["last"] = (log[-1], log[0]) if log else ("", "")
    return s


def write_csv(rows):
    """Every column for the Clean Room Stats dashboard (its rooms dataset)."""
    out = csv.writer(sys.stdout)
    out.writerow(["room", "code", "src", "tests", "tools", "other", "typescript", "files", "shots",
                  "commits", "first_commit", "last_commit", "fable_usd", "opus_usd", "week_pct",
                  "fable_from", "fable_to", "wallclock_h", "agent_h", "fable_agent_h",
                  "fable_turns", "prompts"])
    for s in rows:
        out.writerow([s["zone"], s["code"], s["src"], s["tests"], s["tools"], s["other"],
                      s["langs"].get("TypeScript", 0), s["files"], s["shots"], s["commits"],
                      s["first"], s["last"], round(s["fable"], 2), round(s["opus"], 2),
                      round(100 * s["fable"] / 600, 1), s["fable_from"], s["fable_to"],
                      round(s["wall_h"], 2), round(s["agent_h"], 2), round(s["fable_h"], 2),
                      s["fable_calls"], s["prompts"]])


def main():
    usd, span = fable_usage.tally()
    rooms = sorted(DEMOS.glob("*-clean-room"))
    rows = []
    for room in rooms:
        zone = room.name[: -len("-clean-room")].replace("-zone", "")
        s = room_stats(room)
        s["zone"] = zone
        s["fable"], s["opus"] = usd[(zone, "fable")], usd[(zone, "opus")]
        s.update(time_stats(fable_usage.ROOT / (fable_usage.PREFIX + room.name)))
        s["fable_from"], s["fable_to"] = (t[:16].replace("T", " ") for t in span.get(zone, ("", "")))
        rows.append(s)
    rows.sort(key=lambda s: -s["fable"])
    if "--csv" in sys.argv:
        return write_csv(rows)

    t = {k: sum(s[k] for s in rows) for k in ("code", "tests", "files", "shots", "commits",
                                               "fable", "opus")}
    t.update(zone="**total**", first="", last="")
    per = lambda s: f"{1000 * s['fable'] / s['code']:,.1f}" if s["code"] else "–"

    print("| Clean room   |    Code |  Tests |  Files |  Shots | Commits |")
    print("|--------------|--------:|-------:|-------:|-------:|--------:|")
    for s in rows + [t]:
        print(f"| {s['zone']:<12} | {s['code']:>7,} | {s['tests']:>6,} | {s['files']:>6,} "
              f"| {s['shots']:>6,} | {s['commits']:>7,} |")
    print()
    print("| Clean room   | Fable $ | Opus $ | $ per kLOC | First commit | Last commit |")
    print("|--------------|--------:|-------:|-----------:|--------------|-------------|")
    for s in rows + [t]:
        print(f"| {s['zone']:<12} | {s['fable']:>7,.0f} | {s['opus']:>6,.0f} | {per(s):>10} "
              f"| {s['first']:<12} | {s['last']:<11} |")
    print()
    print("| Clean room   | Wallclock h | Agent h | Fable agent h | Fable turns | Prompts |")
    print("|--------------|------------:|--------:|--------------:|------------:|--------:|")
    for k in ("fable_h", "agent_h", "wall_h", "fable_calls", "prompts"):
        t[k] = sum(s[k] for s in rows)
    for s in rows + [t]:
        print(f"| {s['zone']:<12} | {s['wall_h']:>11,.1f} | {s['agent_h']:>7,.1f} "
              f"| {s['fable_h']:>13,.1f} | {s['fable_calls']:>11,} | {s['prompts']:>7,} |")

if __name__ == "__main__":
    main()
