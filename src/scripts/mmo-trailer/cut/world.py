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
from score import F, MARKS, N, START, TIME, after, loud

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
    elif kind == 'light':  # the spirit hardly weighs anything
        x = thud * .25 + bp(r.normal(0, 1, n), 700, 3500, 1) * np.exp(-t / .03) * np.clip(t / .004, 0, 1) * .5
    else:
        x = thud + click(n, r, 300, 2600, .018, .9) + bp(r.normal(0, 1, n), 1500, 6000, 1) * np.exp(-((t - .035) / .02) ** 2) * .35
    return pan(soft(x, .3), seat + r.normal(0, .05))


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
    w.put('hits', i, deep, -11.5, note=f'border {key}')
    w.put('hits', i, splinter(int(.5 * SR), 'crossing') * .85 + pan(click(int(.5 * SR), rng('crossing'), 900, 12000, .012, 1.5), 0), -11, 'sky', .45)
    for q, lv, s in ((12, -14, 0), (19, -17, -.5), (24, -16, .5), (36, -20, 0)):
        w.put('light', i, bar('bell' if q < 30 else 'glass', m + q, 1, ('crossing', q), s), lv, 'sky', .6)
    w.put('light', i, grains(n, 'crossing', np.interp(u, [0, .12, 1.5], [420, 200, 0]), 2500, 11000, .014) * np.exp(-u / .22)[:, None], -20, 'sky', .5)
    for name, take, rate, lv in colour:
        w.put('hits', i, w.game(name, take, rate, cut=1.6), lv, 'sky', .35)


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
    w.put('body', at('waking', f['formed'] + 27), breath(int(.8 * SR), 'wake2', 'out', .95), -37, 'near')
    w.put('light', at('waking', f['hands']), bar('celesta', 90, .4, 'h'), -36, 'sky', .7)
    r0, r1 = f['rise']
    m = int(secs(r1 - r0 + 8) * SR)
    w.put('body', at('waking', r0), bp(noise(m, 'stand'), 1600, 7500, 1) * (np.sin(np.pi * np.linspace(0, 1, m)) ** 1.5 * (1 + .5 * wander(m, 14, rng('st'))))[:, None], -31, 'field', .2)
    w.put('light', at('waking', f['eyes'] - 6), whoosh(int(.5 * SR), 'look', .45, 500, 4500, 0), -33, 'sky', .5)


def village(w):
    a = at('walk-in', 0)
    for k, f in enumerate(F['walk-in']['steps']):
        w.put('body', at('walk-in', f), step(('w', k), 'light', .6, .1 * (-1) ** k + .1), -33, 'field', .2)
        w.put('light', at('walk-in', f), bar('glass', [86, 93, 90, 88, 93, 86, 95][k % 7], .4, ('ws', k), .15, 1), -41, 'field', .5)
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
    n = at('border-1', 0) - a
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
    w.put('light', at('grid', b0), play('hum', [(0, secs(b1 - b0) + .5, 69 + 12)], .4, 'ahead', [(0, 0), (.8, 1), (1, .3)]), -33, 'sky', .9)
    w.put('beasts', at('grid', f['sun'][0]), pan(lark(int(secs(f['sun'][1] - f['sun'][0] + 8) * SR), 9), -.4), -34, 'field', .7)  # down again, in the sun
    r0, r1 = f['race']
    w.put('light', at('grid', r0), whoosh(int(secs(r1 - r0) * SR), 'race', .4, 400, 6000, 0, 1.4), -26, 'sky', .5)
    w.put('moves', a + int((quick - 1.0) * SR), whoosh(int(1.9 * SR), 'dive', .53, 120, 5200, 0, 2.4), -16, 'sky', .3)
    for k, q in enumerate(f['near']):
        m = int(.55 * SR)
        w.put('moves', at('grid', q) - int(.5 * m), whoosh(m, ('near', k), .5, 200, 6000, [1, -1][k % 2], 3), [-20, -15][k % 2], 'sky', .3)


COLOUR = dict(  # what each world puts on the crossing
    pine=[('pine-treant_groan', 0, 1.5, -17), ('pine-footstep_ground', 3, .8, -13)], crate=[('crate-hit_metal_heavy', 1, .9, -13), ('crate-rail_on', 0, 1, -16)],
    dunes=[('dunes-glass_shatter', 1, .8, -14), ('dunes-sand_pour', 0, 1.2, -18)], brass=[('brass-train_bell', 0, .9, -14), ('brass-steam_burst', 0, 1, -18)],
    sky=[('sky-gale_burst', 0, 1, -13), ('sky-chain_break', 0, 1.4, -18)], drift=[('drift-splash_big', 0, 1, -13), ('drift-tide_rush', 0, 1, -17)],
    nalati=[('nalati-hoof_dirt', 2, .7, -13), ('nalati-neigh', 0, 1, -17)], moss=[('moss-beacon_light', 0, 1, -14), ('moss-spirit_coo', 0, 1, -18)])


def border_one(w):
    f = F['border-1']
    a = at('border-1', 0)
    left, right = f['left'], f['right']
    feet = sorted([(x, -1) for x in left] + [(x, 1) for x in right])
    r = rng('b1')
    for k, (q, s) in enumerate(feet):
        i = at('border-1', q)
        heavy = q >= f['through']
        if heavy:
            g = np.zeros((int(.4 * SR), 2))
            for y, e in ((w.game('pine-footstep_ground', k % 8, 1 + .06 * np.sin(k * 2.1), .14 * s), 1.0), (step(('b', k), 'dirt', 1.3, .14 * s), .7)):
                g[:min(len(y), len(g))] += (y * db(-12 - crest(y)) * e)[:len(g)]
            w.put('body', i, g, -16 + (2.5 if q == f['through'] else 0) + r.uniform(-1, 1), 'wood', .4, 'footfall')
        else:
            slow = f['slow'][0] <= q < f['slow'][1]
            x = step(('b', k), 'dirt', .85, .12 * s) + step(('bg', k), 'light', .6, .12 * s) * .5
            w.put('body', i, glide(x, np.full(int(len(x) / .6) - 2, .6)) if slow else x, -22 + r.uniform(-1, 1) - (1 if slow else 0), 'field', .25, 'footfall')
            w.put('light', i, bar('glass', [86, 88, 93, 90][k % 4], .4, ('bl', k), .2 * s, .9), -35, 'field', .4)
    n = int(secs(f['slow'][0]) * SR)
    w.put('place', a, wind(n + SR, 'run', 300, 1800, 2.5, .5) * env(n + SR, (0, .6), (n / SR, 1), (n / SR + .5, 0))[:, None], -27)
    for k, q in enumerate([8, 30, 52, 74]):
        w.put('body', at('border-1', q), breath(int(.26 * SR), ('rb', k), 'in' if k % 2 else 'out', .95), -31)
    g0, g1 = f['forms']
    m = int(secs(g1 - g0) * SR)
    w.put('light', at('border-1', g0), grains(m, 'forms', 60 + 200 * np.sin(np.pi * np.linspace(0, 1, m)), 1800, 9000, .025) * np.sin(np.pi * np.linspace(.05, 1, m))[:, None] ** .7, -27, 'sky', .5)
    w.put('body', at('border-1', f['full'][0]), w.game('nalati-cloth', 0, 1, 0, high=200, cut=.8, whole=True), -27)
    w.put('body', at('border-1', f['full'][0] + 5), w.game('nalati-tack_jingle', 0, .9), -30)
    s0, s1 = (at('border-1', q) for q in f['slow'])  # time slows: a heart, and the wall's own note
    for k, u in enumerate([0, .16, .52, .68]):
        w.put('body', s0 + int((.12 + u * 1.1) * SR * .9), skin(46, .9, ('heart', k), .5, .3, 1.6, .02, 0, .12), -19 - 2 * (k % 2))
    x, i = curtain(at('border-1', f['touch']), at('border-1', f['half']), at('border-1', f['through']), MARK['pine'], 'pine')
    w.put('light', i, x, -18, 'sky', .5)
    crossing(w, at('border-1', f['through']), MARK['pine'], 'pine', COLOUR['pine'])
    w.put('moves', s1 - int(1.45 * SR), whoosh(int(1.7 * SR), 'b1', .62, 150, 6500, -1, 2.6), -16, 'sky', .3)
    k0, k1 = f['sinks']
    m = int(secs(k1 - k0) * SR)
    w.put('light', at('border-1', k0), grains(m, 'sinks', np.linspace(160, 10, m), 1500, 6000, .03) * np.linspace(1, .2, m)[:, None], -33, 'wood', .5)
    n = at('lap', 12) - at('border-1', f['half'])
    wood = wind(n, 'pines', 180, 900, .9, .5) + grains(n, 'needles', 160, 2500, 7000, .003) * .4
    w.put('place', at('border-1', f['half']), wood * env(n, (0, 0), (.3, 1), (n / SR - .4, 1), (n / SR, 0))[:, None], -26, 'wood', .4)
    w.put('beasts', at('border-1', 150), w.game('pine-owl_screech', 0, .8, .6, cut=.9), -32, 'wood', 1.2)
    w.put('body', at('border-1', 158), w.game('pine-treant_groan', 0, 1.2, -.5, cut=1.1), -29, 'wood', .8)


def lap(w):
    f = F['lap']
    L = lambda q: at('lap', q)
    for z, (q0, q1, q2) in f['borders'].items():  # the one sound, a step higher each time
        x, i = curtain(L(q0), L(q1), L(q2), MARK[z], z)
        w.put('light', i, x, -18, 'sky', .45)
        # the band comes in on the beat; this is never more than a frame after the body
        crossing(w, L(min(q1 + 1, max(q1, round((START['lap'] + q1) / 18) * 18 - START['lap']))), MARK[z], z, COLOUR[z])

    for k, (a, z) in enumerate(f['drawn']):  # the old world is drawn away behind the body, like a curtain, right to left
        n = int((L(z) - L(a)) / .88)
        cloth = whoosh(n, ('drawn', k), .88, 700, 8500, -1, 1.7)
        w.put('moves', L(a), cloth * (1 + .5 * wander(n, 28, rng('cloth', k)))[:, None], -17, 'sky', .3)
    w.put('moves', L(f['roofs']) - int(.3 * SR), whoosh(int(.5 * SR), 'roofs', .6, 180, 4500, 1, 2.6), -16, 'arena', .4)
    c0, c1 = (L(q) for q in f['carve'])
    spray = bp(noise(c1 - c0, 'carve'), 1400, 8500, 1) * (np.sin(np.pi * np.linspace(0, 1, c1 - c0) ** .6) ** .7 * (1 + .6 * wander(c1 - c0, 22, rng('carve'))))[:, None]
    w.put('moves', c0, spray, -16.5, 'field', .2)

    def place(a, z, x, lv, room='near', wet=.3):
        n = L(z) - L(a)
        w.put('place', L(a), x[:n] * env(n, (0, 0), (.25, 1), (n / SR - .3, 1), (n / SR, 0))[:, None], lv, room, wet)
    length = lambda a, z: L(z) - L(a)
    # Pine Hollow's last foot
    for q in f['pineFeet']:
        w.put('body', L(q), w.game('pine-footstep_ground', 3), -22, 'wood', .4)
    # Cratefall: the wire
    q0, q1 = f['wire']
    n = length(q0, q1)
    v = np.linspace(.8, 1.15, n)
    sing = sum(np.sin(2 * np.pi * np.cumsum(v * q) / SR + k) * g for k, (q, g) in enumerate([(412, .5), (1236, .6), (2060, .35), (2890, .3), (4120, .15)])) * (1 + .35 * wander(n, 60, rng('wire')))
    place(q0, q1 + 4, np.pad(pan(sing, 0) * .25 + bp(noise(n, 'wire'), 2500, 9500, 1) * .7, ((0, length(0, 5)), (0, 0))), -24, 'arena', .3)
    w.put('hits', L(q0), w.game('crate-grapple_hit', 0), -16, 'arena', .4, 'the hook takes the wire')
    w.put('hits', L(q0), w.game('crate-zip_start', 0), -17, 'arena', .3)
    for k, q in enumerate([q0 + 1, q0 + 14, q0 + 33]):
        w.put('hits', L(q), w.game('crate-sparks', k % 2, 1 + .1 * k, .4 * (-1) ** k), -23, 'arena', .3)
    w.put('beasts', L(26), w.game('crate-titan_step', 0, 1, .6), -22, 'arena', .6)
    w.put('hits', L(44), w.game('crate-sentry_zap', 0, 1, -.6), -24, 'arena', .6)
    # Signal Dunes: boots into sand, and down
    q0, q1 = f['sand']
    w.put('hits', L(q0), w.game('dunes-land_soft', 0), -19, note='boots hit the sand')
    w.put('moves', L(q0), w.game('dunes-slide_start', 0), -18)
    n = length(q0, q1)
    sand = w.game('dunes-slide_loop', 0)
    sand = np.concatenate([sand[:int(1.6 * SR)], w.game('dunes-sand_pour', 1, 1.15)])[:n]
    sand = np.pad(sand, ((0, n - len(sand)), (0, 0))) + bp(noise(n, 'sand'), 900, 6500, 1) * (.05 * (1 + .6 * wander(n, 9, rng('sand'))))[:, None]
    place(q0, q1, sand, -21)
    w.put('moves', L(104), w.game('dunes-sand_gust', 0, 1, -.5), -23)
    # Brasscap: a horse, each hoof where it falls
    for k, q in enumerate(f['brassHooves']):
        w.put('body', L(q), w.game('brass-hoof', k * 7 % 10, 1 + .07 * np.sin(k * 2.3), .16 * (-1) ** k), (-20 if q < 153 else -10) - 1.5 * (k % 4 in (1, 3)), 'field', .25, 'hoof' if q >= 153 else None)
    for k, q in enumerate(f['brassHooves']):  # iron on dry ground: the edge that gets through a band
        w.put('body', L(q), pan(click(int(.08 * SR), rng('shoe', k), 1300, 6500, .005, 1) + skin(210, .7, ('shoe', k), .1, .2, 1, .4, 0, .03)[:int(.08 * SR), 0] * .6, .16 * (-1) ** k), -13 if q >= 153 else -24, 'field', .15)
    w.put('beasts', L(163), w.game('brass-snort', 0), -23)
    w.put('body', L(171), w.game('nalati-tack_jingle', 1), -28)
    w.put('moves', L(176), w.game('brass-whistle', 0, 1, .7, cut=1.3), -25, 'sky', .9)
    # the last stride is a leap: both hind feet at once, heavier than any step, and then no hoof at all
    w.put('body', L(f['pushOff']), w.game('brass-hoof', 3, .72), -9, 'field', .3, 'the horse leaps')
    w.put('body', L(f['pushOff']), skin(95, .9, 'push', .25, .4, 1, .4) + click(int(.25 * SR), rng('push'), 900, 5000, .008, 1)[:, None], -13, 'field', .25)
    w.put('moves', L(f['pushOff']), whoosh(L(f['borders']['sky'][1]) - L(f['pushOff']), 'leap', .5, 200, 2400, 1, 1.6), -23, 'field', .3)
    place(149, 220, wind(length(149, 220), 'mesa', 260, 1500, 1.5), -31)
    # Sky Reach: she falls, the board, the whale, and time slows
    w.put('moves', L(f['dive']), w.game('sky-dive_start', 0), -17, 'sky', .4)
    a0, a1, a2 = f['air']  # lines of air tear past her, hardest in the middle
    w.put('moves', L(a0), whoosh(length(a0, a2), 'air', (a1 - a0) / (a2 - a0), 500, 7500, -1, 1.8), -17, 'sky', .3)
    n = length(217, 290)
    place(217, 290, wind(n, 'dive', 300, 2600, 3, .4) * np.interp(np.arange(n), [0, length(217, 250), length(217, 258), length(217, 272), n], [.7, 1.3, .5, .4, .3])[:, None], -19)
    w.put('hits', L(f['boardCaught']), skin(150, .9, 'board', .4, .3, 1, .5) + click(int(.4 * SR), rng('board'), 900, 6000, .008, .8)[:, None], -15, 'sky', .3, 'the board is caught')
    w.put('hits', L(f['boardCaught']) - int(.05 * SR), w.game('sky-catch', 0), -15, 'sky', .4)
    m = L(f['boardCaught']) - L(f['boardSeen'])
    w.put('moves', L(f['boardSeen']), whoosh(int(m * 1.4), 'board', .7, 250, 6500, 1, 2), -18, 'sky', .3)
    w.put('moves', L(f['boardCaught'] + 2), w.game('sky-board_boost', 0), -18, 'sky', .4)
    x = w.game('sky-whale_song', 1, 1.25, .2, cut=2.2)
    w.put('beasts', L(f['whale']) - int(.75 * SR), x, -18, 'sky', .7)
    # Driftwood: through the sea and out again
    w.put('beasts', L(289), w.game('drift-manta_call', 0, 1), -22, 'sky', .4)
    c, o = L(f['seaCloses']), L(f['seaOpens'])
    w.put('hits', L(f['seaMeets']), w.game('drift-splash_big', 0), -15, note='into the sea')
    w.put('hits', c, w.game('drift-dive', 0), -16)
    n = o - c
    under = lp(noise(n, 'under'), 260, 2) * 2 * (1 + .4 * wander(n, 2.2, rng('un')))[:, None] + grains(n, 'fizz', np.interp(np.arange(n), [0, .3 * SR, n], [260, 30, 60]), 500, 2200, .02) * .7
    w.put('place', c, under * env(n, (0, 1), (n / SR - .05, 1), (n / SR, 0))[:, None], -21)
    for k, q in enumerate([8, 19, 31]):
        w.put('body', c + at('open', q), w.game('drift-bubbles', k, 1, .5 * (-1) ** k), -24)
    w.put('beasts', c + at('open', 12), w.game('drift-manta_call', 1, .75, .3, low=1400), -21, 'cave', .6)
    w.put('hits', o, w.game('drift-surface', 0), -16, note='out of the sea')
    w.put('hits', L(f['mantaClear']), w.game('drift-splash_big', 1, 1.1), -16)
    w.put('body', L(f['mantaClear']), grains(int(.9 * SR), 'spray', np.linspace(500, 30, int(.9 * SR)), 1500, 8000, .006), -24)
    # Nalati: one horse in front, and all the others
    h0, h1 = f['herd']
    n = length(h0, h1)
    r = rng('herd')
    mass = np.zeros((n + SR, 2))
    hooves = [w.game('nalati-hoof_grass', k, 1, low=900) for k in range(10)] + [w.game('nalati-hoof_dirt', k) for k in range(6)]
    for k in range(int(n / SR * 42)):
        y = hooves[r.integers(0, 16)]
        i = int(r.uniform(0, n))
        s = r.uniform(-.9, .9)
        g = r.uniform(.15, .8)
        mass[i:i + len(y)] += (y * np.array([1 - s * .7, 1 + s * .7]) * g)[:len(mass) - i]
    w.put('body', L(h0), (mass[:n] + lp(noise(n, 'dust'), 110) * .02) * env(n, (0, .1), (.4, 1), (n / SR - .5, 1), (n / SR, 0))[:, None], -17.5, 'field', .25)
    w.put('body', L(f['nalatiLands']), w.game('nalati-hoof_dirt', 0, .85), -14, 'field', .25, 'the horse lands')
    for k, q in enumerate(f['nalatiLead']):  # a gallop is four beats and a gap; the leading foot comes last
        for j, (b, g) in enumerate([(-7, -4), (-5, -3), (-2.5, -2), (0, 0)]):
            w.put('body', L(q + b), w.game('nalati-hoof_grass', (k * 4 + j) % 10, 1 + .08 * np.sin(k * 5 + j * 1.7), .12 * (-1) ** j), -14.5 + g, 'field', .25, 'hoof' if j == 3 else None)
    w.put('beasts', L(369), w.game('nalati-neigh', 0, 1, -.2), -19, 'field', .5)
    w.put('beasts', L(398), w.game('nalati-neigh', 1, 1.1, .7), -26, 'field', .8)
    # Mossgate: a boar that bounces
    for k, q in enumerate(f['boar']):
        x = w.game('moss-barrel_bump', k % 2, 1.1 + .05 * (k % 3))
        y = w.game('moss-step_grass', k % 8)
        w.put('body', L(q), x, -15.5, 'field', .2, 'the boar lands')
        w.put('body', L(q), y, -22, 'field', .2)
    w.put('beasts', L(443), w.game('moss-boar_squeal', 0), -18, 'field', .3)
    for k, q in enumerate([463, 484]):
        w.put('beasts', L(q), w.game('moss-boar_snort', k), -21, 'field', .3)
    place(430, 504, wind(length(430, 504), 'moss', 320, 1800, 1.5), -33)


def still(w):
    """the music is gone: wind, a small rider getting her breath back, and something goes over"""
    f = F['breath']
    B_ = lambda q: at('breath', q)
    n = at('play', 0) - B_(0)
    t = np.arange(n) / SR
    s0, s1 = (secs(q) for q in f['shadow'])
    x = wind(n, 'after', 260, 1300, .8, .55) + grains(n, 'after', 180, 2600, 8500, .0022) * .5
    w.put('place', B_(0), x * np.interp(t, [0, .5, s0, s1, n / SR], [.5, 1, 1, .45, .3])[:, None], -33)
    w.put('place', B_(2), pan(lark(int(secs(f['shadow'][0] + 4) * SR), 4), -.5), -40, 'field', .8)  # the birds stop first
    w.put('body', B_(f['boarLast']), w.game('moss-barrel_bump', 0, 1), -26, 'field', .3)
    w.put('body', B_(f['boarLast']), w.game('moss-step_grass', 2), -29, 'field', .3)
    for k, q in enumerate([14, 19, f['stands']]):
        w.put('body', B_(q), w.game('moss-step_grass', 3 + k), -32 - k, 'field', .3)
    i = B_(2)
    for k, (d, lv) in enumerate([(.30, -26), (.36, -27), (.36, -28.5), (.42, -29), (.46, -31), (.6, -33)]):
        w.put('body', i, breath(int(d * SR), ('hero', k), 'in' if k % 2 == 0 else 'out', .85, .03 if k % 2 else 0), lv, 'near')
        i += int(d * SR * 1.08)
    g0, g1 = (secs(q) for q in f['wind'])  # the wind gets up before it
    w.put('place', B_(f['wind'][0]), wind(n - int(g0 * SR), 'gust', 220, 1900, 1.8, .4) * env(n - int(g0 * SR), (0, 0), (g1 - g0, 1), (n / SR - g0 - .1, .7), (n / SR - g0, 0))[:, None], -27, 'field', .2)
    w.put('beasts', B_(f['shies'][0] - 8), w.game('moss-boar_snort', 2), -28, 'field', .3)
    for k, q in enumerate(f['shies']):  # the boar shies, two hops
        w.put('body', B_(q), w.game('moss-barrel_bump', k % 2, 1.1), -25 - k, 'field', .3, 'the boar shies')
        w.put('body', B_(q), w.game('moss-step_grass', 5 + k), -27, 'field', .3)
    q0, q1 = B_(f['shadow'][0]), B_(f['shadow'][1])
    m = at('play', 0) - q0
    u = np.linspace(0, 1, m)
    low = (lp(noise(m, 'shadow'), 85, 3) * 4 + bp(noise(m, 'shadow2'), 70, 300, 1) * .6) * (1 + .5 * np.sin(2 * np.pi * u * 2.2 - 1))[:, None]
    w.put('moves', q0, low * (u ** 1.8 * np.clip((1 - u) * 30, 0, 1))[:, None], -17)
    w.put('moves', B_(f['over']) - int(1.05 * SR), whoosh(int(1.5 * SR), 'wing', .7, 60, 700, 1, 1.8), -22, 'sky', .5)
    w.put('beasts', B_(50), w.game('sky-whale_song', 0, .42, .3, cut=1.5), -23, 'sky', .9)


def blows(w):
    f = F['blows']
    Q = lambda q: at('blows', q)
    for k, z in enumerate(NAMES):  # the swing is heard from when the weapon moves to when it lands
        s, c = f[z]
        n = int(secs(max(8, (c - s) / .86) if z != 'brass' else 8) * SR)
        lv = -16 + .5 * k
        w.put('moves', Q(c) - int(n * .86), whoosh(n, ('blow', z), .86, 160, 5200, 1, 2.2), lv - 3)
        w.put('hits', Q(c), boom(.95, ('blow', z), 44 - k, 1.1), -15.5 + .65 * k + 1.2 * (k == 7), note=f'blow {z}')
        w.put('hits', Q(c), click(int(.12 * SR), rng('crack', z), 1500, 9000, .012, 1), -16 + .65 * k)
    hit = lambda q, name, lv, take=0, rate=1.0, seat=.2, room='arena', wet=.4, **o: w.put('hits', Q(q), w.game(name, take, rate, seat, **o), lv - 3 * (1 - min(1, max(0, (q - 30) / 300))), room, wet)  # they build
    for k, c in enumerate(f['cuts'][1:]):  # the body changes at every cut: the crossing's bell, small
        w.put('light', Q(c + 2), bar('bell', MARKS[k + 1] + 24, .7, ('cut', k), .4 * (-1) ** k), -23, 'sky', .6)
        w.put('light', Q(c - 3), grains(int(.35 * SR), ('cut', k), 260, 2500, 10000, .014) * np.linspace(1, 0, int(.35 * SR))[:, None], -24, 'sky', .5)
    cry = lambda q, name, lv, take=0, rate=1.0, seat=.35, room='arena', wet=.5, **o: w.put('beasts', Q(q), w.game(name, take, rate, seat, **o), lv, room, wet)
    p, c, d, b, s, t, n, m = (f[z][1] for z in NAMES)
    hit(f['pine'][0] - 6, 'pine-lever_cycle', -21, seat=-.4, room='wood'); hit(p, 'pine-lever_fire', -10, seat=-.4, room='wood', wet=.6); hit(p, 'brass-shot_buffalo', -13, seat=-.2, room='wood'); hit(p + 1, 'pine-impact_crit', -15, seat=.4, room='wood')
    cry(p + 3, 'pine-boss_roar', -17, 0, 1.15, room='wood', cut=.95); cry(p + 4, 'nalati-horse_rear', -20, 0, .7, room='wood', cut=.8)
    hit(f['crate'][0], 'crate-swing_heavy', -19, seat=-.2); hit(c, 'crate-hit_metal_heavy', -11); hit(c, 'crate-explosion_big', -13); hit(c, 'crate-sentry_zap', -15); hit(c + 2, 'crate-sparks', -19, 1); w.put('hits', Q(c), metal(1.4, 1, 'titan', 1.6, .2), -14, 'arena', .5); cry(c + 5, 'crate-titan_roar', -19, 0, 1.25, cut=.85)
    hit(f['dunes'][0], 'dunes-swing_maul', -18, seat=-.2); hit(d, 'dunes-golem_shatter', -11); hit(d, 'dunes-rock_break', -13); hit(d + 1, 'dunes-glass_shatter', -14, 1); hit(d + 3, 'dunes-boss_core_break', -17, cut=1.0); cry(d + 7, 'dunes-boss_groan', -20, 1, 1.8, cut=.8)
    hit(f['levelled'], 'brass-hammer_cock', -22, seat=-.4); hit(b, 'brass-shot_lever', -10, seat=-.3, room='sky', wet=.4); hit(b, 'brass-shot_buffalo', -12, rate=1.1, seat=-.2, room='sky'); hit(b + 1, 'brass-glass_break', -14, 1); hit(b + 1, 'brass-ricochet', -20, seat=.6); cry(b + 2, 'brass-queen_roar', -17, 1, 1.5, room='sky', cut=.8)
    hit(s - 7, 'sky-gale_draw', -20, seat=-.2, room='sky'); hit(s, 'sky-gale_burst', -10, room='sky'); hit(s, 'sky-fan_hit', -12, room='sky'); hit(s, 'sky-thunder', -14, rate=1.2, room='sky', cut=1.0); hit(s + 4, 'sky-chain_break', -17, seat=.5, room='sky'); cry(s + 5, 'sky-boss_roar', -18, 0, 1.2, room='sky', cut=.9)
    hit(f['drift'][0], 'drift-swing_heavy', -18, seat=-.2, room='cave'); hit(t, 'drift-hit_crit', -10, room='cave'); hit(t, 'drift-hit_flesh', -12, room='cave'); hit(t, 'drift-splash_big', -14, 0, .8, room='cave'); cry(t + 3, 'drift-boss_roar', -16, 0, 1.2, room='cave', cut=1.0)
    hit(f['nalati'][0], 'nalati-swing_heavy', -18, seat=-.2, room='sky'); hit(n, 'nalati-parry', -10, room='sky'); hit(n, 'nalati-parry', -12, 1, .85, room='sky'); hit(n, 'nalati-hit_armor', -14, room='sky'); w.put('hits', Q(n), metal(.6, 1, 'sabre', 1.4, .1, 1.4), -13, 'sky', .5); cry(n + 2, 'nalati-horse_rear', -18, 0, 1.05, room='sky', cut=.8)
    hit(f['moss'][0], 'moss-swing_staff', -17, seat=-.3, room='cave'); hit(m, 'moss-ember_burst', -10, room='cave', wet=.6); hit(m, 'moss-hit_crit', -10, room='cave', wet=.6); hit(m, 'crate-explosion', -11, rate=.8, room='cave', wet=.6); hit(m, 'moss-fire_ignite', -11, rate=.8, seat=-.1, room='cave')
    w.put('hits', Q(m), w.game('moss-beacon_light', 0, 1), -17, 'cave', .5)
    # before the long ones: what is coming, out of the dark, until the weapon moves
    for k, u in enumerate([0, .16, .24, .42, .52, .58, .72, .79, .84, .93, .98]):  # the King, at a gallop, nearer
        w.put('body', Q(f['gallop'][0] + u * (f['gallop'][1] - f['gallop'][0])), w.game('nalati-hoof_dirt', k % 6, .72, .5 - .4 * u), -27 + 12 * u, 'wood', .5)
    hit(f['leaps']['pine'] - 1, 'pine-treant_groan', -23, 1, 1.4, .3, 'wood', cut=.5)
    q0, q1 = f['climbs']  # the Titan, out of the floor: iron dragged over stone, and a hand down
    w.put('moves', Q(q0), stone(Q(q1) - Q(q0), 'titan', .3), -20, 'arena', .5); hit(q0 + 5, 'crate-titan_step', -19, 0, .9, .3)
    w.put('moves', Q(f['cuts'][2]), stone(Q(f['leaps']['dunes'] + 4) - Q(f['cuts'][2]), 'sleeper', .3), -20, 'arena', .6); cry(f['cuts'][2] + 2, 'dunes-boss_groan', -21, 0, .8, cut=.9)
    cry(f['cuts'][4] + 2, 'sky-boss_roar', -22, 1, .55, .5, 'sky', cut=.95)
    w.put('moves', Q(f['cuts'][4]), whoosh(Q(f['leaps']['sky']) - Q(f['cuts'][4]), 'zephra', .8, 120, 1600, 1, 1.5), -20, 'sky', .4)
    j0, j1, shut = f['jaw']
    w.put('moves', Q(f['cuts'][5]), whoosh(Q(j1) - Q(f['cuts'][5]), 'hunger', .85, 90, 1100, -1, 1.5), -19, 'cave', .5); cry(j0, 'drift-boss_roar', -19, 1, .6, .3, 'cave', cut=.5)
    hit(shut, 'drift-enemy_bite', -15, 0, .6, .3, 'cave')
    h0, h1 = f['khan']
    for k, u in enumerate([0, .2, .3, .5, .7, .8, 1]):  # the Khan, two strides and a bit
        w.put('body', Q(h0 + u * (h1 - h0)), w.game('nalati-hoof_grass', k, .85, .5 - .4 * u), -24 + 8 * u, 'sky', .35)
    GROUND = dict(pine=('pine-footstep_ground', 8), crate=('moss-step_stone', 4), dunes=('dunes-step_sand', 4), brass=('moss-step_stone', 4), sky=('moss-step_stone', 4), drift=('moss-step_stone', 4), nalati=('moss-step_grass', 8), moss=('moss-step_stone', 4))
    for z in NAMES:  # the hero, one path each time: down, run, up, strike, down, and off again. Every world has its own ground
        g, many = GROUND[z]
        foot = lambda q, lv, heavy: (w.put('body', Q(q), w.game(g, int(q) % many, 1.1 - .15 * heavy, -.3), lv, 'arena', .3), w.put('body', Q(q), step(('foot', z, q), 'dirt', heavy, -.3), lv - 3, 'arena', .2))
        l, up = f['lands'].get(z, f['cuts'][0]), f['leaps'].get(z)
        if z != 'pine':
            foot(l, -19, 1.3)
        if up:
            many_steps = max(1, round((up - l) / 5))
            for k in range(0 if z == 'pine' else 1, many_steps):
                foot(l + (up - l) * k / many_steps, -23 + k, .8)
            foot(up, -19, 1.2); w.put('body', Q(up), breath(int(.22 * SR), ('leap', z), 'in', .9, .05), -24)
        if z in f['after']:
            foot(f['after'][z], -22, 1.2)
        if z in f['springs']:
            foot(f['springs'][z], -23, 1.0)
    w.put('quiet', Q(f['falls']), w.game('moss-giant_step', 0, .6, .3, low=500), -27, 'cave', .7)  # Old Hush, down on his back
    i = Q(m + 4)  # lit by the blow  # the hearth takes, and it is quiet enough to hear it: mix.py's hush leaves this group alone
    k = at('eyes', 20) - i
    u = np.arange(k) / SR
    fire = lp(noise(k, 'fire'), 420) * (1 + .5 * wander(k, 11, rng('fire')))[:, None] * 1.5 + grains(k, 'crackle', 45, 1200, 6000, .004)
    w.put('quiet', i, fire * env(k, (0, 0), (.15, 1), (k / SR - .25, .7), (k / SR, 0))[:, None], -35, 'cave', .5)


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


SCENES = [opening, earth, puddle, fall, waking, village, gods, grid, border_one, lap, still, blows, eyes, crowd, card]


def build(kit, out):
    w = World(kit)
    for s in SCENES:
        s(w)
    for name, x in w.done().items():
        x.astype(np.float32).tofile(Path(out) / f'world-{name}.f32')
    (Path(out) / 'events.json').write_text(json.dumps(sorted(w.events, key=lambda e: e[1])))
    return {k: round(loud(x), 1) for k, x in w.bus.items()}


if __name__ == '__main__':
    print(build(sys.argv[1], sys.argv[2]))
