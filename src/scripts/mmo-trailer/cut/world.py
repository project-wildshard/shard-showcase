"""Everything that is heard and is not music: places, bodies, light, beasts and blows, each put on its frame from
frames.json. Made of the games' own effects (work/kit, from sound.mjs) and of noise and modes made here.

  world.py <kit folder> <out folder>     writes one stereo .f32 for each group, and events.json for check.py

A level is how loud the loudest 50 ms of a sound is, in the film's own dB (the full band plays at about -13).
Film times come from at(shot, frame); nothing here is placed by hand in seconds."""
import json
import sys
from pathlib import Path
import numpy as np
from scipy.signal import lfilter, oaconvolve
from band import SR, bar, boom, bp, click, db, drums, eq, hall, hp, hz, lp, metal, pan, peak, play, ring, rng, shelf, skin, soft, sweep_lp, wander
from score import F, FIGHTS, MARKS, N, START, TIME, after, loud

FPS = TIME['fps']
NAMES = ['pine', 'crate', 'dunes', 'brass', 'sky', 'drift', 'nalati', 'moss']
MARK = dict(zip(NAMES, MARKS))
ROOMS = {'near': None, 'street': dict(rt=1.1, size=1.6, bright=1.2, seed=2), 'field': dict(rt=.7, size=3, bright=.8, seed=3), 'wood': dict(rt=1.3, size=2, bright=.7, seed=4),
         'sky': dict(rt=3.2, size=2.5, bright=.8, seed=5), 'arena': dict(rt=2.2, size=1.4, bright=1.1, seed=6), 'cave': dict(rt=3.4, size=1.2, bright=.9, seed=7)}


def at(shot, frame):
    """the sample of a frame of a shot"""
    return round((START[shot] + frame) / FPS * SR)


def secs(frames):
    return frames / FPS


def env(n, *pts):
    """straight lines through (seconds, level)"""
    return np.interp(np.arange(n) / SR, *zip(*pts))


def noise(n, *key):
    return rng('noise', *key).normal(0, 1, (n, 2))


def crest(x):
    """loudness of the loudest 50 ms, weighted as the ear does"""
    y = hp(eq(x, shelf(1500, 4)), 60)
    k = int(.05 * SR)
    y = y[:max(1, len(y) // k) * k]
    return 10 * np.log10((y.reshape(-1, min(k, len(y)), 2) ** 2).mean((1, 2)).max() * 2 + 1e-12)


def glide(x, rate):
    """plays x at a speed that changes: `rate` is one number for each sample that comes out"""
    i = np.clip(np.cumsum(rate), 0, len(x) - 2)
    k = i.astype(int)
    f = (i - k)[:, None]
    return x[k] * (1 - f) + x[k + 1] * f


class World:
    def __init__(self, kit):
        self.kit, self.bus, self.send, self.events = Path(kit), {}, {}, []

    def put(self, group, i, x, lv=None, room='near', wet=.35, note=None):
        """`note` names it for check.py, which then looks for it at that sample"""
        if x.ndim == 1:
            x = np.stack([x, x], 1)
        if lv is not None:
            x = x * db(lv - crest(x))
        if note:
            self.events.append([note, i / SR])
        if i < 0:
            x, i = x[-i:], 0
        k = min(len(x), N - i)
        if k <= 0:
            return
        self.bus.setdefault(group, np.zeros((N, 2)))[i:i + k] += x[:k]
        if ROOMS[room]:
            self.send.setdefault((group, room), np.zeros((N, 2)))[i:i + k] += x[:k] * wet

    def game(self, name, take=0, rate=1.0, seat=0.0, low=None, high=None, cut=None, whole=False):
        """a game's own effect, from its first sound. `rate` slows it, `cut` ends it after so many seconds"""
        x = np.fromfile(self.kit / f'{name}-{take}.f32', np.float32).reshape(-1, 2).astype(float)
        e = np.abs(x).max(1)
        if not whole:
            x = x[max(0, int(np.argmax(e > e.max() * .16)) - 60):]
            e = np.abs(x).max(1)
        x = x[:len(x) - int(np.argmax(e[::-1] > e.max() * .003))]
        if rate != 1:
            x = glide(x, np.full(int(len(x) / rate) - 2, rate))
        if cut:
            k = min(len(x), int(cut * SR))
            x = x[:k] * np.clip((k - np.arange(k)) / (.35 * k), 0, 1)[:, None]
        x = hp(x, high) if high else x
        x = lp(x, low) if low else x
        m = pan(x.mean(1), seat)
        return soft(x * .35 + m * .65, .3)

    def top(self, x):
        """how far into a sound its loudest point is"""
        k = 480
        e = (x[:len(x) // k * k].reshape(-1, k, 2) ** 2).mean((1, 2))
        return int(np.argmax(e)) * k

    def done(self):
        for (group, room), x in self.send.items():
            self.bus[group] += oaconvolve(hp(x, 120), hall(**ROOMS[room]), axes=0)[:N] * .5
        return self.bus


# ---------------------------------------------------------------- things that are made here
def whoosh(n, key, top=.6, low=250, high=5000, way=1, sharp=2.4):
    """air moved by something: it opens to `top` (a share of its length), passes the ear and is gone"""
    t = np.linspace(0, 1, n)
    e = np.where(t < top, (t / top) ** sharp, ((1 - t) / (1 - top)) ** 1.7)
    x = noise(n, 'whoosh', key)
    x = sweep_lp(x, [(0, low), (top * n / SR, high), (n / SR, low * 1.6)])
    x = hp(x, low * .55)
    p = way * np.tanh((t - top) * 5)
    g = np.stack([np.sqrt((1 - p * .85) / 2), np.sqrt((1 + p * .85) / 2)], 1)
    return x * e[:, None] * g * (1 + .25 * wander(n, 24, rng(key, 2)))[:, None]


def breath(n, key, kind='in', size=1.0, voice=0.0):
    """air through a mouth: the same noise through the shape of a throat, narrower going in"""
    r = rng('breath', key)
    t = np.linspace(0, 1, n)
    e = np.sin(np.pi * t ** (.75 if kind == 'in' else .5)) ** 1.3 * (1 + .15 * wander(n, 16, r))
    x = r.normal(0, 1, n)
    f = [(620, 1), (1500, .8), (2700, .5), (4300, .35)] if kind == 'in' else [(480, 1), (1150, .7), (2450, .25), (3600, .12)]
    y = sum(bp(x, q / size * .82, q / size * 1.2, 1) * g for q, g in f) + hp(x, 5200) * (.10 if kind == 'in' else .03)
    if voice:
        p = np.cumsum(hz(57 + 4 * np.sin(np.pi * t)) / SR * (1 + .01 * wander(n, 30, r)))
        y += voice * sum(np.sin(2 * np.pi * p * k) / k ** 1.6 for k in range(1, 9))
    return pan(y * e, 0)


def step(key, kind='dirt', heavy=1.0, seat=0.0):
    r = rng('step', key, kind)
    n = int(.22 * SR)
    t = np.arange(n) / SR
    thud = np.sin(2 * np.pi * r.uniform(72, 92) * heavy ** -.4 * (t + .012 * (1 - np.exp(-t / .012)))) * np.exp(-t / .035) * heavy
    if kind == 'wet':  # a hard heel, then the water it pushes out
        x = thud * .5 + click(n, r, 1400, 5200, .006, 1.6) + np.concatenate([np.zeros(int(.018 * SR)), click(n, r, 900, 7500, .05, .75)])[:n] * (1 + .8 * wander(n, 90, r))
    elif kind == 'grass':
        x = thud * .35 + bp(r.normal(0, 1, n), 1500, 9000, 1) * np.exp(-t / .045) * np.clip(t / .008, 0, 1) * (.7 + .6 * wander(n, 160, r))
    elif kind == 'road':  # asphalt: short and dry, a slap with nothing under it and a little grit
        x = thud * .45 + click(n, r, 900, 5200, .007, 1.5) + click(n, r, 260, 900, .014, .8) + bp(r.normal(0, 1, n), 3000, 9000, 1) * np.exp(-((t - .02) / .014) ** 2) * .22
    elif kind == 'light':  # the spirit hardly weighs anything
        x = thud * .25 + bp(r.normal(0, 1, n), 700, 3500, 1) * np.exp(-t / .03) * np.clip(t / .004, 0, 1) * .5
    else:
        x = thud + click(n, r, 300, 2600, .018, .9) + bp(r.normal(0, 1, n), 1500, 6000, 1) * np.exp(-((t - .035) / .02) ** 2) * .35
    return pan(soft(x, .3), seat + r.normal(0, .05))


def clop(key, seat=0.0):
    """a shoe of iron on asphalt: hollow, hard, and it rings for a moment"""
    r = rng('clop', key)
    n = int(.2 * SR)
    f = r.uniform(.94, 1.07)
    x = ring(np.array([410, 735, 1180, 2350, 3900, 5600]) * f, np.array([1, .9, .7, .35, .3, .15]), np.array([.016, .014, .012, .02, .026, .02]), .2, r, 1)[:n]
    return pan(soft(x + click(n, r, 1500, 8000, .004, 1.2), .3), seat)


def grains(n, key, rate, f0, f1, tau, seat=.8):
    """many tiny sounds: drops, blades of grass, grit. `rate` a second, or a line of rates"""
    r = rng('grains', key)
    out = np.zeros((n + int(tau * 6 * SR) + 1, 2))
    k = int(np.max(rate) * n / SR)
    p = r.uniform(0, n, k).astype(int)
    if np.ndim(rate):
        p = p[r.uniform(0, np.max(rate), k) < rate[p]]
    m = int(tau * 6 * SR)
    t = np.arange(m) / SR
    for i in p:
        f = np.exp(r.uniform(np.log(f0), np.log(f1)))
        g = r.gamma(1.4, .5)
        s = r.uniform(-seat, seat)
        y = g * np.exp(-t / (tau * r.uniform(.5, 1.5))) * np.sin(2 * np.pi * f * t * (1 + r.uniform(0, .04)) + r.uniform(0, 6))
        out[i:i + m, 0] += y * np.sqrt((1 - s) / 2)
        out[i:i + m, 1] += y * np.sqrt((1 + s) / 2)
    return out[:n]


def wind(n, key, low=200, high=1200, gust=.8, depth=.5):
    """two bands that rise and fall apart from each other, so it never sits still like hiss does"""
    r = rng('wind', key)
    a, b, c = (np.clip(1 - depth + depth * wander(n, gust * q, r), .05, 2)[:, None] for q in (1, 1.7, 2.9))
    x = bp(noise(n, key, 1), low * .5, low * 1.6, 1) * a + bp(noise(n, key, 2), low * 1.4, high, 1) * b * .7 + bp(noise(n, key, 3), high, high * 3.5, 1) * c * c * .22
    side = .25 * wander(n, .5, r)
    return x * np.stack([1 - side, 1 + side], 1)


def curtain(i0, i1, i2, m, key):
    """a border: its light hums as it comes, sings at the touch, holds the body, and shuts behind it. One sound, a step
    higher each time. Samples of touch, half and through. Returns it and where it starts"""
    lead = int(1.0 * SR)
    n = lead + (i2 - i0) + int(1.5 * SR)
    t = np.arange(n)
    a, h, z = lead, lead + i1 - i0, lead + i2 - i0
    r = rng('curtain', key)
    x = np.zeros((n, 2))
    f = hz(m + 12)
    come = np.clip(t / a, 0, 1) ** 3
    for q, g in [(.5, .6), (1, 1), (1.5, .5), (2, .55), (3, .3), (4.02, .22), (6.03, .12)]:
        for c in (0, 1):
            w = np.sin(2 * np.pi * f * q * (1 + (c - .5) * .004) * t / SR + 1.5 * wander(n, 3, r) + c)
            e = come * .45 * (t < a) + (t >= a) * np.exp(-np.clip(t - a, 0, None) / SR / .5) * .8 + (t >= z) * np.exp(-np.clip(t - z, 0, None) / SR / (.55 / q ** .5)) * 1.0
            x[:, c] += w * g * e * .3
    spray = grains(n, (key, 's'), np.interp(t, [0, a, h, z, z + .5 * SR, n], [10, 90, 260, 320, 60, 0]), 2500, 11000, .012) * np.interp(t, [0, a, z, n], [.1, .5, .8, .2])[:, None]
    tear = hp(noise(n, key, 't'), 900) * (np.exp(-np.abs(t - a) / SR / .03) * .25 + np.exp(-np.abs(t - z) / SR / .05) * np.where(t < z, .4, 1) * .25)[:, None]
    x += spray * .5 + tear
    x = np.concatenate([x, np.zeros((1, 2))])
    return x, i0 - lead


def drop(n, f0=95, f1=26):
    t = np.arange(n) / SR
    p = np.cumsum(f1 + (f0 - f1) * np.exp(-t * 3.2)) / SR
    x = np.sin(2 * np.pi * p) * np.exp(-t / .7) * np.clip(t / .004, 0, 1)
    return pan(np.tanh(x * 1.8), 0)


def splinter(n, key, lv=1.0):
    """glass or ice giving way: one snap, then smaller and smaller ones running away from it"""
    r = rng('splinter', key)
    x = np.zeros(n)
    for k in range(26):
        a = int(abs(r.normal(0, .07)) * SR) if k else 0
        s = ring(r.uniform(1800, 9500, 5), r.uniform(.2, 1, 5), r.uniform(.004, .05, 5), .2, r, 1) + click(int(.2 * SR), r, 2000, 12000, .002, 1.5)
        b = x[a:a + len(s)]
        b += s[:len(b)] * (1 if k == 0 else .45 * r.uniform(.3, 1))
    t = np.arange(n) / SR  # ice sings downwards as the crack runs
    x += .5 * np.sin(2 * np.pi * np.cumsum(500 + 3800 * np.exp(-t / .018)) / SR) * np.exp(-t / .05)
    return pan(soft(x * lv, .2), r.uniform(-.5, .5))


def stone(n, key, seat=0.0):
    """something very heavy dragged over something else"""
    r = rng('stone', key)
    jerk = np.clip(wander(n, 26, r), 0, 1.5) * np.clip(.5 + wander(n, 6, r), 0, 1)
    x = bp(r.normal(0, 1, n), 90, 700, 1) * jerk + bp(r.normal(0, 1, n), 700, 3200, 1) * jerk ** 2 * .35
    return pan(x * np.sin(np.pi * np.linspace(0, 1, n)) ** .5, seat)


def lark(n, key):
    """a small bird a long way up"""
    r = rng('lark', key)
    out = np.zeros(n)
    i = int(r.uniform(0, .2) * SR)
    while i < n - 12000:
        k = int(r.uniform(.03, .09) * SR)
        t = np.arange(k) / k
        f = r.uniform(2900, 4600)
        p = np.cumsum(f * (1 + r.uniform(-.16, .2) * t + .03 * np.sin(2 * np.pi * t * r.integers(1, 4)))) / SR
        for _ in range(r.integers(1, 5)):
            if i + k < n:
                out[i:i + k] += np.sin(2 * np.pi * p) * np.sin(np.pi * t) ** .8 * r.uniform(.4, 1)
            i += int(k * 1.25)
        i += int(r.uniform(.02, .24) * SR)
    return out


def hen(key):
    r = rng('hen', key)
    n = int(r.uniform(.09, .2) * SR)
    t = np.linspace(0, 1, n)
    p = np.cumsum(r.uniform(420, 560) * (1 + .35 * np.sin(np.pi * t ** .6))) / SR
    x = sum(np.sin(2 * np.pi * p * k) * np.exp(-((k * 480 - 1300) / 900) ** 2) for k in range(1, 9))
    return pan(soft(x * np.sin(np.pi * t ** .5) * (1 + .3 * wander(n, 70, r)), 2), 0)


def horn_(secs_, fs, r):
    n = int(secs_ * SR)
    t = np.arange(n) / SR
    x = sum(np.tanh(1.6 * np.sin(2 * np.pi * f * t + .3 * np.sin(2 * np.pi * f * 2 * t))) for f in fs)
    return bp(x, 320, 2400, 1) * np.clip(t / .02, 0, 1) * np.clip((secs_ - t) / .06, 0, 1)


STEP = dict(pine=0, brass=.6, drift=1.2, moss=2.2)  # each change's hit a little bigger than the one before


def crossing(w, i, m, key, colour):
    """the film's own sound: a body changes. At its heart the same every time, wherever it is heard: a breath drawn in, then
    a drop, a crack of light and one bell with its fifth and octave, a step higher at each border. `colour` is what
    the world that opens puts on top: (a game's effect, take, rate, dB), and they land with it"""
    k = int(.42 * SR)
    inhale = whoosh(k, ('inhale', key), .985, 300, 9000, 0, 2.6) + breath(k, ('inhale', key), 'in', .9)[:k] * .35
    w.put('moves', i - int(k * .985), inhale, -15)
    n = int(1.5 * SR)
    u = np.arange(n) / SR
    deep = pan(np.tanh(np.sin(2 * np.pi * np.cumsum(44 + 110 * np.exp(-u * 16)) / SR) * np.exp(-u / .33) * 2.2), 0)
    w.put('hits', i, deep, -12.5, note=f'border {key}')
    k = int(.35 * SR)  # the hit itself: a skin struck hard and a crack, short, so that it is a hit and not a swell
    w.put('hits', i, skin(78, 1, ('change', key), .35, .3, 1, .9, 0, .09)[:k] + pan(click(k, rng('change', key), 1200, 9000, .005, 1), 0) * .7, -8 + STEP.get(key, 0), 'arena', .3)
    w.put('hits', i, boom(.9, ('change', key), 47, .5)[:int(.3 * SR)] * np.linspace(1, 0, int(.3 * SR))[:, None] ** 2, -11 + STEP.get(key, 0))  # and a short blow of air under it
    w.put('hits', i, splinter(int(.5 * SR), 'crossing') * .85 + pan(click(int(.5 * SR), rng('crossing'), 900, 12000, .012, 1.5), 0), -12, 'sky', .45)
    for q, lv, s in ((12, -14, 0), (19, -17, -.5), (24, -16, .5), (36, -20, 0)):
        w.put('light', i, bar('bell' if q < 30 else 'glass', m + q, 1, ('crossing', q), s), lv, 'sky', .6)
    w.put('light', i, grains(n, 'crossing', np.interp(u, [0, .12, 1.5], [420, 200, 0]), 2500, 11000, .014) * np.exp(-u / .22)[:, None], -20, 'sky', .5)
    for name, take, rate, lv in colour:
        w.put('hits', i, w.game(name, take, rate, cut=1.6), lv - 1.5, 'sky', .35)


# ---------------------------------------------------------------- the film
def earth(w):
    a, z = at('earth', 0), at('puddle', F['puddle']['ripplesStop'] + 1)
    n = int((z - a) * 1.1) + SR
    t = np.arange(n)
    r = rng('earth')
    rain = bp(noise(n, 'rain', 1), 900, 9000, 1) * .5 * (1 + .12 * wander(n, 3, r))[:, None] + bp(noise(n, 'rain', 2), 250, 900, 1) * .35
    drops = grains(n, 'drops', 420, 1400, 7000, .004) * 1.1 + grains(n, 'plinks', 22, 700, 2300, .02) * .9
    street = lp(noise(n, 'road'), 170, 2) * 3 * (.8 + .3 * wander(n, 1.2, r))[:, None]
    for k, (at_, way) in enumerate([(.1, 1), (1.5, -1), (2.6, 1)]):  # tyres on a wet road
        c = whoosh(int(1.9 * SR), ('car', k), .5, 350, 3800, way, 1.5)
        i = int(at_ * SR)
        street[i:i + len(c)] += c[:n - i] * .8
    for at_, fs, g, s in [(.95, (349, 440), .07, -.6), (1.23, (349, 440), .05, -.6), (2.35, (294, 370), .05, .7)]:
        h = horn_(.2 if at_ < 2 else .5, fs, r)
        street[int(at_ * SR):int(at_ * SR) + len(h)] += pan(lp(h, 1500), s) * g
    all_ = rain + drops + street
    wide = oaconvolve(all_, hall(**ROOMS['street']), axes=0)[:n]
    s0, s1 = (at('puddle', f) - a for f in F['puddle']['rainSlows'])
    speed = np.interp(np.arange(z - a), [0, s0, s1, z - a], [1, 1, .22, .05])  # the world runs down like a tape
    x = glide(all_ + wide * .12, speed) * np.interp(np.arange(z - a), [0, .02 * SR, s0, s1, z - a], [0, 1, 1, .5, 0])[:, None]
    w.put('place', a, x, -19)
    for k, f in enumerate(F['earth']['steps']):
        i = at('earth', f)
        w.put('body', i, step(('e', k), 'wet', 1.1, .12 * (-1) ** k), -16.5, 'street', .25, 'footstep in the rain')
        m = int(.34 * SR)  # the coat, with each step
        w.put('body', i - int(.16 * SR), bp(noise(m, 'coat', k), 900, 5200, 1) * (np.sin(np.pi * np.linspace(0, 1, m)) ** 2 * (1 + .6 * wander(m, 34, rng('coat', k))))[:, None], -25 - k % 2)
    for k, (f, d, kind) in enumerate([(1, .5, 'in'), (19, .7, 'out'), (46, .5, 'in'), (63, .75, 'out')]):  # someone is in there
        w.put('body', at('earth', f), breath(int(d * SR), ('walker', k), kind, 1), -23.5 if kind == 'in' else -25)
    for k in range(12):  # the signal at the crossing: go, go, go
        i = at('earth', 2 + k * 7.2)
        if i < at('puddle', F['puddle']['rainSlows'][0]):
            w.put('body', i, pan(ring([1180, 2360, 3540], [.6, .3, .12], [.02, .012, .008], .1, rng('signal'), 0), .5), -24.5, 'street', .4)
    for k in range(9):
        w.put('body', at('earth', 3 + k * 7.7), step(('o', k), 'wet', .7, .8 * np.sin(k * 2.2)), -29, 'street', .5)


def puddle(w):
    p = F['puddle']
    w.put('body', at('puddle', p['ripplesStop'] - 4), breath(int(.34 * SR), 'first', 'in'), -33, 'near')
    for k, f in enumerate(p['cracks']):
        w.put('hits', at('puddle', f), splinter(int(.5 * SR), ('c', k), 1) + np.pad(skin(150, .5, ('c', k), .4, .3, 1, .2), ((0, int(.5 * SR) - int(.4 * SR)), (0, 0))), -22 + k * 1.5, 'street', .5, 'crack')
        w.put('light', at('puddle', f), bar('glass', [86, 93, 88, 95][k], .7, k), -30 + k, 'sky', .5)
    a, z = (at('puddle', f) for f in p['frame'])
    up = whoosh(z - a + int(.25 * SR), 'frame', (z - a) / (z - a + .25 * SR), 700, 9000, 0)
    w.put('light', a, up, -27, 'sky', .4)
    for k, m in enumerate([74, 81, 86, 90, 93]):
        w.put('light', a + int(k * (z - a) / 5), bar('celesta', m, .6, k), -29 + k, 'sky', .6)
    d = at('puddle', p['drop'])
    suck = whoosh(d - z + int(.02 * SR), 'suck', .97, 200, 7000, 0, 3)
    w.put('moves', z, suck, -20)
    w.put('hits', d, drop(int(1.5 * SR)), -13, note='the floor goes')
    w.put('hits', d, w.game('dunes-glass_shatter', 0, 1.1), -17, 'sky', .5)
    w.put('hits', d, w.game('brass-glass_break', 0), -18, 'sky', .4)
    w.put('body', d + int(.07 * SR), breath(int(.3 * SR), 'gasp', 'in', 1, .10), -20, 'near')
    n = at('fall', 0) - d + int(.4 * SR)
    w.put('moves', d, wind(n, 'air', 320, 2400, 2) * env(n, (0, 0), (.12, .5), (n / SR - .4, 1), (n / SR, 0))[:, None], -19)


def fall(w):
    f = F['fall']
    a, z = at('fall', 0), at('waking', 0)
    n = z - a + int(.12 * SR)
    r = rng('fallwind')
    flap = np.clip(.75 + .5 * np.sin(2 * np.pi * np.cumsum(9 + 3 * wander(n, 2, r)) / SR) * np.clip(wander(n, 2, r), 0, 1), 0, 2)
    x = wind(n, 'fall', 260, 2600, 2.2, .45) + bp(noise(n, 'flap'), 120, 800, 1) * flap[:, None] * .5
    cut = [(0, 7000)]
    for c0, c1 in f['cloud']:  # inside a cloud the world is wool
        cut += [(secs(c0 - 2), 7000), (secs(c0 + 2), 800), (secs(c1 - 2), 700), (secs(c1 + 2), 7000)]
    cut += [(secs(f['white'][0]), 7000), (secs(f['white'][1]), 900)]
    w.put('place', a, sweep_lp(x, cut) * env(n, (0, .7), (.2, 1), (secs(f['white'][0]), .9), (secs(f['white'][1]), .35), (n / SR, 0))[:, None], -20)
    # pieces of the street fall on past: (seconds, seconds before it is level with you, low, high, seat, dB); the near ones are short and bright
    PIECE = dict(large=(.9, .16, 80, 1500, .8, -16), far=(.6, .22, 130, 1200, -.6, -23), two=(.3, .1, 300, 9000, -.3, -8), close=(.3, .11, 300, 8000, .6, -10), last=(.6, .2, 120, 1000, -.5, -25))
    for k, (q, size) in enumerate(f['road']):
        m, lead, low, high, seat, lv = PIECE[size]
        x = whoosh(int(m * SR), ('road', k), lead / m, low, high, 1 if seat < 0 else -1, 2.2)
        w.put('moves', at('fall', q) - int(lead * SR), pan(x.mean(1), seat), lv, 'sky', .3)
        if size in ('large', 'two', 'close'):  # you feel the weight of it, and the near ones shed grit
            w.put('hits', at('fall', q), skin(48, .8, ('road', k), .3, .3, 1, .05, seat * .4), -18)
        if size in ('two', 'close'):
            w.put('hits', at('fall', q), pan(click(int(.25 * SR), rng('grit', k), 1200, 8000, .03, 1.4), seat), lv - 7, 'sky', .3, 'stone goes by')
        if size == 'two':  # the second of the pair, on the other side
            w.put('moves', at('fall', q) - int((lead - .02) * SR), pan(whoosh(int(m * SR), ('pair', k), lead / m, low * 1.3, high * 1.2, -1, 2.2).mean(1), -seat * 3), lv - 2, 'sky', .3)
    for k, q in enumerate(f['panes']):  # glass that breaks round you, and its pieces going by
        i, s = at('fall', q), .3 * (-1) ** k
        m = int(.4 * SR)
        w.put('moves', i - int(.9 * m), whoosh(m, ('pane', k), .9, 400, 6000, 0, 3), -21, 'sky', .3)
        w.put('hits', i, splinter(int(.5 * SR), ('pane', k)) + pan(click(int(.5 * SR), rng('pane', k), 1500, 11000, .01, 1), s), -14.5 + k * .5, 'sky', .4, 'glass breaks')
        w.put('hits', i, w.game(*[('dunes-glass_shatter', 1), ('brass-glass_break', 1), ('dunes-glass_shatter', 0)][k], [1.15, 1, .9][k], s), -16 + k * .5, 'sky', .4)
        w.put('hits', i, skin(95 - 10 * k, 1, ('pane', k), .5, .4, 1, .2), -19)
        w.put('light', i, bar('glass', [81, 85, 88][k], .7, ('p', k), s), -22, 'sky', .6)
        n = int(secs(f['shards'] + 3) * SR)
        u = np.linspace(0, 1, n)
        shards = grains(n, ('shards', k), 150 * (1 - u) + 10, 2200, 10000, .02) * (1 - u)[:, None] * .6 + whoosh(n, ('shards', k), .35, 900, 9000, (-1) ** (k + 1), 1.4)
        w.put('moves', i + int(.02 * SR), shards, -20, 'sky', .3)
    h0, h1 = f['hands']
    n = int(secs(h1 - h0) * SR)
    w.put('light', at('fall', h0), grains(n, 'hands', np.linspace(20, 160, n), 2400, 9000, .03) * np.linspace(.3, 1, n)[:, None], -28, 'sky', .6)


def waking(w):
    f = F['waking']
    a, z = at('waking', 0), at('gods', 0)
    n = z - a + int(.3 * SR)
    t = np.arange(n)
    sway = np.clip(.45 + .6 * wander(n, .7, rng('sway')), .08, 1.4)
    grass = wind(n, 'meadow', 240, 1300, .6, .6) * .8 + grains(n, 'blades', 700 * sway, 2600, 9500, .0022) * .9 + bp(noise(n, 'rustle'), 2200, 8000, 1) * (sway ** 2)[:, None] * .22
    v0, v1 = at('walk-in', 0) - a, at('elder', 0) - a
    w.put('place', a, grass * np.interp(t, [0, .25 * SR, v0, v1, n - .25 * SR, n], [.4, 1, .75, .7, .6, 0])[:, None], -29.5)
    crick = np.sin(2 * np.pi * 4350 * t / SR) * np.clip(np.sin(2 * np.pi * 31 * t / SR), 0, 1) * (np.sin(2 * np.pi * 1.45 * t / SR) > .25)
    w.put('place', a, pan(lp(crick, 6000), .6) * np.interp(t, [0, SR, n], [0, 1, .5])[:, None], -46)
    w.put('place', a + int(1.1 * SR), pan(lark(int(9 * SR), 1), -.55), -38, 'field', .8)
    for k in range(30):  # sparks come in from the grass, faster, to the burst
        u = (k / 30) ** .6
        w.put('light', at('waking', f['firstLight'] + (f['burst'] - f['firstLight']) * u), bar('glass', [86, 88, 90, 93, 95, 98][k * 5 % 6], .4 + .4 * u, k, .8 * np.sin(k * 1.9), 1.2), -42 + 8 * u, 'field', .6)
    b = at('waking', f['burst'])
    w.put('light', b - int(.3 * SR), whoosh(int(.9 * SR), 'burst', .34, 300, 5000, 0, 2.5), -26, 'sky', .5)
    w.put('light', b, skin(70, .6, 'burst', .8, .4, 1, .05), -25, note='the light bursts')
    k0 = int(secs(f['formed'] - f['burst']) * SR)
    w.put('light', b, grains(k0, 'form', np.linspace(160, 25, k0), 2000, 8000, .03) * np.linspace(1, .25, k0)[:, None], -34, 'sky', .5)
    w.put('body', at('waking', f['formed'] - 2), breath(int(.75 * SR), 'wake', 'in', .95), -33, 'near')
    w.put('body', at('waking', f['thrown'][0]), breath(int(.5 * SR), 'wake2', 'out', .95), -36, 'near')
    w.put('light', at('waking', f['hands']), bar('celesta', 90, .4, 'h'), -36, 'sky', .7)
    r0, r1 = f['rise']
    m = int(secs(r1 - r0 + 8) * SR)
    w.put('body', at('waking', r0), bp(noise(m, 'stand'), 1600, 7500, 1) * (np.sin(np.pi * np.linspace(0, 1, m)) ** 1.5 * (1 + .5 * wander(m, 14, rng('st'))))[:, None], -31, 'field', .2)
    w.put('light', at('waking', f['eyes'] - 6), whoosh(int(.5 * SR), 'look', .45, 500, 4500, 0), -33, 'sky', .5)
    w.put('body', at('waking', f['stands']), step('stands', 'grass', .8, .1), -33, 'field', .3)
    for k, q in enumerate([0, 5, 25]):  # a hand on the heart, and one is there
        w.put('body', at('waking', f['heart'] + q), skin(52 - 6 * (k % 2), .5, ('heart', k), .12, .2, 1, 0), -27 - 2 * (k % 2), 'near')


def village(w):
    a = at('walk-in', 0)
    for k, f in enumerate(F['walk-in']['steps']):
        w.put('body', at('walk-in', f), step(('w', k), 'dirt', .5, .1 * (-1) ** k + .15), -28 - 1.7 * k, 'field', .15 + .05 * k, 'a bare foot')
        w.put('light', at('walk-in', f), bar('glass', [86, 93, 90, 88, 93, 86, 95][k % 7], .4, ('ws', k), .15, 1), -42 - k, 'field', .5)
    for s, take, seat, lv in [(.35, 0, -.7, -36), (2.3, 1, -.5, -39), (5.4, 2, -.8, -40)]:
        w.put('beasts', a + int(s * SR), w.game('nalati-sheep_bleat', take, seat=seat, high=300), lv, 'field', .6)
    for k, s in enumerate([.7, .86, 1.0, 1.62, 1.74, 2.7, 2.83, 4.1, 4.28, 5.9, 6.05, 6.2]):
        w.put('beasts', a + int(s * SR), pan(hen(k)[:, 0], .55 + .1 * np.sin(k)), -37 - 2 * (k % 3), 'field', .5)
    for k, s in enumerate([.95, 1.9, 2.85]):  # the hoe
        w.put('body', a + int(s * SR), lp(step(('hoe', k), 'dirt', 1.5, .7), 2500), -35, 'field', .5)
        w.put('body', a + int((s + .13) * SR), pan(bp(noise(int(.2 * SR), 'soil', k)[:, 0], 1200, 5000, 1) * np.exp(-np.arange(int(.2 * SR)) / SR / .06), .7), -41, 'field', .5)
    w.put('body', a + int(1.35 * SR), w.game('nalati-load_creak', 0, seat=-.35), -38, 'field', .5)  # a bucket
    w.put('body', a + int(1.6 * SR), w.game('drift-splash_small', 0, .9, -.35, high=400), -40, 'field', .5)
    w.put('body', a + int(.5 * SR), w.game('nalati-man_call', 0, 1.05, .35, high=350), -40, 'field', 1.0)
    for k, s in enumerate([.2, .75, 1.3, 2.4, 2.95, 4.9, 5.45]):
        w.put('body', a + int(s * SR), metal(.7, .5, ('smith', k), .7, -.8), -42, 'field', .9)
    h0, h1 = F['walk-in']['gapHum']  # light stands where the land is torn off: it hums, low, and more as the lens rises
    n = int(secs(h1 - h0) * SR)
    u = np.linspace(0, 1, n)
    gap = play('hum', [(0, n / SR, 39), (0, n / SR, 46)], .5, 'gap', [(0, 0), (1, 1)])
    w.put('light', at('walk-in', h0), gap[:n], -29, 'sky', .6); w.put('place', at('walk-in', h0), (wind(n, 'gap', 90, 420, .6, .5) + grains(n, 'gap', 60 * u, 2400, 9000, .02) * .25) * (u * np.clip((1 - u) * 14, 0, 1))[:, None], -28, 'sky', .4)
    stones = F['elder']['stones']
    seats = dict(crate=-.6, pine=0, moss=.6, dunes=-.6, village=0, nalati=.6, brass=-.6, sky=0, drift=.6)
    hint = dict(pine=('pine-treant_groan', 1.3, 1), crate=('crate-servo', 1, .4), dunes=('dunes-sand_pour', 1.2, .5), brass=('brass-train_bell', 1, .8), sky=('sky-gust', 1, .6),
                drift=('drift-bubbles', 1, .7), nalati=('nalati-whinny_far', 1, 1.2), moss=('moss-mossling_chirp', 1, .5))
    for z, f in stones.items():
        i = at('elder', f)
        s = seats[z]
        w.put('light', i, pan(bar('steel' if z == 'crate' else 'glass', MARK.get(z, 62) + 12, .6, z, s)[:, 0], s), -33, 'sky', .5, 'a stone wakes')
        w.put('body', i, skin(120, .5, z, .25, .2, 1, .3, s, .05), -33, 'field', .3)
        w.put('light', i, pan(click(int(.1 * SR), rng('tap', z), 1800, 8000, .004, 1), s), -30, 'field', .3)
        if z in hint:
            name, rate, long = hint[z]
            w.put('light', i + int(.03 * SR), w.game(name, 0, rate, s, high=250, cut=long), -38, 'sky', .7)
    w.put('body', at('elder', 16), stone(int(.55 * SR), 'sleeve', 0), -44, 'field', .3)


# each god's one voice: a game's effect, take, speed; where it stands; and what it is made of, put under it. Heard shut and
# far as it comes (gods), and open when its eyes open (eyes), so that the second time it is known
GOD = dict(pine=('pine-boss_roar', 1, .7, 0, ('pine-treant_groan', 1, .6)), crate=('crate-titan_roar', 0, .7, -.4, ('crate-titan_step', 0, .6)),
           moss=('moss-boss_roar', 1, .6, .35, ('moss-fire_ignite', 0, .5)), dunes=('dunes-boss_groan', 1, 1.0, -.7, ('dunes-rockfall', 0, .6)),
           nalati=('nalati-giant_roar', 0, .8, .7, ('nalati-horse_gallop_breath', 0, .5)), brass=('brass-queen_roar', 0, .7, -.9, ('brass-steam_burst', 0, .6)),
           drift=('drift-boss_roar', 1, .7, .9, ('drift-bubbles', 1, .45)), sky=('sky-boss_roar', 1, .7, 0, ('sky-gale_burst', 0, .55)))


def gods(w):
    """sun, birds, people at work. Then the light goes, they stop, and it comes out of the cloud one after another"""
    f = F['gods']
    a, z = at('gods', 0), at('grid', 0)
    n = z - a
    t = np.arange(n) / SR
    first, last = min(f['arrive'].values()) - f['shows'], max(f['arrive'].values())
    d0, d1 = f['dark']
    day = np.interp(t, [0, secs(first), secs(d1)], [1, .7, 0])[:, None]
    w.put('place', a, (wind(n, 'noon', 240, 1300, .6, .6) * .8 + grains(n, 'noon', 200, 2600, 9000, .0022) * .6) * day, -24)
    w.put('beasts', a, pan(lark(n, 'noon'), -.5) * day, -22, 'field', .7)
    for k, s in enumerate([.06, .21, .5]):
        w.put('beasts', a + int(s * SR), pan(hen(('g', k))[:, 0], .5), -25 - 2 * k, 'field', .5)
    w.put('body', a + int(.12 * SR), metal(.7, .5, 'smith', .7, -.7), -25, 'field', .8)
    w.put('body', a + int(.3 * SR), w.game('nalati-man_call', 0, 1.0, .3, high=350), -26, 'field', .8)
    come = np.interp(t, [0, secs(first), secs(last), n / SR - .03, n / SR], [0, .06, .8, 1, 0])
    w.put('place', a, (lp(noise(n, 'deep'), 75, 3) * 5 + bp(noise(n, 'deep2'), 60, 260, 1) * (1 + .5 * wander(n, 4, rng('dp')))[:, None]) * come[:, None], -18.5)
    w.put('place', a, wind(n, 'godwind', 150, 700, 1.5, .6) * come[:, None], -24, 'sky', .4)
    for k, (g, q) in enumerate(sorted(f['arrive'].items(), key=lambda e: e[1])):
        name, take, rate, seat, (own, ot, orate) = GOD[g]
        i, big, left = at('gods', q), k / 7, (z - at('gods', q)) / SR
        rise = whoosh(int(secs(f['shows'] + 6) * SR), ('god', g), f['shows'] / (f['shows'] + 6), 70, 420 + 300 * big, 0, 2)
        w.put('moves', i - int(secs(f['shows']) * SR), pan(rise.mean(1), seat), -27 + 7 * big, 'sky', .5)
        w.put('hits', i, skin(58 - 14 * big, 1, ('god', g), .7 + .5 * big, .5, 1, .1, seat * .4, .35), -22 + 7.5 * big, 'sky', .5, 'a god stands there')
        w.put('hits', i, pan(click(int(.2 * SR), rng('god', g), 250, 2600, .03, 1), seat), -26 + 6 * big, 'sky', .5)
        w.put('beasts', i, w.game(name, take, rate * .8, seat, low=1100 + 900 * big, cut=min(1.5, left)), -24 + 8 * big, 'sky', .6)
        w.put('beasts', i, w.game(own, ot, orate, seat, cut=min(1.3, left)), -25 + 7 * big, 'sky', .6)
        s = max(q + 4, f['seams'])  # light in the seam of its shut lids: its own mark, very small
        w.put('light', at('gods', s), bar('bell', MARK[g] + 12, .4, ('seam', g), seat, (z - at('gods', s)) / SR), -35 + 3 * big, 'sky', .5)


def grid(w):
    f = F['grid']
    a = at('grid', 0)
    n = at('world-village-pine', 0) - a
    t = np.arange(n) / SR
    s0, s1 = f['stones']
    for k in range(9):
        i = at('grid', s0 + (s1 - s0) * k / 9)
        w.put('moves', i, stone(int(.5 * SR), ('turn', k), -.6 + .6 * (k % 3)), -34 + k * .5, 'field', .4)
        w.put('light', i, grains(int(.4 * SR), ('turn', k), np.linspace(120, 10, int(.4 * SR)), 1800, 8000, .02), -36, 'sky', .6)
    up, wide, dive = secs(f['openUp']), secs(f['wide']), secs(f['dive'])
    quick, rest = secs(f['fastest']), secs(f['settle'])
    w.put('moves', a + int((up - .75) * SR), whoosh(int(2.4 * SR), 'open up', .36, 90, 2600, 0, 2), -21, 'sky', .5, 'the land opens')
    w.put('hits', a + int(up * SR), drop(int(1.6 * SR), 70, 30), -22)
    high = wind(n, 'height', 170, 1100, .7, .55) * np.interp(t, [0, up - .2, wide, dive, quick, rest, n / SR], [0, 0, .5, .55, 1.5, .7, .4])[:, None]
    w.put('place', a, high, -24)
    for s, name, seat, lv, rate, cut in [(2.8, 'dunes-singer_song', -.6, -36, 1, 2.0), (secs(f['near'][1]) - 1.2, 'sky-whale_song', -.5, -33, .9, 2.2), (3.9, 'drift-tide_rush', .6, -35, 1, 2.0), (secs(f['sun'][0]) - .3, 'nalati-eagle_cry', .3, -35, 1, 1.0)]:
        w.put('beasts', a + int(s * SR), w.game(name, 0, rate, seat, high=160, cut=cut), lv, 'sky', 1.2)
    for k, (z, q) in enumerate(f['waves'].items()):  # each god's colour goes over its own land: its mark again
        i, s = at('grid', q), dict(crate=-.6, pine=0, moss=.6, dunes=-.6, nalati=.6, brass=-.6, drift=.6, sky=0)[z]
        w.put('light', i, pan(bar('bell', MARK[z] + 12, .6, ('wave', z), s)[:, 0], s), -23, 'sky', .7, 'a god lights its land')
        w.put('light', i, pan(click(int(.15 * SR), rng('wave', z), 1500, 9000, .01, 1), s), -24, 'sky', .5)
        w.put('light', i - int(.1 * SR), whoosh(int(.8 * SR), ('wave', z), .3, 250, 3500, 0, 1.6), -31, 'sky', .5)
    c0, c1 = f['column']
    h0, h1 = f['beam']  # the beam over the village is what the eye follows: one held note, its fifth when it stands, until it goes
    long, up1, down = secs(h1 - c0), (c1 - c0) / (h1 - c0), (h0 - c0) / (h1 - c0)
    for note, lv, shape in ((74, -25, [(0, .1), (up1, 1), (down, .8), (1, 0)]), (81, -29, [(0, 0), (up1, .2), (up1 + .1, 1), (down, .8), (1, 0)])):
        w.put('light', at('grid', c0), play('hum', [(0, long, note)], .6, ('column', note), shape), lv, 'sky', .8)
    b0, b1 = f['borderLight']  # the first border, far ahead
    w.put('light', at('grid', b0), play('hum', [(0, secs(b1 - b0) + .5, 69 + 12)], .4, 'ahead', [(0, 0), (.8, 1), (1, .3)]), -38, 'sky', .9)
    w.put('beasts', at('grid', f['sun'][0]), pan(lark(int(secs(f['sun'][1] - f['sun'][0] + 8) * SR), 9), -.4), -34, 'field', .7)  # down again, in the sun
    r0, r1 = f['race']
    m = int(secs(r1 - r0) * SR)  # a thin line of light runs out along four roads
    w.put('light', at('grid', r0), hp(whoosh(m, 'race', .4, 1500, 9000, 0, 1.4), 1800), -32, 'sky', .5)
    for k in range(8):
        w.put('light', at('grid', r0 + (r1 - r0) * k / 8), bar('glass', [86, 88, 90, 93, 95, 98, 100, 102][k], .35, ('race', k), (-1) ** k * k / 9, .7), -37, 'sky', .6)
    w.put('moves', a + int((quick - 1.0) * SR), whoosh(int(1.9 * SR), 'dive', .53, 120, 5200, 0, 2.4), -16, 'sky', .3)
    for k, q in enumerate(f['near']):
        m = int(.55 * SR)
        w.put('moves', at('grid', q) - int(.5 * m), whoosh(m, ('near', k), .5, 200, 6000, [1, -1][k % 2], 3), [-20, -15][k % 2], 'sky', .3)


COLOUR = dict(  # what each world puts on the crossing
    pine=[('pine-slam_impact', 0, 1, -13), ('pine-treant_groan', 0, 1.5, -18)], crate=[('crate-hit_metal_heavy', 1, .9, -13), ('crate-rail_on', 0, 1, -16)],
    dunes=[('dunes-glass_shatter', 1, .8, -14), ('dunes-sand_pour', 0, 1.2, -18)], brass=[('brass-train_bell', 0, .9, -14), ('brass-steam_burst', 0, 1, -18)],
    sky=[('sky-gale_burst', 0, 1, -13), ('sky-chain_break', 0, 1.4, -18)], drift=[('drift-splash_big', 0, 1, -13), ('drift-tide_rush', 0, 1, -17)],
    nalati=[('nalati-hoof_dirt', 2, .7, -13), ('nalati-neigh', 0, 1, -17)], moss=[('moss-ember_burst', 0, 1, -13), ('moss-beacon_light', 0, 1, -15)])


class Shot:
    """one crossing: its frames, and what every crossing has"""

    def __init__(self, w, name):
        self.w, self.name, self.f = w, name, F[name]

    def at(self, q):
        return at(self.name, q)

    def span(self, a, z):
        return self.at(z) - self.at(a)

    def place(self, a, z, x, lv, room='near', wet=.3, go=.25, back=.3):
        """a land's own air, in and out"""
        n = self.span(a, z)
        x = np.pad(x[:n], ((0, max(0, n - len(x))), (0, 0)))
        self.w.put('place', self.at(a), x * env(n, (0, 0), (go, 1), (max(go, n / SR - back), 1), (n / SR, 0))[:, None], lv, room, wet)

    def game(self, group, q, name, lv, take=0, rate=1.0, seat=0.0, room='near', wet=.35, note=None, **o):
        self.w.put(group, self.at(q), self.w.game(name, take, rate, seat, **o), lv, room, wet, note)

    def road(self, light=0.0):
        """open ground between two lands: flat, dry air, a lamp's hum, tyres' worth of nothing"""
        a, z = self.f['asphalt']
        n = self.span(a, z)
        self.place(a, z, wind(n, (self.name, 'road'), 120, 620, 1.4, .4), -31, go=.15, back=.2)

    def change(self, left, came):
        """the line of light hums as it comes; the body changes on it. The same sound each time, a step higher, with the new
        world's colour; `left` is the last that is heard of the old one"""
        q, (b0, b1) = self.f['line'], self.f['body']
        x, i = curtain(self.at(q - 5), self.at(q), self.at(q + 7), MARK[came], came)
        self.w.put('light', i, x, -18, 'sky', .45)
        crossing(self.w, self.at(q), MARK[came], came, COLOUR[came])
        n = self.span(min(b0, q), b1)
        self.w.put('light', self.at(min(b0, q)), grains(n, ('body', came), 60 + 260 * np.sin(np.pi * np.linspace(0, 1, n)), 1800, 9000, .025) * np.sin(np.pi * np.linspace(.03, 1, n))[:, None] ** .6, -25, 'sky', .5)  # light pours from one body to the next
        for name, take, rate, lv, before in left:
            self.game('beasts', q - before, name, lv, take, rate, -.4, 'sky', .7)

    def foot(self, q, k, ground, lv, weight=1.0):
        """one footfall. The same foot sounds of what it falls on"""
        w, s, note = self.w, .12 * (-1) ** k, 'footfall'
        a, z = self.f['asphalt']
        hard = a <= q < z
        x = step((self.name, k), 'road' if hard else 'grass' if ground.startswith('moss') else 'dirt', weight, s)
        g = np.zeros((int(.4 * SR), 2))
        own = w.game(ground, k % (4 if 'sand' in ground else 8), 1 + .06 * np.sin(k * 2.1), s)
        for y, e in ((own, .25 if hard else 1.0), (x, 1.0)):
            y = y * db(-12 - crest(y)) * e
            g[:min(len(y), len(g))] += y[:len(g)]
        w.put('body', self.at(q), g, lv, 'field', .12 if hard else .3, note)

    def spirit(self, q, k, lv):
        """a body of light hardly weighs anything; a small glass note goes with each foot"""
        s = .12 * (-1) ** k
        a, z = self.f['asphalt']
        x = step((self.name, 's', k), 'road' if a <= q < z else 'dirt', .6, s) * .7 + step((self.name, 'l', k), 'light', .6, s) * .5
        self.w.put('body', self.at(q), x, lv, 'field', .2, 'footfall')
        self.w.put('light', self.at(q), bar('glass', [86, 88, 93, 90][k % 4], .4, (self.name, 'b', k), .2 * s, .9), lv - 13, 'field', .4)

    def hoof(self, q, k, ground, lv, note='hoof'):
        """a shoe is iron: on asphalt it rings, on earth it thuds"""
        a, z = self.f['asphalt']
        s = .16 * (-1) ** k
        hard = a <= q < z
        self.w.put('body', self.at(q), self.w.game(ground, k * 7 % (6 if 'dirt' in ground else 10), 1 + .07 * np.sin(k * 2.3), s), lv - (5 if hard else 0), 'field', .2, None if hard else note)
        if hard:
            self.w.put('body', self.at(q), clop((self.name, k), s), lv, 'street', .25, note)
        else:
            self.w.put('body', self.at(q), pan(click(int(.08 * SR), rng('shoe', self.name, k), 1300, 6500, .005, 1), s), lv - 5, 'field', .15)


def gallop(hooves, beats=(-.7, 0, 1.9, 2.7)):
    """the film's table has the foot one can see of each stride; a gallop is four beats and a gap"""
    return [(q + b, j) for q in hooves for j, b in enumerate(beats)]


def to_pine(w):
    """out of the flight, down on the road, into the forest"""
    s = Shot(w, 'world-village-pine')
    f, L = s.f, s.at
    n = s.span(0, f['lands'] + 12)
    t = np.linspace(0, 1, n)
    w.put('place', L(0), wind(n, 'height2', 170, 1300, .9, .5) * (np.interp(t, [0, .55, .82, 1], [.45, .8, 1.4, 0]))[:, None], -21)
    w.put('moves', L(f['lands']) - int(1.0 * SR), whoosh(int(1.5 * SR), 'comes down', .64, 140, 4800, 0, 2.2), -17, 'sky', .3)
    for q, seat, rate in [(8, -.5, 1), (19, -.2, .95)]:  # the lens goes over the village's sheep
        s.game('beasts', q, 'nalati-sheep_bleat', -32, 0, rate, seat, 'field', .7)
    s.place(10, 62, pan(lark(s.span(10, 62), 21), .4), -35, 'field', .7)
    for k, q in enumerate(f['spiritFeet']):
        s.spirit(q, k, -20 + .25 * min(k, 8))
    for k, q in enumerate([60, 78, 96]):
        w.put('body', L(q), breath(int(.26 * SR), ('rb', k), 'in' if k % 2 else 'out', .95), -31)
    s.road()
    s.change([('moss-step_grass', 1, .8, -26, 14)], 'pine')
    for k, q in enumerate(f['feet']):
        s.foot(q, k, 'pine-footstep_ground', -16.5 if q < f['asphalt'][1] else -15, 1.2)
    for k, q in enumerate(f['wary']):
        s.foot(q, 9 + k, 'pine-footstep_ground', -21 - k, .7)
    a, z = f['light']  # she is a small light first, far down the road, with a trail behind her
    n = s.span(a, z)
    u = np.linspace(0, 1, n)
    w.put('light', L(a), pan((grains(n, 'running light', 30 + 170 * u, 2400, 9000, .02)[:n].mean(1) + hp(whoosh(n, 'trail', .9, 900, 6000, 0, 1.6), 1500).mean(1) * .5) * np.clip((1 - u) * 12, 0, 1), .15), -27, 'sky', .6)
    for k in range(6):
        w.put('light', L(a + (z - a) * k / 6), bar('glass', [86, 88, 93, 90, 95, 98][k], .35, ('running', k), .15, .8), -34 + k * .6, 'sky', .7)
    s.game('body', f['bow'], 'nalati-load_creak', -27, 0, 1.3, .1, 'wood', .4, cut=.4); s.game('body', f['bow'] - 2, 'nalati-cloth', -27, 0, 1.1, high=200, cut=.5)
    n = s.span(116, 180)
    s.place(116, 180, wind(n, 'pines', 180, 900, .9, .5) + grains(n, 'needles', 260, 2500, 7000, .003) * .15, -25, 'wood', .4, go=.8)
    t0, t1 = f['tilt']
    s.game('beasts', t0 - 4, 'pine-owl_screech', -29, 0, .8, .6, 'wood', 1.2, cut=.9)
    s.game('beasts', t0 + 8, 'pine-treant_groan', -27, 0, .9, -.4, 'wood', .9, cut=1.4)  # something as big as the trees
    w.put('moves', L(t0), whoosh(int(1.3 * SR), 'up the trunks', .7, 160, 2600, 0, 1.6), -26, 'wood', .6)


def to_brasscap(w):
    """sand, asphalt, red earth"""
    s = Shot(w, 'world-dunes-brasscap')
    f, L = s.f, s.at
    s.game('moves', 0, 'dunes-slide_start', -17, seat=-.2)
    loop = np.concatenate([w.game('dunes-slide_loop', 0)[:int(1.6 * SR)], w.game('dunes-sand_pour', 1, 1.15)])
    for k, (a, z) in enumerate(f['slides']):
        n = s.span(a, z)
        x = np.pad(loop[:n], ((0, max(0, n - len(loop))), (0, 0))) + bp(noise(n, 'sand', k), 900, 6500, 1) * (.06 * (1 + .6 * wander(n, 9, rng('sand', k))))[:, None]
        s.place(a, z, x, -18 - k, go=.03, back=.06 if k == 0 else .3)
    a, z = f['hop']
    s.game('moves', a, 'dunes-sand_gust', -22, 0, 1, -.4)
    w.put('moves', L(a), whoosh(s.span(a, z), 'hop', .5, 220, 2600, 1, 1.4), -22, 'field', .3)
    s.game('hits', z, 'dunes-land_soft', -16, note='he lands in the sand')
    s.game('moves', z, 'dunes-slide_start', -21, rate=1.1)
    w.put('moves', L(f['gate']) - int(.28 * SR), whoosh(int(.5 * SR), 'gate', .56, 180, 5000, 1, 2.8), -17, 'arena', .4)  # two towers go by
    for k in range(3):
        w.put('moves', L(f['gate'] - 8 + 4 * k), pan(bp(noise(int(.12 * SR), 'flag', k), 500, 4000, 1)[:, 0] * np.hanning(int(.12 * SR)), -.3 + .3 * k), -28, 'arena', .3)  # its flags
    s.place(0, 118, wind(s.span(0, 118), 'dunes air', 260, 1500, 1.5), -30)
    for k, q in enumerate(f['feet']):
        s.foot(q, k, 'dunes-step_sand', -19, 1)
    s.road()
    for k, q in enumerate(f['spiritFeet']):
        s.spirit(q, k + 2, -19)
    s.change([('dunes-sand_pour', 0, 1.2, -22, 12)], 'brass')
    w.put('light', L(f['horse']), w.game('nalati-neigh', 0, 1.25, .2, high=700), -27, 'sky', .9)  # a horse of light first
    s.game('body', f['body'][1] - 4, 'nalati-tack_jingle', -24, 0, .9)
    for k, (q, j) in enumerate(gallop(f['hooves'])):
        if q < f['horse'] or f['pushOff'] - .5 < q < f['lands'] or q > 233:
            continue
        s.hoof(q, k, 'brass-hoof', -13 - [4, 0, 5, 4][j], 'hoof' if j == 1 else None)
    s.game('body', f['pushOff'], 'brass-hoof', -12, 3, .9, note='the horse jumps'); w.put('body', L(f['pushOff']), skin(95, .8, 'push', .25, .3, 1, .5), -15, 'field', .2); s.game('body', f['bar'] - 4, 'nalati-cloth', -24, 0, 1.2, high=200, cut=.5)
    w.put('moves', L(f['pushOff']), whoosh(s.span(f['pushOff'], f['lands']), 'over the bar', .6, 200, 2600, 1, 1.5), -21, 'field', .3)
    w.put('moves', L(f['bar']) - int(.2 * SR), whoosh(int(.4 * SR), 'beam', .5, 160, 3800, -1, 2.8), -18, 'arena', .4)  # the gate's beam over the lens
    for d, take, lv in ((0, 2, -11.5), (1.9, 5, -13)):
        s.game('body', f['lands'] + d, 'brass-hoof', lv, take, .85, .1 * (1 - 2 * (d > 0)), note='the horse lands' if d == 0 else None)
    w.put('body', L(f['lands']), skin(95, .9, 'lands', .25, .4, 1, .4), -15, 'field', .25)
    s.game('beasts', f['lands'] + 4, 'brass-snort', -22); s.game('moves', f['face'][0] - 2, 'brass-whistle', -27, 0, 1, .7, 'sky', .9, cut=1.2)
    a, z = f['face']
    w.put('moves', L(a), whoosh(s.span(a, z), 'round to her face', .5, 220, 3400, -1, 1.6), -22, 'field', .3)
    s.place(150, 234, wind(s.span(150, 234), 'mesa', 260, 1500, 1.5), -30)


def to_driftwood(w):
    """nothing under her, then a board, then bare feet in the surf"""
    s = Shot(w, 'world-sky-driftwood')
    f, L = s.f, s.at
    for k, q in enumerate(f['runs']):
        s.foot(q, k, 'moss-step_grass', -18, .9)
    s.foot(f['leap'], 2, 'moss-step_grass', -15, 1.3)
    s.game('moves', f['leap'], 'sky-gust', -22, 0, 1, .3, 'sky', .5); s.game('moves', f['dive'], 'sky-dive_start', -18, room='sky', wet=.4)
    n = s.span(f['leap'], f['board'] + 8)
    t = np.linspace(0, 1, n)
    fall = wind(n, 'dive', 260, 1500, 2.5, .35) * np.interp(t, [0, .2, .84, .88, 1], [.15, .35, 1.0, .5, 0])[:, None] + hp(wind(n, 'dive2', 1200, 5200, 3, .4), 900) * np.interp(t, [0, .3, .84, .88, 1], [0, .1, .8, .2, 0])[:, None]
    w.put('place', L(f['leap']), fall, -17.5, 'sky', .15)  # the air is all there is, and it gets louder with the speed
    s.game('beasts', f['dive'] + 6, 'sky-whale_song', -29, 1, 1.15, -.4, 'sky', 1, cut=1.6)
    for k, q in enumerate([30, 41, 50]):  # islands go by
        m = int(.5 * SR)
        w.put('moves', L(q) - m // 2, whoosh(m, ('island', k), .5, 160, 3200 + 900 * k, [1, -1][k % 2], 2.6), -23 + 2 * k, 'sky', .3)
    q = f['board']
    w.put('moves', L(q) - int(.5 * SR), whoosh(int(.72 * SR), 'board', .7, 250, 6500, 1, 2), -18, 'sky', .3)
    w.put('hits', L(q), skin(150, .9, 'board', .4, .3, 1, .5) + click(int(.4 * SR), rng('board'), 900, 6000, .008, .8)[:, None], -13.5, 'sky', .3, 'the board is caught')
    s.game('hits', q - 1.5, 'sky-catch', -15, room='sky', wet=.4); s.game('moves', q + 2, 'sky-board_boost', -18, room='sky', wet=.3)
    n = s.span(q, f['line'])
    glide_ = bp(noise(n, 'glide'), 300, 1800, 1) * .8 + np.sin(2 * np.pi * np.cumsum(np.interp(np.arange(n), [0, n], [196, 247])) / SR)[:, None] * .12
    w.put('moves', L(q), glide_ * env(n, (0, 1), (n / SR - .2, .7), (n / SR, 0))[:, None], -24)  # the board's own air, low over the road
    s.road()
    s.change([('sky-gust', 1, 1, -24, 16)], 'drift')
    s.game('body', f['line'], 'drift-land', -17, note='he lands on the road')
    for k, q in enumerate(f['feet']):
        if q < f['wet'][0]:
            s.foot(q, k, 'dunes-step_sand', -19, .85)
        else:
            deep = float(np.interp(q, f['wet'], [0, 1]))
            w.put('body', L(q), step((s.name, 'w', k), 'wet', .9, .12 * (-1) ** k), -18, 'field', .25, 'footfall')
            s.game('body', q, 'drift-splash_small', -23 + 5 * deep, k % 2, 1 + .12 * np.sin(k * 1.9), .15 * (-1) ** k)
    s.game('hits', f['wet'][1], 'drift-splash_big', -20, 1, 1.25)
    n = s.span(92, 180)
    sea = wind(n, 'surf', 350, 2600, .45, .8) + bp(noise(n, 'surf low'), 80, 300, 1) * .5
    s.place(92, 180, sea, -25, go=1.0); s.game('place', 118, 'drift-tide_rush', -24, 0, 1, .4)
    s.game('beasts', 128, 'drift-manta_call', -29, 0, 1, .6, 'sky', 1)


def to_mossgate(w):
    """a horse, the air, a small man; and then the music is gone, and there is only what was there all the time"""
    s = Shot(w, 'world-nalati-mossgate')
    f, L = s.f, s.at
    a, z = 0, f['line'] - 2
    n = s.span(a, z)
    r = rng('herd')
    mass = np.zeros((n + SR, 2))  # the others, behind
    some = [w.game('nalati-hoof_grass', k, 1, low=900) for k in range(10)] + [w.game('nalati-hoof_dirt', k) for k in range(6)]
    for k in range(int(n / SR * 34)):
        y, i, seat, g = some[r.integers(0, 16)], int(r.uniform(0, n)), r.uniform(-.9, .9), r.uniform(.15, .8)
        mass[i:i + len(y)] += (y * np.array([1 - seat * .7, 1 + seat * .7]) * g)[:len(mass) - i]
    w.put('body', L(a), (mass[:n] + lp(noise(n, 'dust'), 110) * .02) * env(n, (0, 1), (secs(f['leap']), 1), (secs(f['lands']), 0), (n / SR, 0))[:, None], -21, 'field', .25)  # the others are left behind in the leap
    for k, q in enumerate(f['hooves']):
        s.hoof(q, k, 'nalati-hoof_grass', -14.5 - (k % 4 == 1) * 2, 'hoof' if k % 2 == 0 else None)
    s.game('body', f['leap'], 'nalati-hoof_dirt', -12.5, 0, .8, note='the horse jumps'); w.put('moves', L(f['leap']), whoosh(s.span(f['leap'], f['lands']), 'leap', .55, 200, 2600, 1, 1.5), -19, 'field', .3)
    s.game('beasts', 6, 'nalati-neigh', -19, 0, 1, -.2, 'field', .5); s.game('body', f['leap'] + 2, 'nalati-cloth', -24, 0, 1, high=200, cut=.6)
    s.hoof(f['lands'], 20, 'nalati-hoof_dirt', -11, 'the horse lands')
    for k, q in enumerate(f['roadHooves']):
        s.hoof(q, 21 + k, 'nalati-hoof_dirt', -12.5 - 1.5 * k, 'hoof' if k != 1 else None)  # quieter as he rises out of the saddle
    s.place(0, 60, wind(s.span(0, 60), 'steppe', 240, 1500, 1.6), -28, go=.05)
    s.road()
    for k, q in enumerate(f['spiritFeet']):
        s.spirit(q, k + 1, -20)
    s.change([('nalati-neigh', 1, 1.1, -24, 16)], 'moss')
    for k, q in enumerate(f['feet']):
        s.foot(q, k, 'moss-step_grass', [-17, -17, -18, -22][k], .8)

    # the dead stop: only wind, the meadow, a small man getting his breath back, and far off a hill that walks
    stop, end = f['stop'], TIME['shots'][[q['name'] for q in TIME['shots']].index(s.name)]['end'] - START[s.name]
    n = s.span(stop - 18, end)
    t = np.arange(n) / SR
    air = wind(n, 'after', 260, 1300, .8, .55) + grains(n, 'after', 180, 2600, 8500, .0022) * .5
    w.put('place', L(stop - 18), air * np.interp(t, [0, .6, 1.4, n / SR - .03, n / SR], [0, .6, 1, .9, 0])[:, None], -33)
    w.put('place', L(stop - 4), pan(lark(s.span(stop - 4, end - 4), 4), -.5), -40, 'field', .8)
    for k, q in enumerate(f['chest']):  # in until his chest is highest, then out; each pair smaller than the last
        for kind, a, d in (('in', max(stop, q - 11), 10.5), ('out', q + .5, 13)):
            n = int(secs(min(d, q - .5 - a) if kind == 'in' else d) * SR)
            w.put('body', L(a), breath(n, ('hero', k, kind), kind, .85, .03 if kind == 'out' else 0), -26.5 - 3 * k - (1.5 if kind == 'out' else 0), 'near')
    s.game('body', 87, 'nalati-cloth', -28, 0, 1.2, high=200, cut=.35); s.game('body', 92, 'nalati-tack_jingle', -35, 1, 1.2, cut=.4)  # what is on his back comes to rest
    for k, q in enumerate(f['hill']):  # so slow and so far that one feels it more than one hears it
        w.put('hits', L(q), skin(44, .8, ('hill', k), .9, .5, 1.2, .05, .3 - .1 * k, .3), -27 + k, 'sky', .9)
        s.game('hits', q + 1, 'moss-giant_step', -30 + k, k, .62, .3, 'sky', 1.2, low=420, cut=1.6)
        w.put('hits', L(q + 3), stone(int(.8 * SR), ('hill', k), .3), -38, 'sky', .9)
    a, z = f['rises']
    w.put('place', L(a), wind(s.span(a, end), 'rises', 200, 1000, .7, .5) * np.interp(np.arange(s.span(a, end)), [0, s.span(a, z), s.span(a, end) - 900, s.span(a, end) - 1], [0, 1, .8, 0])[:, None], -32, 'sky', .4)


def played(w):
    """the games as they are played: the hits as the games make them, close; their interface over it, small and dry"""
    f = F['play']
    Q = lambda q: at('play', q)
    fx = lambda group, q, name, lv, take=0, rate=1.0, seat=0.0, room='arena', wet=.25, note=None, **o: w.put(group, Q(q), w.game(name, take, rate, seat, **o), lv, room, wet, note)
    ui = lambda q, name, lv, rate=1.0, seat=.1: w.put('light', Q(q), w.game(name, 0, rate, seat, high=500, cut=.35), lv)
    c1, c2 = f['cuts'][1:]
    # Cratefall: a hall of iron
    g = f['crate']
    n = Q(c1) - Q(0)
    w.put('place', Q(0), (bp(noise(n, 'hall'), 60, 400, 1) + bp(noise(n, 'hall2'), 90, 130, 2) * .6) * env(n, (0, .8), (n / SR - .02, 1), (n / SR, 0))[:, None], -30, 'arena', .5)
    for k, q in enumerate([0, 3, 6]):
        fx('body', q, 'crate-step_metal', -22 + k, k, 1.05)
    w.put('moves', Q(g['fistFalls']), whoosh(Q(g['fistLands']) - Q(g['fistFalls']) + int(.08 * SR), 'fist', .72, 90, 2600, 1, 1.6), -13, 'arena', .3)
    fx('body', g['rolls'], 'crate-roll', -19); fx('moves', g['rolls'], 'crate-swing_heavy', -22, rate=.8)
    fx('hits', g['fistLands'], 'crate-hit_metal_heavy', -8.5, 0, .75, .2, wet=.5, note='the fist lands'); fx('hits', g['fistLands'], 'crate-titan_step', -11, rate=.9, seat=.2); fx('hits', g['fistLands'], 'crate-explosion', -15, rate=.8, cut=.6)
    w.put('hits', Q(g['fistLands']), boom(.95, 'fist', 40, 1), -10.5)
    ui(g['dodged'], 'crate-dodge_perfect', -21); ui(g['counter'], 'crate-ui_tap', -22, 1.2); ui(g['counter'] + 1, 'crate-ui_tap', -25, 1.6)
    fx('moves', g['swing'], 'crate-swing_light', -16, seat=-.2)
    for name, lv, rate in (('crate-finisher_hit', -8, 1), ('crate-hit_crit', -9.5, 1), ('crate-hit_metal_heavy', -9, 1.15)):
        fx('hits', g['hit'], name, lv, rate=rate, wet=.4, note='the sword lands' if name == 'crate-hit_crit' else None)
    w.put('hits', Q(g['hit']), splinter(int(.4 * SR), 'steel') + click(int(.4 * SR), rng('steel'), 1600, 11000, .01, 1)[:, None], -14, 'arena', .4)
    ui(g['hit'] + 1, 'crate-ui_tap', -24, .8); fx('beasts', g['hit'] + 3, 'crate-servo', -19, 0, .7, .3, cut=.5); fx('beasts', g['hit'] + 2, 'crate-titan_roar', -21, 0, 1.1, .3, cut=.4)
    for k, q in enumerate(g['again']):
        fx('moves', q, 'crate-swing_light', -20, 0, 1.06 + .05 * k, .15 * (-1) ** k)
    # Signal Dunes: a whip, and up
    g = f['dunes']
    n = Q(c2) - Q(c1)
    a, b = (secs(q - c1) for q in g['pulled'])
    w.put('place', Q(c1), wind(n, 'lash', 240, 2400, 2.4, .5) * env(n, (0, .35), (a, .4), (a + .25, 1.3), (b, .9), (b + .2, .4), (n / SR - .02, .4), (n / SR, 0))[:, None], -21, 'sky', .2)
    for k, q in enumerate(g['run']):
        fx('body', q, 'dunes-step_sand', -22, k, room='sky', wet=.1)
    fx('moves', g['whip'], 'dunes-whip_throw', -14, room='sky'); fx('hits', g['catches'], 'dunes-whip_latch', -11, room='sky', wet=.4, note='the lash catches'); fx('hits', g['catches'], 'dunes-glass_shatter', -22, 1, 1.5, .1, 'sky', cut=.4)
    w.put('hits', Q(g['catches']), click(int(.12 * SR), rng('lash'), 1800, 12000, .006, 1), -13, 'sky', .4)
    ui(g['whip'], 'dunes-ui_click', -24); ui(g['catches'] + 1, 'dunes-ui_click', -23, 1.25)
    fx('moves', g['catches'] + 1, 'dunes-whip_pull', -16, room='sky'); w.put('moves', Q(g['catches'] + 2), whoosh(Q(g['pulled'][1]) - Q(g['catches'] + 2), 'pulled', .55, 260, 3400, -1, 1.3), -15, 'sky', .3)
    for k, q in enumerate([g['feet'][0], g['feet'][0] + 5, g['grounded']]):
        fx('body', q, 'moss-step_stone', [-19, -23, -20][k], k, .9, .05 * (-1) ** k, 'sky', .3)
    fx('body', g['feet'][0], 'dunes-land_soft', -19, room='sky')
    # Nalati: two horses, one lance
    g = f['nalati']
    q0, hit = g['gallop'][0], g['hit']
    n = Q(hit + 4) - Q(c2)
    w.put('place', Q(c2), wind(n, 'charge', 300, 2200, 2.6, .5) * env(n, (0, .6), (n / SR - .1, 1.2), (n / SR, 0))[:, None], -23, 'sky', .2)
    for k, u in enumerate([0, 3, 5, 11, 14, 16, 22, 25, 27, 33]):  # a gallop is three beats and a gap
        q = q0 + u
        if q < hit:
            fx('body', q, 'nalati-hoof_dirt', -14 + (1.5 if k % 3 == 2 else 0), k % 6, 1, .12 * (-1) ** k, 'sky', .1); w.put('body', Q(q), step(('lance', k), 'dirt', 1.3), -18)
    for k, u in enumerate([0, .16, .28, .52, .64, .74, .94]):  # his, from the other side, nearer
        fx('body', g['raiderCharges'] + u * (hit - g['raiderCharges']), 'nalati-hoof_dirt', -25 + 11 * u, (k + 2) % 6, .88, .6 - .4 * u, 'sky', .3 - .2 * u)
    fx('body', q0 + 2, 'nalati-tack_jingle', -24, 0, 1, 0, 'sky'); fx('beasts', g['raiderCharges'], 'nalati-man_call', -23, 1, 1.1, .5, 'sky', .5, cut=.5)
    fx('moves', g['lance'], 'nalati-swing_spear', -16, room='sky'); ui(g['lance'], 'nalati-ui_tap', -25)
    fx('hits', hit, 'nalati-lance_impact', -9, room='sky', wet=.5, note='the lance lands'); fx('hits', hit, 'nalati-hit_armor', -11, 0, .85, .1, 'sky', .5); w.put('hits', Q(hit), boom(1, 'lance', 38, 1.3), -11, 'sky', .3); w.put('hits', Q(hit), click(int(.15 * SR), rng('lance'), 1300, 9000, .012, 1), -12, 'sky', .5)
    ui(hit + 1, 'nalati-ui_tap', -23, .8); fx('beasts', hit + 2, 'nalati-horse_rear', -17, 0, 1.1, .3, 'sky', .6, cut=.8)


def blows(w):
    """five fights, each in its own place: something comes, a breath is held, and it lands. The sounds between are few, so that
    the hit has the room to be the biggest thing there"""
    f = F['blows']
    Q = lambda q: at('blows', q)
    P, B_, S, D, M_ = (f[z] for z in ('pine', 'brass', 'sky', 'drift', 'moss'))
    fx = lambda group, q, name, lv, take=0, rate=1.0, seat=0.0, room='arena', wet=.4, **o: w.put(group, Q(q), w.game(name, take, rate, seat, **o), lv, room, wet)
    for k, z in enumerate(FIGHTS):  # the same heart in every hit, heavier each time
        c = f[z]['contact']
        w.put('hits', Q(c), boom(1, ('blow', z), 43 - 2 * k, 1.1 + .15 * k), -13.5 + .7 * k + (1 if k == 4 else 0), note=f'blow {z}')
        w.put('hits', Q(c), click(int(.14 * SR), rng('crack', z), 1300, 9500, .012, 1), -13 + .5 * k)
        n = int(.5 * SR)
        w.put('moves', Q(c) - int(n * .9), whoosh(n, ('blow', z), .9, 160, 5200, 1, 2.6), -18 + .5 * k)
        n = int(.35 * SR)
        w.put('light', Q(f[z]['in']), bar('bell', MARK[z] + 24, .6, ('cut', k), .4 * (-1) ** k), -27, 'sky', .6)
    # Pine Hollow, at night: hooves, nearer and nearer; then only her heart
    g0, g1 = P['gallop']
    n = Q(B_['in']) - Q(0)
    w.put('place', Q(0), wind(n, 'hollow', 160, 900, 1, .5) * env(n, (0, .8), (n / SR - .03, .8), (n / SR, 0))[:, None], -31, 'wood', .4)
    for k, u in enumerate([.02, .13, .21, .38, .49, .57, .72, .82, .9, 1]):
        q = g0 + u * (g1 - g0)
        fx('body', q, 'nalati-hoof_dirt', -19 + 8 * u, k % 6, .72, .25 - .2 * u, 'wood', .4); w.put('body', Q(q), skin(62, .8, ('king', k), .16, .3, 1, .2, .2), -23 + 8 * u, 'wood', .3)
    fx('beasts', 8, 'pine-treant_groan', -20, 1, 1.2, .3, 'wood', cut=.7)
    h0, h1 = P['heldBreath']
    w.put('body', Q(h0), breath(int(.34 * SR), 'aim', 'in', .9, .04), -25, 'near')
    fx('body', h0 + 5, 'pine-lever_cycle', -22, 0, 1, -.2, 'wood', .3, cut=.4)
    for q in (h0 + 7, h1 + 1):
        fx('body', q, 'pine-heartbeat', -17, room='near', wet=0, cut=.55)
    c = P['contact']
    fx('body', c - 8, 'nalati-hoof_dirt', -15, 2, .7, .2, 'wood'); fx('body', c - 4, 'nalati-hoof_dirt', -13, 3, .7, .2, 'wood')
    fx('hits', c, 'pine-lever_fire', -8, seat=-.4, room='wood', wet=.6); fx('hits', c, 'pine-rifle_fire', -10, seat=-.3, room='wood', wet=.6); fx('hits', c, 'brass-shot_buffalo', -11, seat=-.2, room='wood'); fx('hits', c + 1, 'pine-impact_crit', -12, seat=.3, room='wood')
    fx('beasts', c + 2, 'pine-boss_roar', -15, 0, 1.15, .3, 'wood', .5, cut=.7)
    fx('hits', P['bossDown'], 'pine-slam_impact', -14, 0, .8, .2, 'wood'); w.put('hits', Q(P['bossDown']), skin(46, 1, 'king down', .4, .4, 1, .1, .2), -14, 'wood', .4)
    n = Q(P['slidesTo']) - Q(P['bossDown'])
    w.put('moves', Q(P['bossDown']), stone(n, 'king slides', .2), -19, 'wood', .4)
    # Brasscap: silver and glass out of a canyon; one rifle
    r0, r1 = B_['rises']
    n = Q(r1 + 4) - Q(r0)
    u = np.linspace(0, 1, n)
    w.put('moves', Q(r0), stone(n, 'canyon', .2) * (1 - .6 * u)[:, None], -17, 'sky', .5); w.put('light', Q(r0), grains(n, 'scales', 40 + 220 * u, 2200, 10000, .03) * np.sin(np.pi * u)[:, None], -22, 'sky', .6)
    fx('hits', r0 + 1, 'dunes-rockfall', -17, 0, .9, .2, 'sky', cut=1.0); fx('beasts', r0 + 9, 'brass-queen_roar', -15, 0, .8, .25, 'sky', .6, cut=1.0)
    k0, k1 = B_['cameras']
    n = Q(k1) - Q(k0)
    w.put('place', Q(k0), wind(n, 'canyon', 300, 1500, 1.4, .5) * env(n, (0, 0), (.06, 1), (n / SR - .05, 1), (n / SR, 0))[:, None], -30, 'sky', .3)
    w.put('body', Q(k0 + 1), breath(int(.3 * SR), 'rifle', 'in', 1, .03), -27, 'near'); fx('body', k0 + 8, 'brass-hammer_cock', -17, seat=-.2, room='sky', wet=.3)
    c = B_['contact']
    fx('hits', c, 'brass-shot_buffalo', -8, 0, 1.05, -.3, 'sky', .6); fx('hits', c, 'brass-shot_lever', -9, 0, 1, -.3, 'sky', .5); fx('hits', c + 1, 'brass-glass_break', -11, 1, 1, .2, 'sky'); fx('hits', c + 1, 'dunes-glass_shatter', -12, 0, 1, .3, 'sky')
    b0, b1 = B_['bladesBreak']
    n = Q(b1) - Q(b0)
    w.put('hits', Q(b0), splinter(n, 'blades') * np.linspace(1, .4, n)[:, None] + grains(n, 'blades', np.linspace(260, 40, n), 2500, 11000, .03), -16, 'sky', .6)
    fx('beasts', c + 4, 'brass-queen_roar', -16, 1, 1.35, .3, 'sky', .6, cut=.7)
    l0, l1 = B_['bladePassesLens']
    w.put('moves', Q((l0 + l1) / 2) - int(.16 * SR), whoosh(int(.3 * SR), 'blade', .55, 500, 10000, -1, 2.6), -13, 'sky', .3); w.put('light', Q(l0), bar('glass', 93, 1, 'blade', 0, .8), -19, 'sky', .5)
    # Sky Reach: she glides in; he runs, and is gone from the ground
    i0, i1 = S['in'], S['cameras'][0]
    n = Q(S['leaps']) - Q(i0)
    w.put('place', Q(i0), wind(n, 'crown', 320, 2400, 1.6, .5) * env(n, (0, .5), (n / SR * .6, 1), (n / SR, .5))[:, None], -24, 'sky', .3)
    w.put('moves', Q(i0), whoosh(Q(i1) - Q(i0), 'glide', .85, 90, 1500, 1, 1.4), -15, 'sky', .5); fx('beasts', i0 + 5, 'sky-boss_roar', -17, 1, .6, .25, 'sky', .7, cut=1.0)
    for k, q in enumerate([i1, i1 + 5, S['leaps']]):
        fx('body', q, 'moss-step_stone', -19 + 2 * k, k, 1, .05 * (-1) ** k, 'sky', .3)
    w.put('body', Q(S['leaps']), breath(int(.3 * SR), 'leap', 'in', .9, .05), -24, 'near'); w.put('moves', Q(S['leaps']), whoosh(Q(S['contact']) - Q(S['leaps']), 'up', .4, 300, 4200, 1, 1.4), -18, 'sky', .3)
    c = S['contact']
    fx('moves', c - 5, 'sky-glaive_swing', -14, room='sky')
    for name, lv, rate in (('sky-glaive_hit', -8, 1), ('sky-gale_burst', -9, 1), ('sky-thunder', -11, 1.2), ('sky-fan_hit', -12, 1)):
        fx('hits', c, name, lv, rate=rate, room='sky', wet=.5, cut=1.0)
    fx('beasts', c + 4, 'sky-boss_roar', -15, 0, 1.15, .4, 'sky', .6, cut=.8)
    fx('body', S['lands'], 'sky-land_hard', -17, seat=-.2, room='sky')
    w.put('body', Q(S['lands']), stone(Q(S['skidsTo']) - Q(S['lands']), 'skid', -.2), -22, 'sky', .3)
    # Driftwood: first from behind the teeth, wet and close; then out in front of them
    m0, m1 = D['insideMouth']
    n = Q(m1 + 1) - Q(m0)
    u = np.linspace(0, 1, n)
    w.put('place', Q(m0), (lp(noise(n, 'maw'), 320, 2) * 3 * (np.sin(np.pi * u) ** .7)[:, None] + bp(noise(n, 'maw2'), 200, 900, 1) * (u ** 2)[:, None]) * np.clip((1 - u) * 20, 0, 1)[:, None], -17.5, 'cave', .7)
    fx('beasts', m0 + 2, 'drift-boss_roar', -17, 1, .55, 0, 'cave', .8, low=900, cut=.95)
    for k, q in enumerate([m0 + 5, m0 + 16]):
        fx('body', q, 'drift-bubbles', -21, k, 1.2, .5 * (-1) ** k, 'cave', .8)
    for k, q in enumerate([m0 + 4, m0 + 12, m0 + 20]):
        fx('body', q, 'moss-step_stone', -25 + 2 * k, k, 1.1, 0, 'cave', .7)
    k0, k1 = D['cameras']
    w.put('light', Q(k0 + 2), metal(.5, .7, 'blade up', .8, -.1, 1.6), -20, 'cave', .6); w.put('body', Q(k0 + 4), breath(int(.28 * SR), 'boy', 'in', .7, .05), -25, 'near')
    w.put('body', Q(D['leaps']), step('boy up', 'dirt', 1.1), -18, 'cave', .4); w.put('moves', Q(D['leaps']), whoosh(Q(D['contact']) - Q(D['leaps']), 'boy', .8, 250, 4200, 1, 1.6), -17, 'cave', .4)
    c = D['contact']
    fx('moves', c - 4, 'drift-swing_heavy', -14, room='cave')
    for name, lv, rate in (('drift-hit_crit', -10.5, 1), ('drift-hit_flesh', -11, .9), ('drift-splash_big', -13, .8)):
        fx('hits', c, name, lv, rate=rate, room='cave', wet=.5)
    fx('hits', D['jawShuts'][1] - 1, 'drift-enemy_bite', -11, 0, .6, .3, 'cave'); w.put('hits', Q(D['jawShuts'][1]), pan(click(int(.1 * SR), rng('teeth'), 500, 4500, .01, 1), .3), -14, 'cave', .5)
    fx('body', D['lands'], 'drift-land', -20, seat=-.2, room='cave')
    w.put('hits', Q(D['bossDown']), skin(38, 1, 'fish down', .5, .4, 1, .05, .3), -11, 'cave', .5); fx('hits', D['bossDown'], 'drift-splash_big', -15, 1, .7, .3, 'cave', .6, cut=.8)
    # Mossgate: one small fire in the dark, and something very large that has put all the others out
    i0, i1 = M_['in'], M_['cameras'][0]
    n = Q(M_['contact']) - Q(i0)
    flame = (lp(noise(n, 'torch'), 500) * (1 + .6 * wander(n, 12, rng('torch')))[:, None] + grains(n, 'torch', 40, 1300, 6500, .004)) * env(n, (0, .5), (secs(i1 - i0), .6), (secs(i1 - i0) + .05, 1.3), (n / SR - .3, 1), (n / SR, 1.5))[:, None]
    w.put('place', Q(i0), flame, -27, 'cave', .3); w.put('place', Q(i0), wind(n, 'cold', 110, 600, .8, .4) * env(n, (0, 1), (secs(i1 - i0), .9), (n / SR, .2))[:, None], -26, 'cave', .6)
    for k, q in enumerate([i0 + 2, i0 + 17]):
        fx('hits', q, 'moss-giant_step', -15 + k, k, .65, .25, 'cave', .8)
    fx('beasts', i0 + 7, 'moss-boss_roar', -19, 1, .6, .3, 'cave', .9, low=1500, cut=1.0)
    w.put('body', Q(i1 + 2), breath(int(.4 * SR), 'small', 'in', .6, .06), -25, 'near')
    w.put('body', Q(M_['leaps']), step('small up', 'dirt', .9), -19, 'cave', .4); w.put('moves', Q(M_['leaps']), whoosh(Q(M_['contact']) - Q(M_['leaps']), 'small', .9, 200, 4800, 1, 1.5), -16, 'cave', .4)
    c = M_['contact']
    fx('moves', c - 4, 'moss-swing_staff', -14, room='cave')
    for name, lv, rate in (('moss-ember_burst', -8, 1), ('moss-hit_crit', -8, 1), ('crate-explosion_big', -9, .9), ('moss-fire_ignite', -9, .8), ('moss-beacon_light', -13, 1)):
        fx('hits', c, name, lv + 1.5, rate=rate, room='cave', wet=.6, cut=secs(D['in'] - c + 3))  # gone by the next fight
    fx('beasts', c + 3, 'moss-boss_roar', -15, 0, .9, .3, 'cave', .8, cut=.6); fx('body', M_['lands'], 'moss-land_soft', -19, seat=-.2, room='cave')
    fx('beasts', M_['bossDown'], 'moss-giant_step', -18, 0, .55, .3, 'cave', .8, low=600)  # Old Hush, on his back
    i = Q(M_['hearthLights'] + 3)  # the hearth burns until the next fight
    k = Q(D['in']) - i
    fire = lp(noise(k, 'fire'), 420) * (1 + .5 * wander(k, 11, rng('fire')))[:, None] * 1.5 + grains(k, 'crackle', 45, 1200, 6000, .004)
    w.put('place', i, fire * env(k, (0, 0), (.15, 1), (k / SR - .05, .7), (k / SR, 0))[:, None], -30, 'cave', .5)


def eyes(w):
    f = F['eyes']
    Q = lambda q: at('eyes', q)
    a, z = Q(0), at('scatter', 0)
    n = z - a
    t = np.arange(n) / SR
    g = np.interp(t, [0, secs(18), secs(52), secs(56), secs(f['pupils']), secs(f['pupils'] + 3), secs(f['pupils'] + 12), n / SR - .05, n / SR], [0, .03, .22, 1, 1.1, .08, .12, 1.3, 0])
    w.put('place', a, (lp(noise(n, 'dread'), 80, 3) * 5 + wind(n, 'dread', 130, 600, 1.4, .6)) * g[:, None], -19)
    seat = {g: v[3] for g, v in GOD.items()}
    for k, (q_, i) in enumerate(f['opens'].items()):
        c = Q(i)
        lv = -20 + min(k, 4) * 1.1
        w.put('moves', c - int(.22 * SR), stone(int(.45 * SR), ('lid', k), seat[q_]), lv - 5, 'sky', .5)
        w.put('light', c, bar('bell', MARK[q_], .9, ('eye', k), seat[q_]), lv - 3, 'sky', .6, 'eyes open')
        w.put('light', c, whoosh(int(.5 * SR), ('eye', k), .12, 300, 5500, 0, 1), lv - 3, 'sky', .5)
        w.put('hits', c, skin(52, 1, ('eye', k), 1, .5, 1, .15, seat[q_] * .4, .3), lv)
        name, take, rate, _, (own, ot, orate) = GOD[q_]
        w.put('beasts', c, w.game(own, ot, orate, seat[q_], cut=.9), lv - 7, 'sky', .6)
        w.put('beasts', c + int(.03 * SR), w.game(name, take, rate, seat[q_], cut=.75 if k < 4 else 1.0), lv - 2.5, 'sky', .7)
    c = Q(f['pupils'])  # eight pairs of pupils, shut to a point, at you
    w.put('moves', c - int(.2 * SR), whoosh(int(.24 * SR), 'shut', .86, 600, 9000, 0, 3), -18)
    w.put('hits', c, skin(64, 1, 'shut', .7, .4, 1.4, .9, 0, .2), -15, 'sky', .5, 'pupils close')
    w.put('hits', c, w.game('crate-rail_on', 0, .7), -20, 'sky', .6)
    w.put('body', c + int(.35 * SR), breath(int(.5 * SR), 'eyes', 'in', .95), -26, 'near')


def crowd(w):
    f = F['scatter']
    Q = lambda q: at('scatter', q)
    a, z = Q(0), at('card', 0)
    n = z - a
    t = np.arange(n) / SR
    w.put('place', a, (wind(n, 'dawn', 240, 1300, .9, .5) + grains(n, 'dawn', 120, 2600, 8000, .0022) * .4) * np.interp(t, [0, .3, secs(f['lift']), n / SR - .1, n / SR], [.2, .8, 1.4, 1.6, 0])[:, None], -29)
    w.put('place', a + int(.1 * SR), pan(lark(int(1.6 * SR), 9), .5), -37, 'field', .8)
    hum = play('hum', [(0, 1.4, 62), ], .3, 'crowd', vib=(4, 30, 0))
    w.put('body', a, hum, -36, 'field', .5)
    r = rng('crowd')
    run = lambda i, k, seat, lv: [w.put('body', i + int(j * .205 * SR * r.uniform(.95, 1.05)), step(('cr', k, j), 'dirt' if j % 2 else 'light', .8, seat), lv - j * 1.1, 'field', .3) for j in range(7)]
    c = Q(f['first'])
    run(c, 0, 0, -23)
    w.put('light', c, whoosh(int(.7 * SR), 'first', .25, 400, 5000, 0, 1.5), -23, 'field', .4, 'the first one runs')
    l0, l1 = f['leave']
    for k in range(16):
        s = r.uniform(-.9, .9)
        i = Q(l0 + (l1 - l0) * (k / 16) ** .8)
        run(i, k + 1, s, -29)
        w.put('light', i, pan(whoosh(int(.8 * SR), ('leave', k), .3, 350, 5500, 0, 1.5).mean(1), s), -27 + .2 * k, 'field', .5)
        w.put('light', i, bar('glass', [74, 76, 78, 81, 83, 86, 88, 90][k % 8] + 12, .5, ('lv', k), s, 1.6), -32, 'sky', .6)
    w.put('moves', Q(f['lift']) - int(.2 * SR), whoosh(int(1.9 * SR), 'lift', .5, 120, 3000, 0, 1.6), -20, 'sky', .4)
    for k in range(8):
        w.put('light', Q(f['star'] + k * 1.6), bar('glock', 74 + [0, 2, 4, 7, 9, 12, 14, 16][k], .5, ('star', k), -.8 + k * .23, 2), -29, 'sky', .6)


def card(w):
    Q = lambda q: at('card', q)
    c = Q(F['card']['title'])
    w.put('moves', c - int(.9 * SR), whoosh(int(1.3 * SR), 'title', .69, 160, 7500, 0, 2.6), -16, 'sky', .3)
    w.put('hits', c, drop(int(1.8 * SR), 80, 27), -14, note='the title')
    f = F['card']
    for k in range(40):  # trails of light leave the village, cross into the eight zones and spread
        w.put('light', at('card', f['leave'] + (f['edges'] - f['leave']) * (k / 40) ** 1.5), bar('glass', [74, 78, 81, 86, 90, 93, 98][k * 3 % 7], .5, ('road', k), np.sin(k * 2.4), 1.4), -33, 'sky', .6)
    w.put('light', at('card', f['cross']) - int(.4 * SR), whoosh(int(1.6 * SR), 'cross', .3, 300, 5000, 0, 1.5), -24, 'sky', .4)
    n = N - c
    w.put('place', c, wind(n, 'end', 260, 1400, .6, .5) * env(n, (0, 0), (2.5, .2), (4.0, 1), (n / SR - .5, .8), (n / SR, 0))[:, None], -37)
    w.put('body', c + int(5.25 * SR), breath(int(.6 * SR), 'last', 'out', 1), -40, 'near')


def opening(w):
    """a rider half through a border, at a sixteenth of the speed: a cold night on the left, a hot day on the right. The
    line lets go of him, the clock runs up to speed, he passes, and the wall opens white"""
    f = F['open']
    Q = lambda q: at('open', q)
    n, free = Q(90), f['free']
    t = np.arange(n) / SR
    for s, key, low, high, lv in ((-.85, 'cold', 420, 2600, -27), (.85, 'hot', 150, 1100, -26)):
        x = wind(n, key, low, high, .8, .5).mean(1)
        if s > 0:
            x = x + grains(n, 'sand0', 160, 2000, 7000, .003).mean(1) * .5
        w.put('place', 0, pan(x * np.interp(t, [0, secs(free), n / SR - .02, n / SR], [1, 1, 1.5, 0]), s), lv)
    m = Q(free)  # the line itself: there at the first sample, gone between two
    u = np.arange(m) / SR
    r = rng('line')
    hum = sum(np.sin(2 * np.pi * hz(50) * k * u + 1.2 * wander(m, 2, r)) / k ** .8 for k in (1, 2, 3, 5, 8)) * (1 + .15 * np.sin(2 * np.pi * 50 * u))
    hum = pan(np.tanh(hum * .6), 0) * .5 + hp(noise(m, 'line'), 3000) * (.10 + .10 * np.clip(wander(m, 18, r), 0, 2))[:, None]
    w.put('light', 0, hum * np.clip((m - np.arange(m)) / (.006 * SR), 0, 1)[:, None], -24, 'sky', .3)
    for k, (a, z) in enumerate(f['crosses'].values()):  # it spits a little more while it goes over him
        k0 = Q(z) - Q(a)
        w.put('light', Q(a), grains(k0, ('cross', k), 140, 2200, 9000, .012) * np.sin(np.pi * np.linspace(.04, 1, k0))[:, None] ** .6, -30, 'sky', .4)
    w.put('light', Q(free), bar('glass', 98, .9, 'free', 0, 2) * .7, -22, 'sky', .7, 'the line lets go')
    w.put('light', Q(free), pan(click(int(.1 * SR), rng('free'), 1800, 10000, .004, 1), 0), -20, 'sky', .4)
    w.put('hits', 0, drop(int(1.6 * SR), 85, 28), -15, note='frame 0')
    w.put('body', Q(14), w.game('brass-hoof', 0, .22, .3, low=900), -21, 'sky', .5)  # one hoof, stretched
    w.put('beasts', Q(30), w.game('brass-snort', 0, .28, .3, low=1500, cut=1.3), -22, 'sky', .5)
    for k, q in enumerate(f['hooves']):
        v = np.clip((q - f['quickens'][0]) / 10, 0, 1)
        w.put('body', Q(q), w.game('brass-hoof', (k * 3 + 1) % 10, .75 + .25 * v, .1 + .8 * np.clip((q - 80) / 5, 0, 1)), -12 + 4 * v - 4 * max(0, q - 84) / 2, 'field', .2, 'hoof, gathering' if k < 5 else None)
    c = Q(f['passes'])
    w.put('moves', c - int(.4 * SR), whoosh(int(.62 * SR), 'rider', .64, 160, 5000, 1, 2.2), -17, 'sky', .2)
    a, z = (Q(q) for q in f['wall'])
    w.put('light', a, whoosh(int((z - a) * 1.08), 'wall', .92, 400, 10000, 0, 2), -15, 'sky', .25)
    for k, g in enumerate([74, 81, 86, 90, 93, 98]):
        w.put('light', a + int(k * (z - a) / 7), bar('glass', g, .6, ('wall', k), 0, 1), -25 + k, 'sky', .4)


SCENES = [opening, earth, puddle, fall, waking, village, gods, grid, to_pine, to_brasscap, to_driftwood, to_mossgate, played, blows, eyes, crowd, card]


def build(kit, out):
    w = World(kit)
    for s in SCENES:
        s(w)
    bus = w.done()
    for name in ('place', 'body', 'hits', 'moves', 'beasts', 'light', 'quiet'):  # every group, used or not: mix.py reads them all, and must never read an old one
        bus.setdefault(name, np.zeros((N, 2)))
    for name, x in bus.items():
        x.astype(np.float32).tofile(Path(out) / f'world-{name}.f32')
    (Path(out) / 'events.json').write_text(json.dumps(sorted(w.events, key=lambda e: e[1])))
    return {k: round(loud(x), 1) for k, x in w.bus.items()}


if __name__ == '__main__':
    print(build(sys.argv[1], sys.argv[2]))
