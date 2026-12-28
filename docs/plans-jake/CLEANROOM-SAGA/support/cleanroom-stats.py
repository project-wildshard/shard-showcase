"""Stats per clean room: code, files, commits, Fable and Opus spend, across machines.

Reads each ~/projects/game-demos/<zone>-clean-room checkout (git and
cloc, read-only) and this machine's Claude Code transcripts (through
fable-usage.py's tally). Spend, tokens and hours add in every other
machine's saved snapshot, stats/<machine>.csv; code and commits come from
this machine's checkouts alone (git history is shared, so it isn't added).
Prints markdown tables for cleanroom-stats.md.

  python3 -I cleanroom-stats.py          # markdown tables
  python3 -I cleanroom-stats.py --save   # also write this machine's stats/<machine>.csv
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
spec = importlib.util.spec_from_file_location("codex_usage", HERE / "codex-usage.py")
codex_usage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(codex_usage)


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


def time_stats(files):
    """Agent, Fable and wall hours, Fable calls and prompts for one room's transcripts."""
    hours = collections.Counter()
    calls, seen, intervals, prompts = collections.Counter(), set(), [], 0
    for f in files:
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


# A machine's saved snapshot (stats/<machine>.csv): spend and time per room.
SAVED = ["room", "fable_usd", "opus_usd", "fable_tokens", "fable_out_tokens", "opus_tokens",
         "opus_out_tokens", "fable_from", "fable_to", "wallclock_h", "agent_h", "fable_agent_h",
         "fable_turns", "prompts",
         # Codex (codex-usage.py): Astra and Sol at list price, time, and codex_week_pct, the meter
         # shared over this machine's rollouts alone (the totals use codex_usage.merged()).
         "astra_usd", "sol_usd", "codex_week_pct", "codex_tokens", "codex_wall_h", "codex_agent_h",
         "astra_turns", "sol_turns", "codex_prompts"]
TEXT = ("room", "fable_from", "fable_to")
SUMS = [k for k in SAVED if k not in TEXT]


def zone_of(room):
    return room.name[: -len("-clean-room")].replace("-zone", "")


def live():
    """This machine's spend and time per room, from its own transcripts."""
    usd, span, tok = fable_usage.tally()
    cx = codex_usage.tally()
    files = collections.defaultdict(list)
    for z, f in fable_usage.transcripts():
        files[z].append(f)
    rows = {}
    # Every checkout, and every room with sessions here whose checkout is gone (Nine Dragon's, 12-26).
    zones = {zone_of(room) for room in DEMOS.glob("*-clean-room")} | set(files) | {
        z for z in cx if not z.startswith("(")}
    for z in sorted(zones):
        t = time_stats(files[z])
        a, b = span.get(z, ("", ""))
        rows[z] = {"room": z, "fable_usd": round(usd[(z, "fable")], 2),
                   "opus_usd": round(usd[(z, "opus")], 2),
                   "fable_tokens": tok[(z, "fable")], "fable_out_tokens": tok[(z, "fable_out")],
                   "opus_tokens": tok[(z, "opus")], "opus_out_tokens": tok[(z, "opus_out")],
                   "fable_from": a[:16].replace("T", " "), "fable_to": b[:16].replace("T", " "),
                   "wallclock_h": round(t["wall_h"], 2), "agent_h": round(t["agent_h"], 2),
                   "fable_agent_h": round(t["fable_h"], 2), "fable_turns": t["fable_calls"],
                   "prompts": t["prompts"]}
        c = cx.get(z, {})
        g = lambda k: c.get(k, 0)
        rows[z].update({
            "astra_usd": round(g("astra_usd"), 2), "sol_usd": round(g("sol_usd"), 2),
            "codex_week_pct": round(g("week_pct"), 2),
            "codex_tokens": sum(g(f + "_tok") for f in ("astra", "sol", "other")),
            "codex_wall_h": round(g("wall_h"), 2), "codex_agent_h": round(g("agent_h"), 2),
            "astra_turns": g("astra_calls"), "sol_turns": g("sol_calls"),
            "codex_prompts": g("prompts")})
    return rows


def save(rows):
    """Write this machine's snapshot, stats/<machine>.csv, for the other machines to add in."""
    fable_usage.STATS.mkdir(exist_ok=True)
    path = fable_usage.STATS / f"{fable_usage.machine()}.csv"
    with path.open("w", newline="") as fh:
        w = csv.DictWriter(fh, SAVED, lineterminator="\n")
        w.writeheader()
        w.writerows(sorted(rows.values(), key=lambda r: (-r["fable_usd"], r["room"])))
    codex_usage.save_timeline()  # the Codex meter is shared across machines from these
    print(f"wrote {path.relative_to(HERE)} and its -codex-spend.csv and -codex-meter.csv",
          file=sys.stderr)


def by_machine():
    """{machine: {room: row}}: the other machines' saved snapshots, and this one live."""
    out = {m: {z: {k: r.get(k) if k in TEXT else fable_usage.num(r.get(k)) for k in SAVED}
               for z, r in rows.items()}
           for m, rows in fable_usage.saved().items()}
    here = live()
    out[fable_usage.machine()] = here
    return out, here


def combine(machines):
    """One row per room: every machine's spend and time added up.

    A cell a machine didn't record (blank in its CSV, like the Mac mini's
    tokens) adds nothing; the room's `partial` set names those columns.
    Wallclock adds up too: machines that never ran at the same time
    can't double count. Codex % doesn't add up: every machine reads the
    same account meter, so main() replaces it with codex_usage.merged()'s
    share, the meter shared once over every machine's timeline.
    """
    rooms = {}
    for rows in machines.values():
        for z, r in rows.items():
            c = rooms.setdefault(z, {"room": z, "fable_from": "", "fable_to": "", "partial": set(),
                                     **{k: 0 for k in SUMS}})
            for k in SUMS:
                if r[k] is None:
                    c["partial"].add(k)
                else:
                    c[k] += r[k]
            if r["fable_from"]:
                c["fable_from"] = min(x for x in (c["fable_from"], r["fable_from"]) if x)
            c["fable_to"] = max(c["fable_to"], r["fable_to"])
    return rooms


BUILD = {"code": 0, "src": 0, "tests": 0, "tools": 0, "other": 0, "files": 0, "shots": 0,
         "commits": 0, "first": "", "last": ""}


def write_csv(rows):
    """Every column for the Clean Room Stats dashboard (its rooms dataset), all machines added."""
    out = csv.writer(sys.stdout, lineterminator="\n")
    out.writerow(["room", "code", "src", "tests", "tools", "other", "typescript", "files", "shots",
                  "commits", "first_commit", "last_commit", "fable_usd", "opus_usd", "week_pct",
                  "fable_from", "fable_to", "wallclock_h", "agent_h", "fable_agent_h",
                  "fable_turns", "prompts", "fable_tokens", "fable_out_tokens", "opus_tokens",
                  "opus_out_tokens"])
    for s in rows:
        out.writerow([s["room"], s["code"], s["src"], s["tests"], s["tools"], s["other"],
                      s["langs"].get("TypeScript", 0), s["files"], s["shots"], s["commits"],
                      s["first"], s["last"], round(s["fable_usd"], 2), round(s["opus_usd"], 2),
                      round(100 * s["fable_usd"] / 600, 1), s["fable_from"], s["fable_to"],
                      round(s["wallclock_h"], 2), round(s["agent_h"], 2),
                      round(s["fable_agent_h"], 2), int(s["fable_turns"]), int(s["prompts"]),
                      int(s["fable_tokens"]), int(s["fable_out_tokens"]), int(s["opus_tokens"]),
                      int(s["opus_out_tokens"])])


def main():
    machines, here = by_machine()
    if "--save" in sys.argv:
        save(here)
    rooms = combine(machines)
    shared, _ = codex_usage.merged()
    for z, c in rooms.items():
        c["codex_week_pct"] = shared.get(z, {}).get("week_pct", 0)
        c["partial"].discard("codex_week_pct")
    for room in sorted(DEMOS.glob("*-clean-room")):  # live() gave every checkout a row
        rooms[zone_of(room)].update(room_stats(room))  # code and commits: this machine's checkout
    for s in rooms.values():
        for k, v in BUILD.items():
            s.setdefault(k, v)
        s.setdefault("langs", collections.Counter())
    rows = sorted(rooms.values(), key=lambda s: -s["fable_usd"])
    if "--csv" in sys.argv:
        return write_csv(rows)

    names = sorted(machines, key=lambda m: (m == fable_usage.machine(), m))  # this machine last
    t = {k: sum(s[k] for s in rows) for k in ["code", "tests", "files", "shots", "commits"] + SUMS}
    t["room"] = "**total**"
    for m in names:
        t[m] = sum(r["fable_usd"] or 0 for r in machines[m].values())
    for s in rows:
        for m in names:
            r = machines[m].get(s["room"])
            s[m] = (r["fable_usd"] or 0) if r else 0
    per = lambda s: f"{1000 * s['fable_usd'] / s['code']:,.1f}" if s["code"] else "–"
    t["partial"] = set().union(*(s["partial"] for s in rows))

    def mtok(s, k):
        """Millions of tokens; '–' where no machine recorded any, '*' where some didn't."""
        if k in s["partial"]:
            return f"{s[k] / 1e6:,.1f}*" if s[k] else "–"
        return f"{s[k] / 1e6:,.1f}"

    print("| Clean room   |    Code |  Tests |  Files |  Shots | Commits |")
    print("|--------------|--------:|-------:|-------:|-------:|--------:|")
    for s in rows + [t]:
        print(f"| {s['room']:<12} | {s['code']:>7,} | {s['tests']:>6,} | {s['files']:>6,} "
              f"| {s['shots']:>6,} | {s['commits']:>7,} |")
    print()
    cols = "".join(f" {m[:9]:>9} |" for m in names)
    print(f"| Clean room   |{cols} Fable $ | Opus $ | $ per kLOC |")
    print(f"|--------------|{'----------:|' * len(names)}--------:|-------:|-----------:|")
    for s in rows + [t]:
        cells = "".join(f" {s[m]:>9,.0f} |" for m in names)
        print(f"| {s['room']:<12} |{cells} {s['fable_usd']:>7,.0f} | {s['opus_usd']:>6,.0f} "
              f"| {per(s):>10} |")
    print()
    print("| Clean room   | Wall h | Agent h | Fable agent h | Fable turns | Prompts |")
    print("|--------------|-------:|--------:|--------------:|------------:|--------:|")
    for s in rows + [t]:
        print(f"| {s['room']:<12} | {s['wallclock_h']:>6,.1f} | {s['agent_h']:>7,.1f} "
              f"| {s['fable_agent_h']:>13,.1f} | {s['fable_turns']:>11,.0f} "
              f"| {s['prompts']:>7,.0f} |")
    print()
    print("| Clean room   | Fable Mtok | Fable out Mtok | Opus Mtok | Opus out Mtok |")
    print("|--------------|-----------:|---------------:|----------:|--------------:|")
    for s in rows + [t]:
        print(f"| {s['room']:<12} | {mtok(s, 'fable_tokens'):>10} "
              f"| {mtok(s, 'fable_out_tokens'):>14} | {mtok(s, 'opus_tokens'):>9} "
              f"| {mtok(s, 'opus_out_tokens'):>13} |")
    print("\n\\* Only the machines that recorded tokens; – none did.\n")
    print("| Clean room   | Astra $ | Sol $ | Codex % | Codex Mtok | Agent h | Prompts |")
    print("|--------------|--------:|------:|--------:|-----------:|--------:|--------:|")
    for s in sorted(rows, key=lambda s: -s["astra_usd"] - s["sol_usd"]) + [t]:
        if not (s["astra_usd"] or s["sol_usd"] or s is t):
            continue
        print(f"| {s['room']:<12} | {s['astra_usd']:>7,.0f} | {s['sol_usd']:>5,.0f} "
              f"| {s['codex_week_pct']:>6.1f}% | {s['codex_tokens'] / 1e6:>10,.1f} "
              f"| {s['codex_agent_h']:>7,.1f} | {s['codex_prompts']:>7,.0f} |")
    print("\nCodex % is the room's share of the Codex weekly meter (codex-usage.py).\n")
    print("| Machine    | Fable $ | Week % | Opus $ | Wall h | Agent h | Fable agent h |")
    print("|------------|--------:|-------:|-------:|-------:|--------:|--------------:|")
    for m in names + ["**total**"]:
        rs = list(machines[m].values()) if m in machines else [r for x in machines.values()
                                                               for r in x.values()]
        g = lambda k: sum(r[k] or 0 for r in rs)
        print(f"| {m[:10]:<10} | {g('fable_usd'):>7,.0f} | {100 * g('fable_usd') / 600:>5.0f}% "
              f"| {g('opus_usd'):>6,.0f} | {g('wallclock_h'):>6,.1f} | {g('agent_h'):>7,.1f} "
              f"| {g('fable_agent_h'):>13,.1f} |")


if __name__ == "__main__":
    main()
