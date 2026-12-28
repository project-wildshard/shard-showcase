"""Clean-room usage for the two dashboards: both machines' saved stats, Codex meter shared once.

Reads only what is committed in shard-showcase's docs/plans-jake/CLEANROOM-SAGA/support/stats/:
each machine's <machine>.csv (Claude and Codex per room) and its Codex timeline
(<machine>-codex-spend.csv, <machine>-codex-meter.csv), merged by codex-usage.py's merged().
and the weeklies and real hours of claude-weeklies.py (stats/weekly/).
Writes rooms.json, codex.json, weeks.json and summary.json, each {rows, meta}, the data files of the
Clean-room usage dashboard (https://claude.ai/artifact/EkhvWE161B5NDW4pMxmRKy), and cleanroom-rooms.csv
and cleanroom-hourly.csv, those of Clean Room Stats (https://claude.ai/artifact/4gPqEt3TfZMpEe5uT2wJCS).
Those two need stats/weekly/<machine>-rooms.csv (cleanroom-stats.py --csv) and <machine>-hourly.csv
(cleanroom-hourly.py) from each machine too:

  python3 -I cleanroom-usage-dashboard.py <out dir>
"""
import collections, csv, datetime, importlib.util, json, os, pathlib, sys

sys.dont_write_bytecode = True
os.environ["CLEANROOM_MACHINE"] = "(none)"  # every machine's saved files count; no live read
SUPPORT = pathlib.Path.home() / "projects/games/wildshard/shard-showcase/docs/plans-jake/CLEANROOM-SAGA/support"
OUT = pathlib.Path(sys.argv[1])
spec = importlib.util.spec_from_file_location("codex_usage", SUPPORT / "codex-usage.py")
cu = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cu)
cu.TIMELINE = (collections.Counter(), [])
shared, by_machine = cu.merged()
by_machine.pop("(none)", None)

spec = importlib.util.spec_from_file_location("claude_weeklies", SUPPORT / "claude-weeklies.py")
cw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cw)
rates, _, weekly = cw.rooms()

num = lambda v: float(v) if v not in (None, "") else 0.0
saved = {}
for f in sorted((SUPPORT / "stats").glob("*.csv")):
    if "-codex-" not in f.stem:
        saved[f.stem] = {r["room"]: r for r in csv.DictReader(f.open())}

# Each room's current version: showcase.wildshard.io's src/zones.json (e6e4d06, 2026-12-15),
# except Nalati, whose V2 is under way but not on the site yet (Jake, 2026-12-15:
# "7/9 are on V2+ ; only 2 are on V1 ( sky reach & nine dragon )"), and Sky Reach, whose V2
# ran on the Mac mini on Codex 12-16 to 12-17, the eighth (Jake, 2026-12-17: "that 8th zone").
# Driftwood is V3 since 2026-12-22 (A67), Brasscap V3.1 since 12-25, Pine Hollow V3.1 (A77) and
# Nine Dragon V2 (A78) since 12-26, the Showcase V4 since 12-27 (A80).
VERSIONS = {"showcase": "V4", "mossgate": "V3", "brasscap": "V3.1", "pine-hollow": "V3.1",
            "driftwood": "V3", "signal-dunes": "V2", "nalati": "V2", "sky-reach": "V2",
            "nine-dragon": "V2"}

rooms = sorted({z for rows in saved.values() for z in rows})
out = []
for z in rooms:
    rs = {m: saved[m].get(z, {}) for m in saved}
    s = lambda k: sum(num(r.get(k)) for r in rs.values())
    fable, opus = s("fable_usd"), s("opus_usd")
    astra, sol = shared.get(z, {}).get("astra_usd", 0), shared.get(z, {}).get("sol_usd", 0)
    pct = shared.get(z, {}).get("week_pct", 0)
    if not (fable or opus or astra or sol):
        continue
    out.append({
        "room": z, "version": VERSIONS.get(z, ""),
        "fable_mac_mini": round(num(rs.get("mac-mini", {}).get("fable_usd")), 2),
        "fable_macbook": round(num(rs.get("macbook", {}).get("fable_usd")), 2),
        "fable_usd": round(fable, 2), "opus_usd": round(opus, 2), "claude_usd": round(fable + opus, 2),
        # Weeklies: Claude's all-models week and Fable's own, fitted on the accounts' meters.
        "claude_weeks": round(weekly[z]["claude_weeks"], 3), "fable_weeks": round(weekly[z]["fable_weeks"], 3),
        "astra_usd": round(astra, 2), "sol_usd": round(sol, 2), "codex_usd": round(astra + sol, 2),
        "codex_mac_mini": round(by_machine.get("mac-mini", {}).get(z, 0), 2),
        "codex_macbook": round(by_machine.get("macbook", {}).get(z, 0), 2),
        "codex_week_pct": round(pct, 1), "codex_weeks": round(pct / 100, 3),
        "codex_usd_per_100pct": round(100 * (astra + sol) / pct) if pct >= 1 else None,
        "total_usd": round(fable + opus + astra + sol, 2),
        "all_weeks": round(weekly[z]["claude_weeks"] + pct / 100, 3),
        "weekly_pct": round(100 * weekly[z]["claude_weeks"] + pct, 1),
        "fable_astra_usd": round(fable + astra, 2),
        # Real hours: anything running, Claude or Codex, side by side once. Agent hours add every agent.
        "real_h": round(weekly[z]["real_h"], 1), "agent_h": round(s("agent_h") + s("codex_agent_h"), 1),
        "claude_agent_h": round(s("agent_h"), 1), "codex_agent_h": round(s("codex_agent_h"), 1),
    })
out.sort(key=lambda r: -r["total_usd"])

codex = []
for z, c in sorted(shared.items(), key=lambda kv: (kv[0].startswith("("), -kv[1]["astra_usd"] - kv[1]["sol_usd"])):
    codex.append({"bucket": z, "mac_mini_usd": round(by_machine.get("mac-mini", {}).get(z, 0), 2),
                  "macbook_usd": round(by_machine.get("macbook", {}).get(z, 0), 2),
                  "astra_usd": round(c["astra_usd"], 2), "sol_usd": round(c["sol_usd"], 2),
                  "codex_usd": round(c["astra_usd"] + c["sol_usd"], 2), "week_pct": round(c["week_pct"], 1)})

weeks = collections.defaultdict(list)
for f in sorted((SUPPORT / "stats").glob("*-codex-meter.csv")):
    for r in csv.DictReader(f.open()):
        weeks[int(r["resets_at"]) // 600].append((r["time"], float(r["used_pct"]), int(r["resets_at"])))
week_rows = []
for k in sorted(weeks):
    v = sorted(weeks[k])
    reset = datetime.datetime.fromtimestamp(v[0][2], datetime.UTC)
    week_rows.append({"window_start": (reset - datetime.timedelta(days=7)).strftime("%Y-%m-%dT%H:%MZ"),
                      "resets_at": reset.strftime("%Y-%m-%dT%H:%MZ"),
                      "first_pct": v[0][1], "peak_pct": max(p for _, p, _ in v)})

code = pathlib.Path(__file__).read_text()
meta = [{"label": "usage_dash.py", "value": code, "type": "code", "lang": "python"},
        {"label": "Input", "value": "shard-showcase docs/plans-jake/CLEANROOM-SAGA/support/stats/*.csv (mac-mini 2026-12-28 14:40 UTC, macbook 2026-12-28 14:50 UTC)"}]
summary = [{"real_h_once": round(weekly["(any room)"]["real_h"], 1),
            **{"usd_per_" + k: round(v) for k, v in rates.items()}}]
for name, rows in (("rooms", out), ("codex", codex), ("weeks", week_rows), ("summary", summary)):
    (OUT / f"{name}.json").write_text(json.dumps({"rows": rows, "meta": meta}, indent=1))

# Clean Room Stats. Code and commits come from the checkout with the most commits: git history is shared.
WEEKLY = SUPPORT / "stats" / "weekly"
build = {}
for f in sorted(WEEKLY.glob("*-rooms.csv")):
    for r in csv.DictReader(f.open()):
        if int(r["commits"]) > int(build.get(r["room"], {}).get("commits", -1)):
            build[r["room"]] = r
with (OUT / "cleanroom-rooms.csv").open("w", newline="") as fh:
    w = csv.writer(fh, lineterminator="\n")
    w.writerow(["room", "code", "tests", "files", "commits", "total_usd", "fable_usd", "opus_usd", "codex_usd",
                "weeks", "claude_weeks", "codex_weeks", "real_h", "agent_h", "fable_agent_h", "fable_turns", "prompts"])
    for r in out:
        z, b = r["room"], build[r["room"]]
        s = lambda k: sum(num(saved[m].get(z, {}).get(k)) for m in saved)
        w.writerow([z, b["code"], b["tests"], b["files"], b["commits"], r["total_usd"], r["fable_usd"], r["opus_usd"],
                    r["codex_usd"], r["all_weeks"], r["claude_weeks"], r["codex_weeks"], r["real_h"], r["agent_h"],
                    round(s("fable_agent_h"), 1), int(s("fable_turns")), int(s("prompts"))])
hours = collections.defaultdict(collections.Counter)
ADD = ["fable_usd", "opus_usd", "codex_usd", "fable_turns", "agent_h", "fable_agent_h", "wall_h", "prompts"]
per_codex = {r["room"]: r["codex_weeks"] / r["codex_usd"] if r["codex_usd"] else 0 for r in out}
for f in sorted(WEEKLY.glob("*-hourly.csv")):
    for r in csv.DictReader(f.open()):
        if r["room"] not in per_codex:
            continue
        c = hours[(r["hour"], r["room"])]
        for k in ADD:
            c[k] += num(r[k])
        c["commits"] = max(c["commits"], num(r["commits"]))
        c["weeks"] += num(r["codex_usd"]) * per_codex[r["room"]]
for t, z, v in cw.weeks_by_hour(rates):
    if z in per_codex:
        hours[(t, z)]["weeks"] += v
with (OUT / "cleanroom-hourly.csv").open("w", newline="") as fh:
    w = csv.writer(fh, lineterminator="\n")
    w.writerow(["hour", "room", *ADD, "commits", "weeks"])
    for (t, z), c in sorted(hours.items()):
        c["wall_h"] = min(1, c["wall_h"])
        w.writerow([t, z, *(round(c[k], 4) for k in [*ADD, "commits", "weeks"])])

total = lambda k: round(sum(r[k] for r in out), 2)
print({k: total(k) for k in ("total_usd", "claude_usd", "codex_usd", "claude_weeks", "codex_weeks", "fable_weeks",
                            "all_weeks", "real_h", "agent_h")}, summary)
print("hourly adds up to", {k: round(sum(c[k] for c in hours.values()), 1) for k in ("weeks", "agent_h", "wall_h", "codex_usd", "fable_usd", "opus_usd")})
