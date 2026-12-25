"""Weekly allowances and real hours per clean room, across machines.

Claude's transcripts hold no meter, but the MacBook logs the /usage meters of
Jake's three accounts every hour (~/.claude/usage-log, OpenUsage). SPANS are the
stretches where one account's meter climbed and the spend on it is known, both
machines and all projects. A least-squares fit over them gives list-price $ per
100% of a week for Opus and for Fable, before and after the holiday 2x, and a
room's weeklies are its $ at those rates:

  all-models week   every Claude $ counts; Fable $ weigh more than Opus $
  Fable week        Fable's own limit, inside the all-models one

So a weekly is an allowance at the size it had then: one from 12-21 on holds
twice the $. Codex weeklies are codex-usage.py's measured share. Real hours are
the time anything ran in the room, Claude or Codex, on either machine, side by
side once.

  python3 -I claude-weeklies.py --save     # on each machine: stats/weekly/<machine>-*.csv
  python3 -I claude-weeklies.py            # the fit, its error and the table, from saved files
  python3 -I claude-weeklies.py --json     # {room: {...}} for the dashboard
"""
import collections
import csv
import datetime
import importlib.util
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "stats" / "weekly"
LOG = pathlib.Path.home() / ".claude" / "usage-log"
sys.dont_write_bytecode = True


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, HERE / file)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


fu, cu = load("fable_usage", "fable-usage.py"), load("codex_usage", "codex-usage.py")
OTHER = "(not a clean room)"
START = "2026-11-23T00:00"
DOUBLE = "2026-12-21T00:00"  # the 2x allowance: 12-19 still ran at the old size, 12-21 at the new
# The usage log's account ids, as letters (no emails in the repo).
ACCOUNTS = {"claude": "A", "claude@4f2ffe22": "B", "claude@28cee727": "C"}
# account, from, to, machines whose spend was on it. Each starts and ends on fresh
# readings, below 100% (a full meter stops counting), with no reset inside.
SPANS = [
    ("B", "2026-11-25T04:17", "2026-11-26T21:17", ["macbook"]),
    ("A", "2026-11-27T06:17", "2026-11-27T15:17", ["macbook", "mac-mini"]),
    ("B", "2026-12-06T14:17", "2026-12-08T06:17", ["macbook"]),
    ("C", "2026-12-08T12:17", "2026-12-11T04:17", ["macbook"]),
    ("A", "2026-12-11T21:17", "2026-12-13T10:17", ["macbook"]),
    ("B", "2026-12-13T13:17", "2026-12-14T06:17", ["macbook"]),
    ("C", "2026-12-15T16:17", "2026-12-18T21:17", ["macbook"]),
    ("A", "2026-12-19T01:17", "2026-12-19T13:17", ["macbook", "mac-mini"]),
    ("B", "2026-12-21T01:17", "2026-12-23T01:17", ["macbook"]),
    ("A", "2026-12-23T03:17", "2026-12-23T12:17", ["macbook", "mac-mini"]),
    ("A", "2026-12-24T13:17", "2026-12-25T17:17", ["macbook"]),
    ("C", "2026-12-24T13:17", "2026-12-25T17:17", ["mac-mini"]),
]


def merge(spans, gap=0):
    out = []
    for a, b in sorted(spans):
        if out and a <= out[-1][1] + gap:
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out


def save():
    OUT.mkdir(parents=True, exist_ok=True)
    zones = {str(d): z for z, d in fu.folders()}
    since = cu.ts(START + ":00Z")
    seen, usd, spans = set(), collections.Counter(), collections.defaultdict(list)
    for d in sorted(fu.ROOT.iterdir(), key=lambda d: (str(d) not in zones, str(d))):
        room = zones.get(str(d), OTHER)
        for f in d.glob("**/*.jsonl") if d.is_dir() else ():
            if f.stat().st_mtime < since:
                continue
            times = []
            for line in f.open(errors="replace"):
                if '"timestamp"' not in line:
                    continue
                try:
                    j = json.loads(line)
                except ValueError:  # a line still being written
                    continue
                t = j.get("timestamp")
                if not isinstance(t, str) or t < START or j.get("type") not in (
                        "user", "assistant", "attachment", "system"):
                    continue
                times.append(cu.ts(t))
                m = j.get("message") if isinstance(j.get("message"), dict) else {}
                u, model = m.get("usage"), m.get("model")
                if u and model in fu.RATES and m.get("id") not in seen:
                    seen.add(m.get("id"))
                    fam = "fable" if "fable" in model else "opus"  # Sonnet and Haiku with Opus
                    usd[(t[:15] + "0", room, fam)] += fu.cost(model, u)
            if room != OTHER:
                spans[room] += cu.active(times, since)[1]
    cu.tally(since)
    for room, sp in cu.SPANS_BY_ROOM.items():
        if not room.startswith("("):
            spans[room] += sp
    name = fu.machine()
    with (OUT / f"{name}-spend.csv").open("w", newline="") as fh:
        w = csv.writer(fh, lineterminator="\n")
        w.writerow(["time", "room", "family", "usd"])
        w.writerows([*k, round(v, 4)] for k, v in sorted(usd.items()))
    with (OUT / f"{name}-hours.csv").open("w", newline="") as fh:
        w = csv.writer(fh, lineterminator="\n")
        w.writerow(["room", "start", "end"])
        for room in sorted(spans):
            w.writerows([room, round(a), round(b)] for a, b in merge(spans[room], 1))
    if LOG.is_dir():
        with (OUT / "claude-meter.csv").open("w", newline="") as fh:
            w = csv.writer(fh, lineterminator="\n")
            w.writerow(["time", "account", "week_pct", "fable_pct", "resets_at"])
            for f in sorted(LOG.glob("*.jsonl")):
                for line in f.open():
                    d = json.loads(line)
                    if d["at"] < START:
                        continue
                    for a in d.get("accounts", []):
                        if not a["stale"] and a["weekly_used"] is not None and a["id"] in ACCOUNTS:
                            w.writerow([d["at"][:16], ACCOUNTS[a["id"]], a["weekly_used"],
                                        a["fable_used"] or 0, (a["weekly_resets"] or "")[:16]])


def rows(name):
    with (OUT / name).open() as fh:
        return list(csv.DictReader(fh))


def spend():
    return {f.name.removesuffix("-spend.csv"): [(r["time"], r["room"], r["family"], float(r["usd"]))
            for r in rows(f.name)] for f in sorted(OUT.glob("*-spend.csv"))}


def fit(sp):
    """$ per 100%: {"opus", "fable", "opus2x"} of the all-models week, "fable_week"; and the check."""
    meter = {(r["account"], r["time"]): (float(r["week_pct"]), float(r["fable_pct"]))
             for r in rows("claude-meter.csv")}
    obs = []
    for acc, a, b, machines in SPANS:
        (w0, f0), (w1, f1) = meter[(acc, a)], meter[(acc, b)]
        s = collections.Counter()
        for m in machines:
            for t, _, fam, v in sp[m]:
                if a <= t < b:
                    s[fam] += v
        obs.append((a, b, acc, machines, s["opus"], s["fable"], w1 - w0, f1 - f0))
    pre = [o for o in obs if o[0] < DOUBLE]
    post = [o for o in obs if o[0] >= DOUBLE]
    oo, ff, of = (sum(o[4] ** 2 for o in pre), sum(o[5] ** 2 for o in pre), sum(o[4] * o[5] for o in pre))
    ow, fw = sum(o[4] * o[6] for o in pre), sum(o[5] * o[6] for o in pre)
    det = oo * ff - of * of
    x, y = (ow * ff - fw * of) / det, (fw * oo - ow * of) / det
    z = sum(o[4] * o[6] for o in post) / sum(o[4] ** 2 for o in post)
    big = [o for o in pre if o[7] >= 20]  # spans where Fable's own meter moved enough to read
    v = sum(o[5] * o[7] for o in big) / sum(o[5] ** 2 for o in big)
    rates = {"opus": 100 / x, "fable": 100 / y, "opus2x": 100 / z, "fable_week": 100 / v}
    return rates, [(*o, o[4] / rates["opus"] * 100 + o[5] / rates["fable"] * 100 if o[0] < DOUBLE
                    else o[4] / rates["opus2x"] * 100) for o in obs]


def weeks(rates, t, fam, v):
    """v list-price $ spent at t, as a share of the all-models week."""
    two = t >= DOUBLE
    if fam == "fable":
        return v / (rates["fable"] * (rates["opus2x"] / rates["opus"] if two else 1))
    return v / rates["opus2x" if two else "opus"]


def weeks_by_hour(rates):
    """(hour, room, weeks) of every saved Claude row."""
    for rs in spend().values():
        for t, room, fam, v in rs:
            yield t[:13] + ":00Z", room, weeks(rates, t, fam, v)


def rooms():
    sp = spend()
    rates, check = fit(sp)
    out = collections.defaultdict(collections.Counter)
    for rs in sp.values():
        for t, room, fam, v in rs:
            out[room]["claude_weeks"] += weeks(rates, t, fam, v)
            out[room]["claude_usd"] += v
            if fam == "fable":
                out[room]["fable_weeks"] += v / rates["fable_week"]
    spans = collections.defaultdict(list)
    for f in OUT.glob("*-hours.csv"):
        for r in rows(f.name):
            spans[r["room"]].append((int(r["start"]), int(r["end"])))
    for room, s in spans.items():
        out[room]["real_h"] = sum(b - a for a, b in merge(s)) / 3600
    out["(any room)"]["real_h"] = sum(b - a for a, b in merge(x for s in spans.values() for x in s)) / 3600
    cu.fable_usage.machine = lambda: "(none)"  # every machine's saved Codex timeline counts, none live
    cu.TIMELINE = (collections.Counter(), [])
    shared, _ = cu.merged()
    for room, c in shared.items():
        if not room.startswith("(") or room == OTHER:
            out[room]["codex_weeks"] = c["week_pct"] / 100
    return rates, check, out


def main():
    if "--save" in sys.argv:
        return save()
    rates, check, out = rooms()
    if "--json" in sys.argv:
        return print(json.dumps({"rates": rates, "rooms": out}))
    print("$ per 100% of a week: " + ", ".join(f"{k} ${v:,.0f}" for k, v in rates.items()) + "\n")
    print("| Meter climb (UTC)         | Acct | Opus $ | Fable $ | Read | Fit |")
    print("|---------------------------|------|-------:|--------:|-----:|----:|")
    for a, b, acc, ms, o, f, w, _, p in check:
        print(f"| {a[5:].replace('T', ' ')} to {b[5:].replace('T', ' ')} | {acc}    | {o:>6,.0f} | {f:>7,.0f} "
              f"| {w:>3.0f}% | {p:>2.0f}% |")
    print("\n| Clean room   | Claude weeks | Fable's limit | Codex weeks | Weeks | Real h |")
    print("|--------------|-------------:|--------------:|------------:|------:|-------:|")
    names = sorted((r for r in out if not r.startswith("(") and out[r]["claude_weeks"] + out[r]["codex_weeks"]),
                   key=lambda r: -out[r]["claude_weeks"] - out[r]["codex_weeks"])
    t = collections.Counter()
    for r in names:
        t.update(out[r])
    out["**total**"] = t
    for r in names + ["**total**", OTHER]:
        c = out[r]
        print(f"| {r[:12]:<12} | {c['claude_weeks']:>12.2f} | {c['fable_weeks']:>13.2f} | {c['codex_weeks']:>11.2f} "
              f"| {c['claude_weeks'] + c['codex_weeks']:>5.2f} | {c['real_h']:>6.1f} |")
    print(f"\nHours with any room running: {out['(any room)']['real_h']:.1f}.")


if __name__ == "__main__":
    main()
