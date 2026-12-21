"""Puts the film's sound together from its parts; mix.json is the balance. cut.mjs runs it, then sets the one gain to
-14 LUFS and the ceiling.

  mix.py <work folder> <version> [voice folder]     writes <work>/mix-<version>.f32, and beside it -rest (all but the
                                                    voice), -music and -said, -lines.json

The music goes under cloud with the lens, stops dead where mix.json says, and gives way for a moment
to each blow. Under the voice it gives way most in the voice's own range and little outside it, so it stays large."""
import json
import sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import oaconvolve, resample_poly
from band import SR, db, eq, hall, hp, lp, peak, shelf
from score import B, F, FIGHTS, HERE, N, START, TIME, assemble, loud

M = json.loads((HERE / 'mix.json').read_text())
EDIT = json.loads((HERE / 'edit.json').read_text())


def sample(frame):
    return round(frame / TIME['fps'] * SR)


def ramp(spans, go, back):
    """0 to 1 and back over each (from, to) in samples, taking `go` and `back` seconds"""
    g = np.zeros(N)
    t = np.arange(N)
    for a, z in spans:
        g = np.maximum(g, np.clip((t - a) / (go * SR) + 1, 0, 1) * np.clip((z - t) / (back * SR) + 1, 0, 1))
    return g * g * (3 - 2 * g)


def veil(x, spans, hz, go=.05, back=.05, share=1.0):
    """heard through something: only what is under `hz` gets by"""
    g = ramp(spans, go, back)[:, None] * share
    return x * (1 - g) + lp(x, hz, 2) * 1.25 * g


def round_off(x, knee=-5.0, top=-.5):
    """the sharpest peaks of drums and blows, rounded at four times the rate, so that the limiter need not duck the band"""
    k, t = db(knee), db(top)
    y = resample_poly(x, 4, 1, axis=0)
    a = np.abs(y)
    y = np.where(a > k, np.sign(y) * (k + (t - k) * np.tanh((a - k) / (t - k))), y)
    return resample_poly(y, 1, 4, axis=0)[:len(x)]


def speak(folder):
    """the elder: close, dry, every line at one loudness, with the open air just behind"""
    out, lines = np.zeros((N, 2)), []
    for k, line in enumerate(TIME['voice']):
        x, sr = sf.read(Path(folder) / f'line-{k}.wav')
        assert sr == SR and x.ndim == 1, f'line-{k}.wav is not 48 kHz mono'
        x = eq(hp(x, 80), peak(240, .9, -2), peak(500, 1.1, -1.5), peak(3300, .8, 3), shelf(9000, 1))
        e = lp(x ** 2, 14, 1)  # gentle levelling, so an old voice's falling line-ends are still words
        over = 10 * np.log10(np.maximum(e, 1e-9)) + 24
        x = x * db(-np.clip(over, -8, 30) * .45)
        s = lp(np.abs(hp(x, 5800)), 40, 1) / np.maximum(lp(np.abs(x), 40, 1), 1e-4)
        x = x - hp(x, 5800) * np.clip((s - .45) * 1.6, 0, .6)  # hard s
        two = np.stack([x, x], 1)
        two = two * db(M['voice']['level'] + M['voice']['lift'][k] - loud(two))
        air = oaconvolve(np.pad(two, ((0, SR), (0, 0))), hall(rt=.8, size=2.4, bright=.8, seed=8), axes=0)[:len(x) + SR]
        i = sample(line['at'] + EDIT['voice']['nudge'][k])
        out[i:i + len(x)] += two
        out[i:i + len(air)] += hp(air, 250) * db(M['voice']['room'])
        lines.append([i, i + len(x)])
    return out, lines


def spoken(x, gap=.28):
    """where there are words, (from, to) in samples: in a longer pause than `gap` the band comes back"""
    k = int(.02 * SR)
    e = np.sqrt((x[:len(x) // k * k].reshape(-1, k, 2) ** 2).mean((1, 2)))
    on, out = np.flatnonzero(e > e.max() * .03), []
    for i in on:
        if out and i * k - out[-1][1] < gap * SR:
            out[-1][1] = (i + 1) * k
        else:
            out.append([i * k, (i + 1) * k])
    return out


def main(work, version, voice=None):
    work = Path(work)
    music = assemble(work / 'score', M['score'] if voice else {k: v + M['alone'].get(k, 0) for k, v in M['score'].items()})
    fall = START['fall']
    music = veil(music, [(sample(fall + a), sample(fall + z)) for a, z in F['fall']['cloud']], 900, .12, .12, .8)
    t = np.arange(N)
    for (a, f), (z, g), go in M['gate']:
        i0, i1 = sample(START[a] + f), sample(START[z] + g) - int(.004 * SR)
        music *= np.where(t < i0, 1, np.where(t < i1, np.clip(1 - (t - i0) / (go * SR), 0, 1) ** 2, 1))[:, None]
    blows = [START['blows'] + F['blows'][z]['contact'] for z in FIGHTS]
    borders = [START[s] + F[s]['line'] for s in START if s.startswith('world-')]
    step = M['punch']
    for kind, hits in (('border', borders), ('blow', blows)):
        top, rest, beats = step[kind]
        for k, q in enumerate(hits):
            i, e = sample(q), sample(q + 18 if kind == 'blow' else hits[k + 1] if k + 1 < len(hits) else q + 72)  # after a blow the next fight starts anew
            u = np.arange(e - i) / SR / B / beats
            music[i:e] *= db(rest + (top - rest) * np.exp(-u * u * 1.5))[:, None]
            music[e:e + int(.1 * SR)] *= db(np.linspace(rest, 0, int(.1 * SR)))[:, None] if kind == 'blow' or k + 1 == len(hits) else 1
    holds = [(b * 18, n, d) for b, n, d in M['holds']['at']] + [(q, *M['holds']['border']) for q in borders] + [(q, *M['holds']['blow']) for q in blows]
    for q, beats, d in holds:  # the breath before a hit: the band drops away and the hit lands in the gap
        a, z = sample(q) - round(beats * B * SR), sample(q) - int(.006 * SR)
        g = np.clip((t[a:z] - a) / (.07 * SR), 0, 1)
        music[a:z] *= (1 - (1 - db(d)) * g)[:, None]
    a_, z_, d_ = M['duck']  # under a body change the band steps aside, so the hit is an event and not a beat of the bar
    for q in borders:
        i = sample(q) + int(a_ * SR)
        u = np.arange(int((z_ + .12) * SR)) / SR
        g = np.interp(u, [0, .006, z_ - a_, z_ - a_ + .12], [0, 1, 1, 0])
        music[i:i + len(u)] *= (1 - (1 - db(d_)) * g)[:, None]
    group = lambda g: np.fromfile(work / 'world' / f'world-{g}.f32', np.float32).reshape(-1, 2).astype(float) * db(M['world'][g])
    world = sum(group(g) for g in M['world'] if g != 'quiet')
    lean = db(np.interp(t / SR / B, *zip(*M['lean'])))[:, None]
    music, world = music * lean, world * lean
    s0, f0, s1, f1, go = M['hush']
    a, z = sample(START[s0] + f0), sample(START[s1] + f1)
    hush = np.where(t < a, 1, np.where(t < z, np.exp(-(t - a) / (go * SR) * 2.5), 1))[:, None]
    music, world = music * hush, world * hush + group('quiet')
    said, lines = speak(voice) if voice else (np.zeros((N, 2)), [])
    if lines:
        g = ramp(spoken(said), .12, .3)[:, None]
        own, rest = db(-M['voice']['duck']), db(-M['voice']['duckRest'])
        for x in (music, world):
            low, up = lp(x, 260, 1), hp(x, 5200, 1)
            x[:] = (low + up) * (1 - g * (1 - rest)) + (x - low - up) * (1 - g * (1 - own))
    end = np.clip((N - t) / (.4 * SR), 0, 1)[:, None] ** .7
    start = np.clip((t + 1) / (.0015 * SR), 0, 1)[:, None]
    save = lambda name, x: (x * end * start).astype(np.float32).tofile(work / f'mix-{version}{name}.f32')
    save('', round_off(music + world) + said)
    save('-rest', music + world)
    save('-music', music)
    save('-said', said)
    (work / f'mix-{version}-lines.json').write_text(json.dumps([[a / SR, z / SR] for a, z in lines]))


if __name__ == '__main__':
    main(*sys.argv[1:])
