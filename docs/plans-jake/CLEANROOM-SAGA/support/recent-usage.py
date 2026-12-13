"""The last N hours of clean-room work on this machine: Claude and Codex, per room.

Claude: this machine's clean-room transcripts (fable-usage.py's folders and
prices), each message once, counted when its timestamp is in the window.
Codex: codex-usage.py's tally from the window's start: Astra and Sol at list
price, and each room's share of the Codex weekly meter's rise.

  python3 -I recent-usage.py [hours]   # default 24
"""
import collections
import datetime
import importlib.util
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, HERE / file)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


fu = load("fable_usage", "fable-usage.py")
cu = load("codex_usage", "codex-usage.py")


def claude(since):
    """{room: Counter(<family>_usd, <family>_tok, <family>_calls)}, messages in the window."""
    out, seen = collections.defaultdict(collections.Counter), set()
    for f in fu.ROOT.glob(fu.PREFIX + "*-clean-room/**/*.jsonl"):
        if f.stat().st_mtime < since:
            continue
        z = f.relative_to(fu.ROOT).parts[0][len(fu.PREFIX):-len("-clean-room")].replace("-zone", "")
        for line in f.open(errors="replace"):
            if '"usage"' not in line:
                continue
            d = json.loads(line)
            m = d.get("message") or {}
            model, u = m.get("model"), m.get("usage")
            if (not u or model not in fu.RATES or m.get("id") in seen or not d.get("timestamp")
                    or cu.ts(d["timestamp"]) < since):
                continue
            seen.add(m.get("id"))
            fam = model.split("-")[1]
            out[z][fam + "_usd"] += fu.cost(model, u)
            out[z][fam + "_tok"] += sum(u.get(k, 0) or 0 for k in fu.TOKEN_KEYS)
            out[z][fam + "_calls"] += 1
    return out


def main():
    hours = float(sys.argv[1]) if len(sys.argv) > 1 else 24
    now = datetime.datetime.now(datetime.timezone.utc)
    since = now - datetime.timedelta(hours=hours)
    cl = claude(since.timestamp())
    cx = cu.tally(since.timestamp())
    print(f"{since:%Y-%m-%d %H:%M} to {now:%Y-%m-%d %H:%M} UTC ({hours:g} h), {fu.machine()}\n")
    print("| Clean room   | Fable $ | Opus $ | Sonnet $ | Claude $ | Fable % |")
    print("|--------------|--------:|-------:|---------:|---------:|--------:|")
    t = collections.Counter()
    for z in sorted(cl, key=lambda z: -cl[z]["fable_usd"]) + ["**total**"]:
        c = cl[z] if z != "**total**" else t
        allc = sum(v for k, v in c.items() if k.endswith("_usd"))
        print(f"| {z:<12} | {c['fable_usd']:>7,.0f} | {c['opus_usd']:>6,.0f} "
              f"| {c['sonnet_usd']:>8,.0f} | {allc:>8,.0f} | {100 * c['fable_usd'] / 600:>6.0f}% |")
        if z != "**total**":
            t.update(c)
    print("\n| Clean room         | Astra $ | Sol $ | Codex % |  Mtok | Agent h | Prompts |")
    print("|--------------------|--------:|------:|--------:|------:|--------:|--------:|")
    t = collections.Counter()
    order = sorted(cx, key=lambda r: (r.startswith("("), -cx[r]["astra_usd"] - cx[r]["sol_usd"]))
    for z in order + ["**total**"]:
        c = cx[z] if z != "**total**" else t
        tok = sum(c[f + "_tok"] for f in ("astra", "sol", "other"))
        print(f"| {z:<18} | {c['astra_usd']:>7,.0f} | {c['sol_usd']:>5,.0f} | {c['week_pct']:>6.1f}% "
              f"| {tok / 1e6:>5,.1f} | {c['agent_h']:>7,.1f} | {c['prompts']:>7,} |")
        if z != "**total**":
            t.update(c)
    print("\nCodex % is the room's share of the Codex weekly meter's rise in the window.")


if __name__ == "__main__":
    main()
