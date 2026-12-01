"""Fable (and Opus) spend per clean-room Claude Code session, at API list price.

Reads this machine's transcripts (~/.claude/projects/*-clean-room/**/*.jsonl,
subagents included), counts each assistant message once (by message id) and
prices its usage. Prints a markdown table for fable-usage.md.

  python3 -I fable-usage.py [--brief] [week_usd]

--brief prints one line instead (the session brief's Fable line, from
.agents/hooks/fable-usage.sh), and nothing on a machine with no clean rooms.

`week_usd` (default 600, Jake 2026-11-30) is one weekly Fable allowance in
list-price dollars; each zone's % of a week is its Fable $ over that.
"""
import collections
import json
import pathlib
import sys

ROOT = pathlib.Path.home() / ".claude" / "projects"
PREFIX = "-Users-jakeverbaten-projects-game-demos-"

# $/MTok list price: input, output, cache write 5m, cache write 1h, cache read.
RATES = {
    "claude-fable-5-2": (8, 40, 10, 16, 0.20),
    "claude-opus-5-5": (4, 20, 5, 8, 0.20),
    "claude-sonnet-5-5": (2, 10, 2.5, 4, 0.10),
    "claude-haiku-5-5": (0.10, 0.50, 0.125, 0.20, 0.01),
}


def cost(model, u):
    r = RATES[model]
    cc = u.get("cache_creation") or {}
    c5 = cc.get("ephemeral_5m_input_tokens", 0) if cc else u.get("cache_creation_input_tokens", 0)
    c1 = cc.get("ephemeral_1h_input_tokens", 0)
    usd = (u.get("input_tokens", 0) * r[0] + u.get("output_tokens", 0) * r[1]
           + c5 * r[2] + c1 * r[3] + u.get("cache_read_input_tokens", 0) * r[4]) / 1e6
    return usd * (2 if u.get("speed") == "fast" else 1)


def tally():
    seen, usd, span = set(), collections.defaultdict(float), {}
    for f in ROOT.glob(PREFIX + "*-clean-room/**/*.jsonl"):
        zone = f.relative_to(ROOT).parts[0][len(PREFIX):-len("-clean-room")].replace("-zone", "")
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
            if family == "fable" and d.get("timestamp"):
                a, b = span.get(zone, (d["timestamp"], d["timestamp"]))
                span[zone] = (min(a, d["timestamp"]), max(b, d["timestamp"]))
    return usd, span


def main():
    args = [a for a in sys.argv[1:] if a != "--brief"]
    week = float(args[0]) if args else 600.0
    usd, span = tally()
    zones = sorted({z for z, _ in usd}, key=lambda z: -usd[(z, "fable")])
    fable_total = sum(usd[(z, "fable")] for z in zones)
    if "--brief" in sys.argv:
        if zones:
            print(f"-- Fable in clean rooms: {100 * fable_total / week:.0f}% of a ${week:,.0f} week"
                  f" (${fable_total:,.0f} list); docs/plans-jake/CLEANROOM-SAGA/support/fable-usage.md --")
        return
    print(f"| Clean room   | Fable $ | % of a week | Opus $ | Fable from–to (UTC) |")
    print(f"|--------------|---------|-------------|--------|---------------------|")
    for z in zones:
        f, o = usd[(z, "fable")], usd[(z, "opus")]
        a, b = span.get(z, ("", ""))
        print(f"| {z:<12} | {f:7,.0f} | {100 * f / week:10.0f}% | {o:6,.0f} | {a[5:10]} → {b[5:10]}       |")
    opus_total = sum(usd[(z, 'opus')] for z in zones)
    print(f"| **total**    | {fable_total:7,.0f} | {100 * fable_total / week:10.0f}% | {opus_total:6,.0f} |                     |")
    print(f"\nOne weekly Fable allowance taken as ${week:,.0f} at list price.")


if __name__ == "__main__":
    main()
