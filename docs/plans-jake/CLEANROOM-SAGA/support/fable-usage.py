"""Fable (and Opus) spend per clean room, at API list price, across machines.

Reads this machine's transcripts (~/.claude/projects/*-clean-room/**/*.jsonl,
subagents included), counts each assistant message once (by message id) and
prices its usage. Adds the other machines' saved snapshots (stats/<machine>.csv,
written by `cleanroom-stats.py --save` on each machine). Prints a markdown
table for fable-usage.md.

  python3 -I fable-usage.py [--brief] [week_usd]

--brief prints one line instead (the session brief's Fable line, from
.agents/hooks/fable-usage.sh), and nothing on a machine with no clean rooms.

`week_usd` (default 600, Jake 2026-11-30) is one weekly Fable allowance in
list-price dollars; each zone's % of a week is its Fable $ over that.
"""
import collections
import csv
import json
import os
import pathlib
import re
import socket
import sys

HERE = pathlib.Path(__file__).resolve().parent
DEMOS = pathlib.Path.home() / "projects" / "game-demos"
ROOT = pathlib.Path.home() / ".claude" / "projects"
# Claude Code names a project's transcript folder after its path, every
# character other than a letter or digit turned into "-".
PREFIX = re.sub(r"[^A-Za-z0-9]", "-", str(DEMOS)) + "-"
STATS = HERE / "stats"
# Folders that are a clean room's own work under another name.
ALSO = {"nine-dragon-v2-plan": "nine-dragon"}
# Hostnames to the short names the stats/ files use.
ALIASES = {"jakes-personal-macbook-m5-max": "macbook", "jakes-mac-mini": "mac-mini"}

# $/MTok list price: input, output, cache write 5m, cache write 1h, cache read
# (platform.claude.com/docs/en/about-claude/pricing, checked 2026-12-22).
RATES = {
    "claude-fable-5-2": (8, 40, 10, 16, 0.20),
    "claude-opus-5-6": (4, 20, 5, 8, 0.20),
    "claude-opus-5-5": (4, 20, 5, 8, 0.20),
    "claude-sonnet-5-6": (2, 10, 2.5, 4, 0.10),
    "claude-sonnet-5-5": (2, 10, 2.5, 4, 0.10),
    "claude-haiku-5-5": (0.10, 0.50, 0.125, 0.20, 0.01),
}


def folders():
    """[(zone, transcript folder)] of every clean room on this machine, ALSO's included."""
    out = [(d.name[len(PREFIX):-len("-clean-room")].replace("-zone", ""), d)
           for d in sorted(ROOT.glob(PREFIX + "*-clean-room"))]
    return out + [(z, ROOT / (PREFIX + n)) for n, z in ALSO.items() if (ROOT / (PREFIX + n)).is_dir()]


def transcripts():
    """(zone, file) for every clean-room transcript on this machine, subagents included."""
    for zone, d in folders():
        for f in d.glob("**/*.jsonl"):
            yield zone, f


def machine():
    """This machine's short name: $CLEANROOM_MACHINE, else its hostname."""
    h = os.environ.get("CLEANROOM_MACHINE") or socket.gethostname().split(".")[0].lower()
    return ALIASES.get(h, h)


def saved():
    """The other machines' snapshots: {machine: {room: row}}, row values as strings."""
    out = {}
    for f in sorted(STATS.glob("*.csv")):
        if f.stem != machine() and "-codex-" not in f.stem:  # not the Codex timelines
            with f.open() as fh:
                out[f.stem] = {r["room"]: r for r in csv.DictReader(fh)}
    return out


def num(v):
    """A saved CSV cell as a number; blank (not recorded) is None."""
    return float(v) if v not in (None, "") else None


def cost(model, u):
    r = RATES[model]
    cc = u.get("cache_creation") or {}
    c5 = cc.get("ephemeral_5m_input_tokens", 0) if cc else u.get("cache_creation_input_tokens", 0)
    c1 = cc.get("ephemeral_1h_input_tokens", 0)
    usd = (u.get("input_tokens", 0) * r[0] + u.get("output_tokens", 0) * r[1]
           + c5 * r[2] + c1 * r[3] + u.get("cache_read_input_tokens", 0) * r[4]) / 1e6
    return usd * (2 if u.get("speed") == "fast" else 1)


TOKEN_KEYS = ("input_tokens", "output_tokens", "cache_creation_input_tokens", "cache_read_input_tokens")


def tally():
    """This machine's (zone, family) -> list $, Fable span per zone, and tokens.

    tokens[(zone, family)] is every token the calls billed (input, output,
    cache writes and cache reads); tokens[(zone, family + "_out")] is output only.
    """
    seen, usd, span, tokens = set(), collections.defaultdict(float), {}, collections.Counter()
    for zone, f in transcripts():
        for line in f.open(errors="replace"):
            if '"usage"' not in line:
                continue
            d = json.loads(line)
            m = d.get("message") or {}
            model, u = m.get("model"), m.get("usage")
            if not u or model not in RATES or m.get("id") in seen:
                if u and model not in RATES and model != "<synthetic>":
                    sys.exit(f"no rate for {model}")
                continue
            seen.add(m.get("id"))
            family = model.split("-")[1]
            usd[(zone, family)] += cost(model, u)
            tokens[(zone, family)] += sum(u.get(k, 0) or 0 for k in TOKEN_KEYS)
            tokens[(zone, family + "_out")] += u.get("output_tokens", 0) or 0
            if family == "fable" and d.get("timestamp"):
                a, b = span.get(zone, (d["timestamp"], d["timestamp"]))
                span[zone] = (min(a, d["timestamp"]), max(b, d["timestamp"]))
    return usd, span, tokens


def fable_by_machine():
    """{machine: {zone: Fable $}}, this machine live, the others from stats/."""
    usd, _, _ = tally()
    out = {m: {z: num(r["fable_usd"]) or 0 for z, r in rows.items()} for m, rows in saved().items()}
    out[machine()] = {z: v for (z, fam), v in usd.items() if fam == "fable"}
    return out


def main():
    args = [a for a in sys.argv[1:] if a != "--brief"]
    week = float(args[0]) if args else 600.0
    by = fable_by_machine()
    here = machine()
    machines = sorted(by, key=lambda m: (m == here, m))  # this machine last
    zones = {z for m in by for z in by[m]}
    total = {z: sum(by[m].get(z, 0) for m in by) for z in zones}
    zones = sorted(zones, key=lambda z: -total[z])
    grand = sum(total.values())
    if "--brief" in sys.argv:
        if by[here]:
            print(f"-- Fable in clean rooms: {100 * grand / week:.0f}% of a ${week:,.0f} week"
                  f" (${grand:,.0f} list, ${sum(by[here].values()):,.0f} on {here});"
                  f" docs/plans-jake/CLEANROOM-SAGA/support/fable-usage.md --")
        return
    cols = "".join(f" {m[:10]:>10} |" for m in machines)
    print(f"| Clean room   |{cols} Fable $ | % of a week |")
    print(f"|--------------|{'-----------:|' * len(machines)}--------:|------------:|")
    for z in zones + ["**total**"]:
        vals = ({m: by[m].get(z, 0) for m in machines} if z != "**total**"
                else {m: sum(by[m].values()) for m in machines})
        t = total[z] if z != "**total**" else grand
        cells = "".join(f" {vals[m]:>10,.0f} |" for m in machines)
        print(f"| {z:<12} |{cells} {t:>7,.0f} | {100 * t / week:>10.0f}% |")
    print(f"\nOne weekly Fable allowance taken as ${week:,.0f} at list price.")


if __name__ == "__main__":
    main()
