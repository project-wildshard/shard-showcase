"""The last N hours of clean-room work on this machine: Claude and Codex, per room.

Claude: this machine's clean-room transcripts (fable-usage.py's folders and
prices), each message once, counted when its timestamp is in the window.
Codex: ~/.codex/sessions rollouts, each token_count event's last_token_usage
in the window. A Codex session belongs to the clean room it ran in (its cwd);
a scratch job (cwd outside game-demos) belongs to the room whose Claude
transcript names that cwd, the session that started it. Codex is tokens and
its own weekly meter (rate_limits.primary.used_percent), never dollars: there
is no list price here for its models.

  python3 -I recent-usage.py [hours]   # default 24
"""
import collections
import datetime
import importlib.util
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("fable_usage", HERE / "fable-usage.py")
fu = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fu)

CODEX = pathlib.Path.home() / ".codex" / "sessions"
ROOM = re.compile(r"game-demos/([A-Za-z0-9-]+)-clean-room")


def when(s):
    return datetime.datetime.fromisoformat(s.replace("Z", "+00:00"))


def mtime(f):
    return datetime.datetime.fromtimestamp(f.stat().st_mtime, datetime.timezone.utc)


def zone(name):
    return name.replace("-zone", "")


def claude(since):
    """{room: Counter(<family>_usd, <family>_tok, <family>_calls)} and {room: [transcript texts]}."""
    out, seen, texts = collections.defaultdict(collections.Counter), set(), collections.defaultdict(list)
    for f in fu.ROOT.glob(fu.PREFIX + "*-clean-room/**/*.jsonl"):
        if mtime(f) < since:
            continue
        z = zone(f.relative_to(fu.ROOT).parts[0][len(fu.PREFIX):-len("-clean-room")])
        text = f.read_text(errors="replace")
        texts[z].append(text)
        for line in text.splitlines():
            if '"usage"' not in line:
                continue
            d = json.loads(line)
            m = d.get("message") or {}
            model, u = m.get("model"), m.get("usage")
            if (not u or model not in fu.RATES or m.get("id") in seen or not d.get("timestamp")
                    or when(d["timestamp"]) < since):
                continue
            seen.add(m.get("id"))
            fam = model.split("-")[1]
            out[z][fam + "_usd"] += fu.cost(model, u)
            out[z][fam + "_tok"] += sum(u.get(k, 0) or 0 for k in fu.TOKEN_KEYS)
            out[z][fam + "_calls"] += 1
    return out, texts


def codex(since, texts):
    """{room: Counter(tokens, cached, out, calls, sessions)}, {room: {model: tokens}}, meter readings."""
    out, models, meter = collections.defaultdict(collections.Counter), collections.defaultdict(
        collections.Counter), []
    for f in sorted(CODEX.glob("*/*/*/*.jsonl")):
        if mtime(f) < since:
            continue
        text = f.read_text(errors="replace")
        cwd = (re.search(r'"cwd":"([^"]*)"', text) or [None, ""])[1]
        m = ROOM.search(cwd)
        room = zone(m[1]) if m else next((z for z, ts in texts.items() if any(cwd in t for t in ts)),
                                         "other")
        model, used = None, False
        for line in text.splitlines():
            if '"turn_context"' in line:
                model = json.loads(line)["payload"].get("model") or model
            if '"token_count"' not in line:
                continue
            d = json.loads(line)
            if when(d["timestamp"]) < since:
                continue
            p = d["payload"]
            rl = (p.get("rate_limits") or {}).get("primary")
            if rl:
                meter.append((d["timestamp"], rl["used_percent"], rl.get("resets_at")))
            u = (p.get("info") or {}).get("last_token_usage")
            if not u:
                continue
            used = True
            c = out[room]
            c["tokens"] += u.get("total_tokens", 0)
            c["cached"] += u.get("cached_input_tokens", 0)
            c["out"] += u.get("output_tokens", 0)
            c["calls"] += 1
            models[room][model] += u.get("total_tokens", 0)
        out[room]["sessions"] += used
    return out, models, sorted(meter)


def main():
    hours = float(sys.argv[1]) if len(sys.argv) > 1 else 24
    now = datetime.datetime.now(datetime.timezone.utc)
    since = now - datetime.timedelta(hours=hours)
    cl, texts = claude(since)
    cx, models, meter = codex(since, texts)
    print(f"{since:%Y-%m-%d %H:%M} to {now:%Y-%m-%d %H:%M} UTC ({hours:g} h), {fu.machine()}\n")
    print("| Clean room   | Fable $ | Opus $ | Sonnet $ | Claude $ | Fable % |")
    print("|--------------|--------:|-------:|---------:|---------:|--------:|")
    rows = sorted(cl, key=lambda z: -cl[z]["fable_usd"])
    t = collections.Counter()
    for z in rows + ["**total**"]:
        c = cl[z] if z != "**total**" else t
        allc = sum(v for k, v in c.items() if k.endswith("_usd"))
        print(f"| {z:<12} | {c['fable_usd']:>7,.0f} | {c['opus_usd']:>6,.0f} "
              f"| {c['sonnet_usd']:>8,.0f} | {allc:>8,.0f} | {100 * c['fable_usd'] / 600:>6.0f}% |")
        if z != "**total**":
            t.update(c)
    print("\n| Clean room   | Sessions | Codex Mtok | Cached | Out Mtok |")
    print("|--------------|---------:|-----------:|-------:|---------:|")
    t = collections.Counter()
    for z in sorted(cx, key=lambda z: -cx[z]["tokens"]) + ["**total**"]:
        c = cx[z] if z != "**total**" else t
        cached = f"{100 * c['cached'] / c['tokens']:.0f}%" if c["tokens"] else "–"
        print(f"| {z:<12} | {c['sessions']:>8} | {c['tokens'] / 1e6:>10.1f} | {cached:>6} "
              f"| {c['out'] / 1e6:>8.2f} |")
        if z != "**total**":
            t.update(c)
    print()
    for z in models:
        print(f"Codex models, {z}: " + ", ".join(f"{m} {v / 1e6:.1f} Mtok" for m, v in models[z].most_common()))
    for r in sorted({(m[2] or 0) // 60 for m in meter}):  # one window; resets_at jitters by a second
        ms = [m for m in meter if (m[2] or 0) // 60 == r]
        r = ms[-1][2]
        reset = datetime.datetime.fromtimestamp(r, datetime.timezone.utc) if r else None
        print(f"Codex weekly meter: {ms[0][1]:g}% at {ms[0][0][:16]} to {ms[-1][1]:g}% at "
              f"{ms[-1][0][:16]} UTC" + (f", resets {reset:%Y-%m-%d %H:%M} UTC" if reset else ""))


if __name__ == "__main__":
    main()
