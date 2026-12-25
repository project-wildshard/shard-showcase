"""Clean-room usage for the dashboard: both machines' saved stats, Codex meter shared once.

Reads only what is committed in shard-showcase's docs/plans-jake/CLEANROOM-SAGA/support/stats/:
each machine's <machine>.csv (Claude and Codex per room) and its Codex timeline
(<machine>-codex-spend.csv, <machine>-codex-meter.csv), merged by codex-usage.py's merged().
Writes rooms.json, codex.json and weeks.json, each {rows, meta}, the data files of the
Clean-room usage dashboard (https://claude.ai/artifact/RfLNzqaWVdWbNm9rHdkcxK):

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

num = lambda v: float(v) if v not in (None, "") else 0.0
saved = {}
for f in sorted((SUPPORT / "stats").glob("*.csv")):
    if "-codex-" not in f.stem:
        saved[f.stem] = {r["room"]: r for r in csv.DictReader(f.open())}

# Each room's current version: showcase.wildshard.io's src/zones.json (e6e4d06, 2026-12-15),
# except Nalati, whose V2 is under way but not on the site yet (Jake, 2026-12-15:
# "7/9 are on V2+ ; only 2 are on V1 ( sky reach & nine dragon )"), and Sky Reach, whose V2
# ran on the Mac mini on Codex 12-16 to 12-17, the eighth (Jake, 2026-12-17: "that 8th zone").
# Driftwood is V3 since 2026-12-22 (A67). Nine Dragon's V2 is still being built.
VERSIONS = {"showcase": "V3", "mossgate": "V3", "brasscap": "V3.1", "pine-hollow": "V2",
            "driftwood": "V3", "signal-dunes": "V2", "nalati": "V2", "sky-reach": "V2",
            "nine-dragon": "V1"}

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
        "fable_week_pct": round(100 * fable / 600, 1), "fable_weeks": round(fable / 600, 2),
        "astra_usd": round(astra, 2), "sol_usd": round(sol, 2), "codex_usd": round(astra + sol, 2),
        "codex_mac_mini": round(by_machine.get("mac-mini", {}).get(z, 0), 2),
        "codex_macbook": round(by_machine.get("macbook", {}).get(z, 0), 2),
        "codex_week_pct": round(pct, 1), "codex_weeks": round(pct / 100, 2),
        "codex_usd_per_100pct": round(100 * (astra + sol) / pct) if pct >= 1 else None,
        "total_usd": round(fable + opus + astra + sol, 2),
        # Weeklies of Claude + Codex: Fable's at the assumed $600 a week, Codex's measured on its
        # meter. Opus has no weekly of its own here, so it counts in dollars only.
        "weekly_pct": round(100 * fable / 600 + pct, 1),
        "fable_astra_usd": round(fable + astra, 2),
        "wall_h": round(s("wallclock_h"), 1), "agent_h": round(s("agent_h") + s("codex_agent_h"), 1),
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
        {"label": "Input", "value": "shard-showcase docs/plans-jake/CLEANROOM-SAGA/support/stats/*.csv (mac-mini 2026-12-25 16:29 UTC, macbook 2026-12-25 16:43 UTC)"}]
for name, rows in (("rooms", out), ("codex", codex), ("weeks", week_rows)):
    (OUT / f"{name}.json").write_text(json.dumps({"rows": rows, "meta": meta}, indent=1))
print(json.dumps(out[:3], indent=1)); print(codex[-3:]); print(week_rows)
