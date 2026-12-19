"""Measures the finished films, as no agent can hear them. Reads the mp4s cut.mjs wrote and its stems.

  ~/ml/speech/drama-3/.venv/bin/python check.py [out folder] [--mix] [--name animatic] [--words]

--mix measures work/mix-<version>.wav, before any encode. --words also has Whisper read the voice versions back.
It prints: length, size, LUFS and true peak; the loudness every 0.1 s and its holes; the balance by octave against
the eight zones' 30 s trailers; tones that stand out of their neighbours; the voice over everything else."""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, welch, resample_poly
import soundfile as sf

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
args = [a for a in sys.argv[1:] if not a.startswith('--')]
name = sys.argv[sys.argv.index('--name') + 1] if '--name' in sys.argv else 'animatic'
args = [a for a in args if a != name]
OUT = Path(args[0]) if args else ROOT / 'tmp/mmo-trailer/mt4'
WORK = OUT / 'work'
ROOMS = Path.home() / 'projects/game-demos'
SR = 48000
TIME = json.loads((HERE.parent / 'timeline.json').read_text())
EDIT = json.loads((HERE / 'edit.json').read_text())
BEAT = 60 / TIME['bpm']
HOLES = [(6.6, 7.85), (64.75, 66.0)]  # the two written ones: as the rain goes before the crack, and after the lap
OCT = [63, 125, 250, 500, 1000, 2000, 4000, 8000]


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)


def loud(path):
    t = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr.split('Summary:')[-1]
    return [float(re.search(p, t).group(1)) for p in (r'I:\s+(-?[\d.]+) LUFS', r'Peak:\s+(-?[\d.]+) dBFS', r'LRA:\s+(-?[\d.]+) LU')]


def spectrum(x):
    f, p = welch(x.mean(axis=1), SR, nperseg=16384)
    return f, p


def octaves(x):
    f, p = spectrum(x)
    v = np.array([p[(f >= c / 2**.5) & (f < c * 2**.5)].sum() for c in OCT])
    return 10 * np.log10(v / v.sum())


def tones(x):
    """twelfth-octave bands against the median of the octave round each; the worst few, as (Hz, dB)"""
    f, p = spectrum(x)
    c = 100 * 2 ** (np.arange(0, 12 * 6.6) / 12)
    v = np.array([10 * np.log10(p[(f >= a * 2**(-1 / 24)) & (f < a * 2**(1 / 24))].mean() + 1e-20)
                  if ((f >= a * 2**(-1 / 24)) & (f < a * 2**(1 / 24))).any() else np.nan for a in c])
    over = [(round(c[i]), round(v[i] - np.nanmedian(np.r_[v[max(0, i - 6):i], v[i + 1:i + 7]]), 1)) for i in range(len(c))]
    return sorted(((int(f), float(d)) for f, d in over), key=lambda t: -t[1])[:4]


def weight(x):
    """K-weighting, near enough: what the ear counts"""
    return sosfilt(butter(2, 100, 'high', fs=SR, output='sos'), x, axis=0)


def level(x):
    return 10 * np.log10((weight(x) ** 2).mean() + 1e-12)


def words(s):
    s = s.lower().replace('-', ' ')
    s = s.replace('8', 'eight')
    return re.sub(r"[^a-z' ]", ' ', s).split()


def wrong(said, want):
    """words wrong, missing or added"""
    d = np.zeros((len(said) + 1, len(want) + 1), int)
    d[:, 0], d[0, :] = range(len(said) + 1), range(len(want) + 1)
    for i, a in enumerate(said, 1):
        for j, b in enumerate(want, 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (a != b))
    return int(d[-1, -1])


refs = [next((ROOMS / r / 'docs/media/trailer').glob('*-trailer-30s.mp4')) for r in EDIT['rooms'].values()]
REF = [load(r) for r in refs]
want = np.mean([octaves(x) for x in REF], axis=0)
spread = np.ptp([octaves(x) for x in REF], axis=0)
print('eight trailers   ', ' '.join(f'{o}:{v:.1f}' for o, v in zip(OCT, want)))
print('  apart by up to ', ' '.join(f'{v:.1f}' for v in spread))
print('  their worst tone, whole', sorted(tones(x)[0][1] for x in REF), 'dB')
print('  and in any 3 s       ', sorted(max(tones(x[a * SR:(a + 3) * SR])[0][1] for a in range(0, 27, 3)) for x in REF), 'dB')

for v in ['voice-a', 'voice-b', 'text-only']:
    path = WORK / f'mix-{v}.wav' if '--mix' in sys.argv else OUT / f'{name}-{v}.mp4'
    if not path.exists():
        continue
    x = load(path)
    i, tp, lra = loud(path)
    print(f'\n== {v}: {len(x) / SR:.3f} s, {path.stat().st_size / 1e6:.1f} MB, {i} LUFS, true peak {tp} dBTP, range {lra} LU')
    if path.suffix == '.mp4':
        p = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,width,height,r_frame_rate,nb_read_packets,duration',
                                       '-of', 'json', str(path)], capture_output=True, text=True).stdout)['streams']
        print('  ', ', '.join(' '.join(str(s.get(k, '')) for k in ('codec_type', 'width', 'height', 'r_frame_rate', 'nb_read_packets', 'duration')) for s in p))
    n = SR // 10
    y = weight(x)
    curve = 10 * np.log10((y[:len(y) // n * n].reshape(-1, n, 2) ** 2).mean(axis=(1, 2)) + 1e-12)
    print('   each second:', ' '.join(f'{10 * np.log10((10 ** (curve[s * 10:s * 10 + 10] / 10)).mean()):.0f}' for s in range(90)))
    quiet = [k for k, c in enumerate(curve) if c < -38 and k < len(curve) - 5]
    runs = []
    for k in quiet:
        if runs and k <= runs[-1][1] + 1:
            runs[-1][1] = k
        else:
            runs.append([k, k])
    for a, b in runs:
        ok = any(a / 10 >= s - .05 and (b + 1) / 10 <= e + .05 for s, e in HOLES)
        print(f'   quiet {a / 10:.1f}-{(b + 1) / 10:.1f} s, lowest {curve[a:b + 1].min():.0f} dB', 'as written' if ok else '** NOT WRITTEN **')
    got = octaves(x)
    print('   balance off  ', ' '.join(f'{o}:{d:+.1f}{"*" if abs(d) > 3 else ""}' for o, d in zip(OCT, got - want)))
    print('   loudest tones over their neighbours', tones(x))
    worst = sorted(((t[1], t[0], s['name']) for s in TIME['shots'] for t in tones(x[int(s['start'] / 30 * SR):int(s['end'] / 30 * SR)])[:1]), reverse=True)[:5]
    print('   by shot', worst)
    lines = WORK / f'mix-{v}-lines.json'
    if v == 'text-only' or not lines.exists():
        continue
    said, rest = (np.fromfile(WORK / f'mix-{v}-{k}.f32', np.float32).reshape(-1, 2).astype(float) for k in ('said', 'rest'))
    band = butter(4, [300, 4000], 'band', fs=SR, output='sos')
    out = []
    for (a, b) in json.loads(lines.read_text()):
        s, r = said[int(a * SR):int(b * SR)], rest[int(a * SR):int(b * SR)]
        out.append((round(float(level(s) - level(r)), 1), round(float(10 * np.log10((sosfilt(band, s, axis=0) ** 2).mean() / (sosfilt(band, r, axis=0) ** 2).mean())), 1)))
    print('   voice over the rest, dB (all, 300-4000 Hz), by line:', out)
    if '--words' in sys.argv:
        for (a, b), line in zip(json.loads(lines.read_text()), TIME['voice']):
            with tempfile.TemporaryDirectory() as d:
                w = Path(d) / 'l.wav'
                sf.write(w, resample_poly(x[max(0, int((a - .4) * SR)):int((b + .5) * SR)].mean(axis=1), 1, 3), 16000)
                t = subprocess.run(['whisper-cli', '-m', str(Path.home() / '.cache/whisper/ggml-medium.en.bin'), '-nt', '-np', '-f', str(w)], capture_output=True, text=True).stdout.strip()
            text = line['words']
            print(f'   {a:5.1f} s  {wrong(words(t), words(text))} wrong  "{" ".join(t.split())}"')
