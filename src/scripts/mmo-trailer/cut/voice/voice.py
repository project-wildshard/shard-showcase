#!/usr/bin/env python3
"""The elder: measures every take of a line, picks one per line, and writes it trimmed and levelled.

  <venv>/bin/python voice.py measure <dir of takes>            a table of every take
  <venv>/bin/python voice.py jobs <a|b> <out.json>             speech jobs for one voice, from timeline.json and cast.json
  <venv>/bin/python voice.py pick <a|b> <dir> <out dir>        the best take of each line -> line-0.wav ... and picked.json

<venv> is ~/ml/speech/drama-3/.venv (numpy, scipy, soundfile). Whisper medium.en writes down what it hears; a take
with a wrong word is never picked. Nobody has to have listened: everything here is a measurement, and says so.
"""
import difflib
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfiltfilt

HERE = Path(__file__).resolve().parent
TIMELINE = json.loads((HERE / "../../timeline.json").read_text())
CAST = json.loads((HERE / "cast.json").read_text()) if (HERE / "cast.json").exists() else {}
WHISPER = Path.home() / ".cache/whisper/ggml-medium.en.bin"


def words(text):
    return re.findall(r"[a-z']+", text.lower())


def heard(path):
    with tempfile.TemporaryDirectory() as tmp:
        wav = f"{tmp}/a.wav"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(path), "-ar", "16000", "-ac", "1", wav], check=True)
        out = subprocess.run(["whisper-cli", "-m", str(WHISPER), "-l", "en", "-nt", "-np", "-f", wav], capture_output=True, text=True)
    return " ".join(out.stdout.split())


def wrong(want, got):
    """words missing, added or changed"""
    a, b = words(want), words(got)
    return sum(max(i2 - i1, j2 - j1) for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, False).get_opcodes() if tag != "equal")


def look(path, text=None):
    x, sr = sf.read(path)
    if x.ndim > 1:
        x = x.mean(1)
    n, hop = int(sr * 0.04), int(sr * 0.01)
    fr = np.lib.stride_tricks.sliding_window_view(x, n)[::hop]
    db = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    speech = db > db.max() - 30
    a, z = np.flatnonzero(speech)[[0, -1]]
    level = 10 * np.log10(np.mean(10 ** (db[speech] / 10)))
    floor = np.percentile(db, 3)
    # pitch, by autocorrelation
    w = fr * np.hanning(n)
    ac = np.fft.irfft(np.abs(np.fft.rfft(w, 2 * n)) ** 2)[:, :n]
    lo, hi = int(sr / 400), int(sr / 65)
    pk = ac[:, lo:hi].argmax(1) + lo
    ok = speech & (ac[np.arange(len(ac)), pk] > 0.5 * ac[:, 0])
    f0 = sr / pk[ok]
    st = 12 * np.log2(f0 / np.median(f0))
    good = np.abs(st) < 12
    # loudness in half-second steps while speaking: how much it sinks or jumps
    said = db[speech]
    half = [10 * np.log10(np.mean(10 ** (said[i:i + 50] / 10))) for i in range(0, max(1, len(said) - 50), 25)]
    # a click: one sample far from its neighbours and from the 2 ms round it
    d = np.abs(x[1:-1] - 0.5 * (x[:-2] + x[2:]))
    k = int(sr * 0.002)
    local = np.sqrt(np.convolve(d ** 2, np.ones(k) / k, "same")) + 1e-6
    clicks = int(np.sum((d > 6.5 * local) & (d > 0.02 * np.abs(x).max())))
    r = {
        "file": Path(path).name,
        "secs": round((z - a) * hop / sr + 0.04, 2),
        "start": round(a * hop / sr, 2),
        "tail": round(float(db[-4:].mean() - level), 1),  # what is left at the file's end: near 0 means it was cut off
        "level": round(float(level), 1),
        "snr": round(float(level - floor), 1),
        "steady": round(float(np.std(half)), 1),
        "pitch": round(float(np.median(f0))),
        "melody": round(float(np.std(st[good])), 1),  # semitones of movement: under 2 is flat, over 5 is theatrical
        "jumps": round(float(1 - good.mean()), 2),
        "clicks": clicks,
        "gap": round(0.01 * max((len(g) for g in "".join("1" if s else "0" for s in speech[a:z]).split("1")), default=0), 2),
    }
    if text:
        r["heard"] = heard(path)
        r["wrong"] = wrong(text, r["heard"])
        r["wps"] = round(len(words(text)) / r["secs"], 2)
    return r


def table(rows):
    keys = [k for k in rows[0] if k != "heard"]
    print("  ".join(f"{k:>{max(7, len(str(rows[0][k])))}}" for k in keys))
    for r in rows:
        print("  ".join(f"{r[k]!s:>{max(7, len(str(rows[0][k])))}}" for k in keys), r.get("heard", ""))


def results(folder):
    out = {}
    for line in (Path(folder) / "results.jsonl").read_text().splitlines():
        r = json.loads(line)
        out[r["file"]] = r["text"]
    return out


def slots():
    """the longest each line may run, in seconds: up to just before the next one, or what the edit gives it"""
    v, fps = TIMELINE["voice"], TIMELINE["fps"]
    return [CAST["slots"][i] if CAST.get("slots") else (v[i + 1]["at"] - v[i]["at"]) / fps for i in range(len(v))]


def score(r, slot, pace, pause):
    """lower is better; every part is a reason an editor would give. A pause longer than `pause` gets cut to it"""
    over = max(0, r["gap"] - pause)
    r = {**r, "secs": r["secs"] - over, "wps": r["wps"] * r["secs"] / (r["secs"] - over)}
    s = 50 * r["wrong"] + 20 * (r["tail"] > -22) + 4 * r["clicks"] + 8 * max(0, r["secs"] - slot) / 0.1
    s += 6 * abs(r["wps"] - pace) + 1.5 * max(0, r["steady"] - 2.5) + max(0, 45 - r["snr"]) / 4
    s += 2 * max(0, 2.2 - r["melody"]) + 2 * max(0, r["melody"] - 4.5) + 20 * r["jumps"] + 2 * over
    return round(s, 2)


def shorten(y, sr, pause):
    """every silence inside the line cut down to `pause` seconds, from its middle, under a 20 ms crossfade"""
    n = int(sr * 0.01)
    db = 20 * np.log10(np.sqrt((y[: len(y) // n * n].reshape(-1, n) ** 2).mean(1)) + 1e-9)
    quiet, keep, f = db < db.max() - 32, int(pause / 0.01), int(0.02 * sr)
    i = len(quiet) - 1
    while i > 0:
        j = i
        while j > 0 and quiet[j]:
            j -= 1
        if i - j > keep and j > 0 and i < len(quiet) - 12:
            a, z = (j + keep // 2) * n, (i - keep // 2) * n
            join = y[a:a + f] * np.linspace(1, 0, f) + y[z - f:z] * np.linspace(0, 1, f)
            y = np.concatenate([y[:a], join, y[z:]])
        i = j - 1
    return y


def finish(path, out, pause):
    """trimmed to the words, rumble off, long pauses shortened, faded, at one loudness; float, 48 kHz mono"""
    x, sr = sf.read(path)
    r = look(path)
    a = max(0, int((r["start"] - 0.03) * sr))
    z = min(len(x), int((r["start"] + r["secs"] + 0.16) * sr))
    y = sosfiltfilt(butter(2, 70, "high", fs=sr, output="sos"), x)[a:z]
    y = shorten(y, sr, pause)
    f = int(0.012 * sr)
    y[:f] *= np.linspace(0, 1, f) ** 2
    t = int(0.12 * sr)
    y[-t:] *= np.linspace(1, 0, t) ** 2
    y *= 10 ** ((-20 - r["level"]) / 20)
    sf.write(out, y.astype(np.float32), sr, subtype="FLOAT")
    return len(y) / sr


def main():
    cmd, rest = sys.argv[1], sys.argv[2:]
    if cmd == "measure":
        text = results(rest[0])
        table([look(Path(rest[0]) / f, t) for f, t in sorted(text.items())])
    elif cmd == "jobs":
        who = CAST[rest[0]]
        # the designed clips come out quiet, and a quiet reference gives quiet, breathy takes
        x, sr = sf.read((HERE / "../../../../../tmp/mmo-trailer/mt4/voice/design" / who["ref"]).resolve())
        ref = str(Path(rest[1]).resolve().parent / f"ref-{rest[0]}.wav")
        sf.write(ref, np.clip(x * min(0.9 / np.abs(x).max(), 10 ** (-20 / 20) / np.sqrt((x ** 2).mean())), -1, 1), sr, subtype="PCM_24")
        jobs = [{"id": f"{rest[0]}{i}_{k}", "text": v["words"], "ref": ref, "instruct": how}
                for i, v in enumerate(TIMELINE["voice"]) for k, how in enumerate(who["how"])]
        Path(rest[1]).write_text(json.dumps(jobs, indent=1))
    elif cmd == "pick":
        who, folder, out = rest[0], Path(rest[1]), Path(rest[2])
        out.mkdir(parents=True, exist_ok=True)
        text, picked = results(folder), []
        for i, v in enumerate(TIMELINE["voice"]):
            rows = [look(folder / f, v["words"]) for f in sorted(text) if f.startswith(f"{who}{i}_")]
            for r in rows:
                near = abs(12 * np.log2(r["pitch"] / CAST[who]["pitch"]))
                r["score"] = round(score(r, slots()[i], CAST[who]["pace"], CAST["pauses"][i]) + 1.5 * max(0, near - 2), 2)
            rows.sort(key=lambda r: r["score"])
            print(f"\nline {i}: {v['words']}  (slot {slots()[i]:.1f} s)")
            table(rows[:5])
            best = rows[0]
            best["cut"] = round(finish(folder / best["file"], out / f"line-{i}.wav", CAST["pauses"][i]), 2)
            picked.append(best)
        (out / "picked.json").write_text(json.dumps(picked, indent=1))


if __name__ == "__main__":
    main()
