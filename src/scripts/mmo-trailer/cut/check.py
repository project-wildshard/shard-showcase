"""Measures the finished films, as no agent can hear them. Reads the mp4s cut.mjs wrote and its stems.

  ~/ml/speech/drama-3/.venv/bin/python check.py [out folder] [--mix] [--name animatic] [--words]

--mix measures work/mix-<version>.wav, before any encode. --words also has Whisper read the voice versions back.
It prints: length, size, LUFS and true peak; the loudness by shot, its loudest moment, and its holes; the balance by
octave against the eight zones' 30 s trailers; tones that stand out of their neighbours; the voice over everything
else; whether each sound that frames.json names starts on its frame; the music's silence at the dead stop; what one
speaker (mono) and a phone's speaker leave of it; and steps that are the same recording twice."""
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
FILM = {s['name']: (s['start'] / 30, s['end'] / 30) for s in TIME['shots']}
RUN = [s for s in FILM if s.startswith('world-')]
MARKS = json.loads((HERE / 'frames.json').read_text())
STOP = (FILM[RUN[-1]][0] + MARKS[RUN[-1]]['stop'] / 30, FILM[RUN[-1]][1])  # the dead stop
HOLES = [(6.6, 7.2), STOP, (FILM['blows'][1] - .5, FILM['eyes'][0] + .75)]  # the rain stops; the music stops; after the last blow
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


HOP = 240  # 5 ms


def flux(x, lo=0, hi=SR / 2):
    """how much louder each 5 ms is than the 20 ms before it, in any part of the spectrum: an onset is a peak"""
    m, w = x.mean(1) if x.ndim == 2 else x, np.hanning(960)
    m = np.pad(m, (480, 960))
    s = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(m, 960)[::HOP] * w, axis=1))
    s = np.log1p(s[:, int(lo / 50):int(hi / 50)] * 4)
    f = np.zeros(len(s))
    f[4:] = np.maximum(s[4:] - s[:-4], 0).sum(1)
    return f


def placed(x, events, frames=2.5):
    """how many frames each event's onset is from where it was written: the steepest rise near it"""
    f, out = flux(x), []
    for what, at in events:  # no further than half way to the next one, or it finds that
        near = min([abs(q - at) for _, q in events if abs(q - at) > .01] + [9]) * .5 * 30
        i, r = int(at * SR / HOP), int(max(1.0, min(frames, near)) / 30 * SR / HOP)
        a = f[max(0, i - r):i + r + 1]
        if len(a) and a.max() > 1.25 * np.median(f[max(0, i - 60):i + 60]):
            out.append((what, at, (np.argmax(a) + max(0, i - r) - i) * HOP / SR * 30))
        else:
            out.append((what, at, None))
    return out


def moment(x, n=int(.4 * SR)):
    """the loudest 0.4 s: (seconds, dB)"""
    e = np.convolve((weight(x) ** 2).mean(1), np.ones(n) / n, 'valid')[::480]
    return round(float(np.argmax(e) * 480 / SR), 2), round(float(10 * np.log10(e.max())), 1)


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
    print('   by shot      ', ' '.join(f"{s['name']} {level(x[int(s['start'] / 30 * SR):int(s['end'] / 30 * SR)]):.1f}" for s in TIME['shots']))
    tops = sorted(((moment(x[int(s['start'] / 30 * SR):int(s['end'] / 30 * SR)]), s) for s in TIME['shots']), key=lambda q: -q[0][1])[:4]
    print('   loudest 0.4 s', ', '.join(f"{s['name']} {s['start'] / 30 + at:.2f} s ({d})" for (at, d), s in tops))
    one = np.repeat(x.mean(1)[:, None], 2, 1)
    print('   mono loses   ', f'{level(x) - level(one):.1f} dB; by octave', ' '.join(f'{o}:{a:.1f}' for o, a in zip(OCT, 10 * np.log10([(sosfilt(butter(2, [o / 2**.5, o * 2**.5], "band", fs=SR, output="sos"), x, axis=0) ** 2).mean() / (sosfilt(butter(2, [o / 2**.5, o * 2**.5], "band", fs=SR, output="sos"), x.mean(1)) ** 2).mean() for o in OCT]))))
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

# ---------------------------------------------------------------- the frames, in the version with the fewest covers
v = WORK / 'mix-text-only'
if v.with_suffix('.wav').exists():
    x, music = load(v.with_suffix('.wav')), np.fromfile(f'{v}-music.f32', np.float32).reshape(-1, 2).astype(float)
    world = np.fromfile(f'{v}-rest.f32', np.float32).reshape(-1, 2) - music
    events = json.loads((WORK / 'world/events.json').read_text())
    phone = sosfilt(butter(4, [380, 9000], 'band', fs=SR, output='sos'), x.mean(1))
    print('\n== on the frame (frames early or late; the effects alone, then the whole mix, then through a phone)')
    for kind, y in (('effects', world), ('mix', x), ('phone', phone)):
        r = placed(y, events)
        d = np.array([q[2] for q in r if q[2] is not None])
        print(f'   {kind:8s} {len(d)} of {len(r)} heard; {(abs(d) <= 1.01).sum()} within 1 frame; middle {np.median(d):+.2f}, worst {d[np.argmax(abs(d))]:+.1f}')
        if kind != 'phone':
            for what, at, q in r:
                if q is None or abs(q) > 1.01:
                    print(f'      {at:6.2f} s {what}: {"covered" if q is None else f"{q:+.1f}"}')
        if kind != 'effects':
            print('      blows:', ' '.join('-' if q is None else f'{q:+.1f}' for what, _, q in r if what.startswith('blow ')), ' borders:', ' '.join('-' if q is None else f'{q:+.1f}' for what, _, q in r if what.startswith('border ')))
    s0, s1 = STOP[0] + .015, STOP[1] - .01
    a, z = int(s0 * SR), int(s1 * SR)
    print(f'   dead stop: music {20 * np.log10(abs(music[a:z]).max() + 1e-9):.0f} dBFS at most, {s0:.2f}-{s1:.2f} s; all of it {level(x[a:z]):.0f} dB against {level(x[a - 3 * SR:a]):.0f} before')
    for kind, y in (('mix', x), ('phone', phone)):  # is the beat there: rises on the half beats against rises between
        f = flux(y)
        for s, e, what in ((FILM[RUN[0]][0], STOP[0], 'run'), (FILM['blows'][0], FILM['blows'][1] - .6, 'blows')):
            at = lambda o: np.mean([f[int((b + o) * SR / HOP) - 4:int((b + o) * SR / HOP) + 5].max() for b in np.arange(s, e - .3, BEAT)])
            print(f'   beat, {kind}, {what}: {at(0) / np.mean([at(.11), at(.19), at(.41), at(.49)]):.2f} times as strong as between')
    steps = [at for what, at in events if what in ('footfall', 'hoof', 'footstep in the rain')]
    cut = [world[int(at * SR):int(at * SR) + 4800].mean(1) for at in steps]
    same = []
    for i in range(len(cut)):
        for j in range(i + 1, len(cut)):
            c = np.fft.irfft(np.fft.rfft(cut[i], 16384) * np.conj(np.fft.rfft(cut[j], 16384)))
            same.append((round(float(c.max() / np.linalg.norm(cut[i]) / np.linalg.norm(cut[j])), 2), round(steps[i], 2), round(steps[j], 2)))
    print('   steps most alike (1 is the same recording):', sorted(same, reverse=True)[:5])

    # ---------------------------------------------------------------- what the film asks of its big moments
    def at_(a, b, y=x):
        return level(y[int(a * SR):int(b * SR)])
    F = MARKS
    ear = lambda y: np.repeat(sosfilt(butter(4, [380, 9000], 'band', fs=SR, output='sos'), y.mean(1))[:, None], 2, 1)
    small = ear(x)
    print('\n== the big moments, dB')
    cross = [(w[7:], s) for w, s in events if w.startswith('border ')]
    for z, s in cross:
        print(f'   crossing {z:7s} {s:5.2f} s: the gap before {at_(s - .18, s - .02):.0f}, the hit {at_(s, s + .25):.0f}, the bar after {at_(s + .6, s + 2.0):.0f}; on a phone {at_(s - .18, s - .02, small):.0f} / {at_(s, s + .25, small):.0f} / {at_(s + .6, s + 2.0, small):.0f}')
    b0, cuts = FILM['blows'][0], sorted(F['blows'][k]['contact'] / 30 for k in ('pine', 'brass', 'sky', 'drift', 'moss'))
    low = [min(at_(b0 + a + .1 * i, b0 + a + .1 * i + .2) for i in range(3, int((z - a) * 10) - 1)) for a, z in zip(cuts, cuts[1:])]
    print('   blows: hits ', ' '.join(f'{at_(b0 + c, b0 + c + .25):.0f}' for c in cuts), '  the lowest between', ' '.join(f'{v:.0f}' for v in low))
    e0 = FILM['eyes'][0]
    print('   after the last blow, each 0.2 s:', ' '.join(f'{at_(b0 + cuts[-1] + .2 * i, b0 + cuts[-1] + .2 * i + .2):.0f}' for i in range(6)), '  each eye', ' '.join(f'{at_(e0 + v / 30, e0 + v / 30 + .2):.0f}' for v in sorted(set(F['eyes']['opens'].values()))))
    print(f"   Earth on a phone {at_(*FILM['earth'], small):.0f}, against the village {at_(FILM['walk-in'][0], FILM['elder'][1], small):.0f} and the run {at_(FILM[RUN[0]][0], STOP[0], small):.0f}; the whole film {level(small):.0f}")
    h = [at_(i / 10, i / 10 + .1) for i in range(0, 899)]
    flat = sorted((round(float(np.std(h[k * 10:k * 10 + 50])), 1), k) for k in range(0, 85))[:4]
    print('   the flattest five seconds (how far the level moves, from which second):', flat)
