"""The MMO trailer's score: one tune in D, 150 beats at 100 bpm, written note by note against the picture and played by
band.py.   score.py <out folder> [part ...]   plays it, or only those parts, and keeps each part by itself.

THE TUNE  its first bar is the hook: D . A . . B A, a fifth up, a step over and back. Each world plays one bar of it:
  bar    1 D       2 Em      3 Bm     4 G         5 D/F#     6 Em      7 A7        8 G A
  zone   Pine H.   Cratefall Dunes    Brasscap    Sky Reach  Driftw.   Nalati      Mossgate
  lead   horns     steel     lute     twang       violins    marimba   horsehead   pipes and everyone
  mark   D         E         F#       G           A          B         C#          D    (the stones, and the borders)

The beats in a part are those it was written on; moved() puts it where the film now has its shot.
  open      the hook at once, full band, cut off by the rain
  earth     a felt piano in the next room, in the minor; it stops when the rain does
  cracks    one high note that cannot hold, and the floor goes
  fall      the hook upside down, falling
  waking    almost nothing, then the strings stand up with the body
  walk-in   a village band, before the elder speaks
  elder     the eight marks, each on its own world's instrument
  gods      one after another, each with its player and note, and shut off
  grid-1-3  the hook at half speed on horns as the land opens; the dive
  the run   flight, spirit, pine | dunes, brass | leap, dive, board, drift | nalati, moss: four crossings in one
            piece. The new world's bar lands with its body; no band in the long dive; cut dead on a C#
  play      one groove, three games in turn
  fight-1-5 the hook runs up to each blow, and each blow lands a step higher
  eyes      a cluster, one more note with each pair
  crowd     the piano again, in the major; everything rises
  title     the hook, whole, and at last its D; home, a music box, has the last word"""
import json
import multiprocessing as mp
import sys
from functools import lru_cache
from pathlib import Path
import numpy as np
from band import SR, bar, boom, cymbal, db, drums, eq, frame, hp, kettle, lp, metal, peak, play, pluck, rng, shelf, short, skin, sweep_lp, wet

HERE = Path(__file__).resolve().parent
TIME = json.loads((HERE.parent / 'timeline.json').read_text())
F = json.loads((HERE / 'frames.json').read_text())
B = 60 / TIME['bpm']
FPB = TIME['framesPerBeat']
START = {s['name']: s['start'] for s in TIME['shots']}
N = round(TIME['frames'] / TIME['fps'] * SR)

CH = {'D': [50, 57, 62, 66], 'D9': [50, 57, 64, 66], 'Em': [52, 59, 64, 67], 'Em7': [52, 59, 62, 67], 'Bm': [47, 54, 62, 66], 'Bm7': [47, 57, 62, 66], 'G': [43, 55, 59, 62], 'G9': [43, 55, 59, 69],
      'A': [45, 57, 61, 64], 'A7': [45, 55, 61, 64], 'Asus': [45, 57, 62, 64], 'D/F#': [42, 57, 62, 66], 'D/A': [45, 57, 62, 66], 'Dm': [50, 57, 62, 65], 'Bb': [46, 53, 62, 65], 'Gm': [43, 55, 58, 62],
      'F': [41, 53, 60, 65], 'D5': [38, 50, 57, 62]}
TUNE = [[(62, 1), (69, 1.5), (71, .5), (69, 1)], [(67, 1), (64, .5), (66, .5), (67, 2)],
        [(66, 1), (71, 1.5), (73, .5), (74, 1)], [(71, 1), (67, .5), (69, .5), (71, 2)],
        [(74, 1), (78, 1.5), (76, .5), (74, 1)], [(76, 1), (71, .5), (74, .5), (76, 2)],
        [(73, 1), (76, 1.5), (78, .5), (79, 1)], [(78, 1), (74, .5), (76, .5), (73, 2)]]
HOOK = TUNE[0]
MINOR = [(62, 1), (69, 1.5), (70, .5), (69, 1)]
MARKS = [62, 64, 66, 67, 69, 71, 73, 74]
FIGHTS = ['pine', 'brass', 'moss', 'drift', 'sky']  # in the film's order; each blow a step higher than the last
GODS = {  # each god's players (who, up, dB) and its note, two octaves under the one its eyes open on
    'pine': ([('horns', 0, 2)], 38), 'crate': ([('bones', 0, 2), ('growl', -12, -4)], 39), 'dunes': ([('duduk', 12, 2), ('celli', 0, 0)], 45), 'brass': ([('growl', 0, 3), ('trumpets', 12, -4)], 46),
    'sky': ([('choir', 12, 2), ('bones', -12, 4), ('horns', 0, 3)], 51), 'drift': ([('basso', 0, 5), ('basses', -12, 1)], 52), 'nalati': ([('fiddle', 0, 1), ('basso', -12, 2)], 57), 'moss': ([('pipes', 12, -2), ('violas', 0, 1)], 58)}


def moved(shot, beat):
    """how far a shot has gone from the beat its part was written on"""
    return START[shot] / FPB - beat


def after(shot, frame):
    """the beat of a frame of a shot"""
    return (START[shot] + frame) / FPB


# what each player is worth, so that a level means the same for all: a sustained mf at -20 dB, a stroke at -14
@lru_cache(maxsize=None)
def worth(fn, who, m):
    x = {'play': lambda: play(who, [(0, 1.2, m)], .65, 'ref'), 'pluck': lambda: pluck(who, m, .65, 'ref'), 'bar': lambda: bar(who, m, .65, 'ref'), 'short': lambda: short(who, m, .65, 'ref')}[fn]()
    w = eq(x, shelf(1500, 4), shelf(90, -10, False))
    if fn == 'play':
        return db(-20) / np.sqrt((w[int(.3 * SR):int(1.1 * SR)] ** 2).mean() + 1e-9)
    return db(-14) / np.sqrt((w[:int(.05 * SR)] ** 2).mean() + 1e-9)


GROUPS = {  # send to the hall, and how far back each group sits
    'low': .10, 'strings': .34, 'brass': .30, 'voices': .46, 'plucks': .30, 'lead': .20, 'thread': .34, 'keys': .34, 'drums': .16, 'booms': .13, 'cymbals': .16, 'far': .9}


class Part:
    """a stretch of the score: its notes, then its loudness, so that a tail keeps its level into the next stretch"""

    def __init__(self, name, a, z, move=0.0):
        self.name, self.a, self.z, self.move, self.n = name, a, z, move, int((z - a) * B * SR + 5 * SR)
        self.notes = []

    def put(self, group, b, sound, lv=0.0, jitter=True):
        """writes a note down; `sound` is called when the part is played"""
        self.notes.append((group, b, sound, lv, jitter))

    def play(self):
        bus = {}
        for group, b, sound, lv, jitter in self.notes:
            i = round((b - self.a) * B * SR) + (int(rng(group, b, lv).normal(0, .003) * SR) if jitter else 0)
            x = sound() * db(lv)
            if i < 0:
                x, i = x[-i:], 0
            y = bus.setdefault(group, np.zeros((self.n, 2)))
            k = min(len(x), self.n - i)
            if k > 0:
                y[i:i + k] += x[:k]
        return bus

    def line(self, who, b, notes, vel=.65, lv=0.0, group='strings', up=0, gap=0.0, **k):
        """notes [(pitch or None, beats)], played as one breath"""
        out, t = [], 0
        for m, n, *v in notes:
            if m is not None:
                out.append((t * B, (n - gap) * B, m + up, *(v or [1])))
            t += n
        ms = [m for _, _, m, *_ in out]
        self.put(group, b, lambda: play(who, out, vel, (b, up), **k) * worth('play', who, round(np.mean(ms) / 5) * 5), lv, False)

    def pad(self, b, ch, beats, vel=.5, lv=0.0, up=0, who=('celli', 'violas', 'violins', 'violins'), shape=None, **k):
        for w, m in zip(who, CH[ch] if isinstance(ch, str) else ch):
            self.line(w, b, [(m, beats)], vel, lv, 'strings', up, shape=shape, **k)

    def sing(self, b, ms, beats, vel=.6, lv=0.0, who='choir', shape=None):
        for m in ms:
            self.line(who, b, [(m, beats)], vel, lv - 2, 'voices', shape=shape)

    def low(self, b, m, beats, vel=.7, lv=0.0, shape=None):
        self.line('basses', b, [(m, beats)], vel, lv, 'low', shape=shape)
        self.line('celli', b, [(m + 12, beats)], vel, lv - 4, 'low', shape=shape)

    def spic(self, b, ms, vel=.6, lv=0.0, who='violas', step=.25, accent=4):
        for i, m in enumerate(ms):
            if m is not None:
                v = vel * (1.2 if i % accent == 0 else .8) * rng('spic', b, i).uniform(.92, 1.08)
                self.put('strings', b + i * step, lambda m=m, v=v, i=i: short(who, m, v, (b, i)) * worth('short', who, round(m / 6) * 6), lv)

    def pick(self, kind, b, m, vel=.6, lv=0.0, group='plucks', secs=2.2, seat=0.0):
        self.put(group, b, lambda: pluck(kind, m, vel, b, secs, seat) * worth('pluck', kind, round(m / 6) * 6), lv)

    def mallet(self, kind, b, m, vel=.6, lv=0.0, group='keys', seat=0.0):
        self.put(group, b, lambda: bar(kind, m, vel, b, seat) * worth('bar', kind, round(m / 6) * 6), lv)

    def arp(self, b, ms, vel=.5, lv=0.0, step=.25, kind='harp', secs=1.6):
        for i, m in enumerate(ms):
            self.pick(kind, b + i * step, m, vel * (1.15 if i % 4 == 0 else .85), lv, secs=secs, seat=.35 * np.sin(i * .7))

    def beat(self, b, pat, fn, vel=.6, lv=0.0, step=.25, group='drums'):
        """pat: X loud, x plain, o soft, . nothing"""
        for i, c in enumerate(pat):
            if c != '.':
                v = vel * {'X': 1.25, 'x': .85, 'o': .5}[c] * rng('beat', b, i, pat).uniform(.9, 1.1)
                self.put(group, b + i * step, lambda v=v, i=i: fn(v, (b, i)), lv + 1)

    def boom(self, b, vel=.9, lv=0.0, f0=41):
        self.put('booms', b, lambda: boom(vel, b, f0), lv - 5, False)

    def crash(self, b, vel=.6, lv=0.0, secs=4.0):
        self.put('cymbals', b, lambda: cymbal('crash', vel, b, secs) * np.linspace(1, 0, int(secs * SR))[:, None] ** (4 / secs - 1), lv, False)

    def swell(self, b, beats, vel=.6, lv=0.0):
        """a cymbal rolled up to the beat b, and stopped there"""
        self.put('cymbals', b - beats, lambda: cymbal('swell', vel, b, rise=beats * B), lv, False)

    def roll(self, b, beats, m, v0, v1, lv=0.0):
        n = round(beats * 9)
        for j in range(n):
            self.put('drums', b + beats * j / n, lambda j=j: kettle(m, v0 + (v1 - v0) * (j / n) ** 1.5, (b, j), .9), lv - 5)

    def stab(self, b, ch, beats=.7, vel=.9, lv=0.0):
        c = CH[ch]
        for who, ms in (('bones', [c[0] - 12 if c[0] > 45 else c[0], c[0] + (0 if c[0] > 45 else 12), c[1]]), ('horns', c[1:]), ('trumpets', [c[2], c[3] + 0, c[1] + 12])):
            for m in ms:
                self.line(who, b, [(m, beats)], vel, lv - 5, 'brass')


TAIKO = lambda v, k: drums(72, v, k, 3, .006, secs=.8, tau=.22, stick=.8)
BIG = lambda v, k: drums(56, v, k, 4, .008, secs=1.2, tau=.32, stick=.8)
TOM = lambda v, k: skin(118, v, k, .6, .2, 1, .6, .4, .16)
fr = lambda kind, seat=0.0: (lambda v, k: frame(kind, v, k, seat))
IRON = lambda size, seat=0.0, secs=.9: (lambda v, k: metal(size, v, k, secs, seat))


def compose():
    parts = []

    def part(name, a, z, move=0.0):
        parts.append(Part(name, a, z, move))
        return parts[-1]

    # === b0 the open: no waiting
    p = part('open', 0, 5)
    p.boom(0, 1, 5); p.crash(0, .9, 0, 2.6); p.stab(0, 'D', 1.6, .95)
    p.line('horns', 0, HOOK + [(73, 1)], .95, 8, 'lead'); p.line('horns', 0, HOOK + [(73, 1)], .9, 5, 'lead', -12); p.line('trumpets', 0, HOOK + [(73, 1)], .9, 3, 'lead')
    p.line('violins', 0, HOOK + [(73, 1)], .9, 2, up=12); p.line('violins', 0, HOOK + [(73, 1)], .9, -3, up=24)
    for b, ch, r, n in [(0, 'D', 38, 2), (2, 'G', 43, 2), (4, 'A', 45, 1)]:
        p.pad(b, ch, n, .8, -4); p.low(b, r, n, .9, 2); p.sing(b, [m + 12 for m in CH[ch][1:]], n, .8, 0)
    p.boom(2, .6, -3); p.boom(4, .75, -2); p.stab(4, 'A', .9, .95, 1)
    # the picture hangs at a sixteenth of its speed, so nothing here beats until the line lets go of him; then all of it
    go = after('open', F['open']['free'])
    p.spic(go, [57, 64, 61, 64, 69], .95, 2); p.spic(go, [45, 57, 45, 57, 45], .95, 3, 'celli')
    p.beat(go, 'XxXXX', TAIKO, 1, 5); p.beat(go, 'x.xxX', TOM, .9, 3); p.swell(5, 1.1, .9, 2)

    # === b5 Earth: a piano in another room
    p = part('earth', 5, 12)
    for b, m, v in [(5, 62, .5), (6, 69, .6), (7.5, 70, .45), (8, 69, .5)]:
        p.pick('piano', b, m, v, 0, 'far', 3.2, -.2)
    for b, m in [(5, 38), (5.5, 50), (6.5, 53), (7, 46), (7.5, 58), (8, 45), (8.5, 57)]:
        p.pick('piano', b, m, .35, -6, 'far', 3, .1)
    p.sing(5, [50, 57], 5, .25, -10, 'hum', [(0, .3), (.4, 1), (1, 0)])

    # === b12 the cracks: one note that cannot hold, then the floor goes
    p = part('cracks', 12, 15)
    c0, c1 = after('puddle', F['puddle']['cracks'][0]), after('puddle', F['puddle']['drop'])
    for m, lv in [(88, 0), (93, -3), (87, -7)]:
        p.line('violins', c0, [(m, c1 - c0)], .55, lv, shape=[(0, .05), (.5, .4), (1, 1)], trem=11, r=.05)
    p.sing(c0, [69, 75, 76], c1 - c0, .6, -6, shape=[(0, 0), (.4, .2), (1, 1)])
    p.line('basses', c0, [(33, c1 - c0)], .6, -2, 'low', shape=[(0, 0), (.6, .5), (1, 1)], trem=9)
    p.line('violins', c1, [(81, .25), (76, .25), (71, .25), (66, .25)], .5, -4, glide=.12)
    p.swell(15, 1, .6, -4); p.arp(14, [93, 90, 88, 86, 83, 81, 78, 76], .5, -2, .125)

    # === b15 the fall: the hook upside down
    p = part('fall', 15, 23)
    p.boom(15, .8, -1); p.crash(15, .8)
    for b, ch, r, n in [(15, 'G', 43, 2), (17, 'D/F#', 42, 2), (19, 'Em7', 40, 2), (21, 'Asus', 45, 2)]:
        p.pad(b, ch, n, .65, 0); p.pad(b, ch, n, .6, -5, 12); p.low(b, r, n, .7, 1)
        p.sing(b, [m + 12 for m in CH[ch][1:]], n, .7, 1)
        c = [m + 24 for m in CH[ch][1:]]
        p.arp(b, [c[2] + 12, c[1] + 12, c[0] + 12, c[2], c[1], c[0], c[2] - 12, c[1] - 12], .6, 0)
        p.beat(b, 'X.....o.', BIG, .55, -3); p.beat(b, 'x.xxx.xx', fr('shaker'), .4, -6)
        p.spic(b, [r + 12, r + 19, r + 24, r + 19] * 2, .5, -4)
    down = [(86, 1), (81, 1.5), (79, .5), (81, 1), (83, 1), (78, 1), (76, .5), (78, .5), (76, 1)]
    p.line('violins', 15, down, .85, 7, 'lead'); p.line('violins', 15, down, .8, 2, 'lead', -12); p.line('flute', 15, down, .7, -2, 'lead')
    p.line('horns', 15, [(62, 2), (66, 2), (67, 2), (64, 2)], .65, -1, 'brass')
    h0, h1 = (after('fall', f) for f in F['fall']['hands'])  # the hands turn to light, finger by finger
    for i in range(14):
        p.mallet('celesta', h0 + (h1 - h0) * i / 14, [74, 78, 81, 86, 88, 90, 93][i % 7] + (12 if i > 6 else 0), .5, -3 + i * .3, seat=.6 * (-1) ** i)
    w0, w1 = (after('fall', f) for f in F['fall']['wash'])
    p.swell(23, 2.2, .8, 0); p.sing(w0, [69, 74, 76, 81], w1 - w0, .8, 1, shape=[(0, .2), (1, 1)]); p.roll(21.2, 1.8, 45, .05, .5, -3)

    # === b23 waking: almost nothing, and then it stands up
    p = part('waking', 23, 31)
    p.sing(23, [50, 57, 62], 4.4, .3, -2, 'hum', [(0, .2), (.3, 1), (1, .6)]); p.line('violins', 23, [(81, 4.4)], .22, -5, shape=[(0, 0), (.5, 1), (1, .7)])
    p.mallet('celesta', after('waking', F['waking']['firstLight']), 86, .5, 0); p.mallet('glass', after('waking', F['waking']['firstLight']), 93, .4, -6)
    g0 = after('waking', F['waking']['burst'])  # the light gathers: the hook's notes, loose, then in order
    for i, m in enumerate([62, 69, 74, 71, 81, 69, 83, 86, 81, 90]):
        p.pick('harp', g0 + i * .125 + .02 * (i % 3), m + 0, .45 + .02 * i, -3, seat=.5 * np.sin(i * 2)); p.mallet('celesta', g0 + i * .125 + .03, m + 12, .4, -7, seat=-.5 * np.sin(i * 2))
    for b, m, v in [(25, 62, .5), (26, 69, .55), (27, 71, .45)]:
        p.pick('harp', b, m, v, 0, secs=3); p.pick('piano', b, m + 12, v * .7, -5, 'keys', 3)
    p.pick('harp', 25, 38, .5, -2, secs=3); p.pick('harp', 26.5, 78, .5, -4, secs=3)
    p.sing(26.5, [47, 54, 62], 1.6, .3, -3, 'hum')
    r0, r1 = (after('waking', f) for f in F['waking']['rise'])
    grow = [(0, .25), (.75, 1), (1, .85)]
    e = after('waking', F['waking']['eyes'])
    half = (e - r0) / 2
    p.low(r0, 43, half, .45, -3, [(0, .3), (1, 1)]); p.pad(r0, 'G9', half + .1, .45, -2, shape=[(0, .2), (1, 1)]); p.low(r0 + half, 45, half, .5, -2); p.pad(r0 + half, 'Asus', half, .5, -1, shape=grow)
    p.line('violins', r0, [(71, half / 3), (74, half / 3), (76, half / 3), (78, half / 2), (81, half / 2)], .5, 0, shape=[(0, .3), (1, 1)])
    p.arp(r0, [55, 62, 67, 71, 57, 64, 74], .45, -4)
    p.pad(e, 'D', 1.6, .5, 0, 12); p.low(e, 38, 1.6, .5, 0); p.line('horns', e, [(57, 1.4)], .4, -3, 'brass'); p.mallet('glock', e, 86, .4, -8); p.line('flute', e + .1, [(78, .5), (81, .5)], .5, -3, 'lead')
    p.pick('harp', e, 50, .6, -2, secs=3); p.pick('harp', e, 74, .6, -3, secs=3)

    # === the village: a plain tune, as if nothing were the matter. Under it a note that does not belong grows as the lens
    # rises over the torn edge
    p = part('walk-in', 33, 37, moved('walk-in', 33))
    tune = [(74, 1), (73, .5), (71, .5), (69, 1), (66, .95)]
    p.line('fiddle', 33, tune, .42, 3, 'lead', -12); p.line('flute', 33, tune, .3, -4, 'lead')
    for b, r, ms in [(33, 50, (57, 62, 66)), (34, 43, (59, 62, 67)), (35, 45, (57, 61, 64)), (36, 47, (54, 62, 66))]:
        p.pick('lute', b, r, .5, -1, secs=2); p.low(b, r - (12 if r > 45 else 0), 1, .3, -5)
        for k, m in enumerate(ms):
            p.pick('lute', b + .25 + .25 * k, m, .38, -5, seat=-.3)
        p.line('celli', b, [(ms[0], 1)], .3, -6)
    h0, h1 = (after('walk-in', f) - moved('walk-in', 33) for f in F['walk-in']['gapHum'])
    wrong = [(0, 0), (.6, .6), (1, 1)]
    p.sing(h0, [39], h1 - h0, .5, 1, 'basso', wrong); p.line('violas', h0, [(63, h1 - h0)], .45, -3, shape=wrong, trem=7); p.line('violins', h0 + 1, [(80, h1 - h0 - 1)], .3, -8, shape=wrong, trem=9)

    # === b39 the elder's table: eight marks, each in its own world's voice
    E = moved('elder', 39)
    p = part('elder', 39, 46, E)
    st = {k: after('elder', f) - E for k, f in F['elder']['stones'].items()}
    p.sing(39, [47, 54, 62], 3, .28, -5, 'hum'); p.low(39, 47, 3, .35, -5); p.sing(42, [43, 55, 62], 2.6, .28, -5, 'hum'); p.low(42, 43, 1.5, .35, -5); p.low(43.5, 45, 1.1, .35, -4)
    p.line('violins', 41, [(78, 1), (79, 1.6)], .25, -8)
    m = dict(zip(['pine', 'crate', 'dunes', 'brass', 'sky', 'drift', 'nalati', 'moss'], MARKS))
    for k, v in m.items():
        p.mallet('bell', st[k], v + 12, .45, -7, seat=-.3 + .1 * (v - 62)); p.mallet('celesta', st[k], v + 24, .4, -9)
    p.line('horns', st['pine'], [(62, .9)], .35, 0, 'lead'); p.mallet('steel', st['crate'], 64, .5, 0, 'lead'); p.pick('lute', st['dunes'], 66, .6, 0, 'lead'); p.pick('lute', st['dunes'] + .17, 66, .4, -3, 'lead')
    p.pick('twang', st['brass'], 67, .6, 0, 'lead'); p.line('flute', st['sky'], [(81, .7)], .5, 0, 'lead'); p.mallet('marimba', st['drift'], 71, .6, 1, 'lead'); p.mallet('marimba', st['drift'] + .17, 71, .4, -3, 'lead')
    p.line('fiddle', st['nalati'], [(73, .6)], .5, 0, 'lead'); p.line('pipes', st['moss'], [(86, .7)], .5, 0, 'lead'); p.mallet('musicbox', st['moss'], 86, .5, -2, 'lead')
    v = st['village']
    for q in (38, 50, 57, 62, 69):
        p.pick('harp', v + (q - 38) * .004, q, .55, 0, secs=3)
    p.pick('piano', v, 50, .6, -1, 'keys', 3); p.sing(v, [50, 57, 62], 1.3, .4, 0, 'hum'); p.low(v, 38, 1.3, .5, 0)

    # === b46 the gods: the village's last bar, and then they come, one after another, each with its own player and note
    def god(p, z, b, beats, vel, lv):
        """the same for each god here and when its eyes open: who plays it, and what"""
        who, q = GODS[z]
        for w_, up, l in who:
            p.line(w_, b, [(q + up, beats)], vel, lv + l, 'lead', shape=[(0, .3), (.25, 1), (1, .55)])

    G = moved('gods', 46)
    p = part('gods', 46, 51, G)
    p.sing(46, [50, 57], 1.4, .25, -12, 'hum', [(0, 1), (1, 0)]); p.line('fiddle', 46, [(74, .5), (69, .4)], .35, -12, 'lead', shape=[(0, 1), (1, 0)]); p.pick('lute', 46, 50, .4, -12); p.pick('lute', 46.5, 57, .3, -15)
    come = sorted(F['gods']['arrive'].items(), key=lambda e: e[1])
    for k, (z, f) in enumerate(come):
        b, big = after('gods', f) - G, k / 7
        god(p, z, b, 50.95 - b if k == 7 else min(1.6, 50.95 - b), .7 + .3 * big, -8 + 11 * big)
        p.beat(b, 'X', BIG, .6 + .6 * big, -6 + 10 * big); p.boom(b, .6 + .4 * big, -6 + 8 * big, 40 - 5 * big)
    b = after('gods', come[0][1]) - G
    swell = [(0, .05), (.5, .3), (.75, .7), (1, 1)]
    p.line('growl', b, [(26, 50.95 - b)], .9, 0, 'brass', shape=swell); p.sing(b, [38, 45], 50.95 - b, .7, 0, 'basso', swell)
    for q, lv in [(62, -5), (63, -7), (69, -6), (70, -8)]:
        p.line('violas', b, [(q, 50.95 - b)], .7, lv, shape=swell, trem=10)
    d = after('gods', come[-1][1]) - G
    p.stab(d, 'Dm', .9, 1, 1); p.sing(d, [62, 63, 69], 50.95 - d, .9, 2, 'choir', [(0, .6), (1, 1)]); p.crash(d, .7, 0, 1.4); p.roll(49, 1, 38, .1, .7, 0); p.swell(50.95, .9, .8, 1)

    # === the grid, written from 0: a hush over the table, then the land
    g = moved('grid', 0)
    s0, s1 = (after('grid', f) - g for f in F['grid']['stones'])
    o, c0 = after('grid', F['grid']['openUp']) - g, after('grid', F['grid']['column'][0]) - g
    go = after('grid', F['grid']['waves']['pine']) - g  # the second wave is on the beat, and the band comes in with it
    p = part('grid-1', 0, go - .1, g)
    p.sing(0, [38, 50, 57], go, .25, -4, 'hum'); p.low(0, 38, go, .3, -5); p.line('violins', 0, [(86, go)], .2, -8, shape=[(0, 0), (1, 1)])
    for i, q in enumerate([62, 66, 69, 74, 69, 74, 78, 81, 78, 86]):
        p.pick('harp', s0 + (s1 - s0) * i / 10, q, .45, -3 + i * .2, seat=.5 * np.sin(i))
    p.mallet('celesta', .1, 81, .4, -7); p.mallet('celesta', .6, 86, .4, -7)
    p.swell(go, 1.2, .5, -5); p.line('violas', s0, [(57, o - s0)], .4, -3, shape=[(0, .1), (1, 1)], trem=8)

    p = part('grid-2', go, go + 3, g)
    p.boom(go, .7, -2, 38); p.crash(go, .5, -4)
    wide = [(62, 1), (69, 1.5), (71, .5)]
    p.line('horns', go, wide, .7, 5, 'brass', -12); p.line('horns', go, wide, .75, 4, 'brass'); p.line('bones', go, wide, .5, -3, 'brass', -12)
    p.line('violins', go, [(81, 1), (78, .5), (81, .5), (83, 1)], .5, 0, shape=[(0, .5), (.5, 1), (1, .8)])
    for b, ch, r, n in [(go, 'D', 38, 2), (go + 2, 'Bm7', 47, 1)]:
        p.pad(b, ch, n, .55, 0); p.low(b, r, n, .7, 2); p.sing(b, [q + 12 for q in CH[ch][1:]], n, .5, -2)
        c = [q + 12 for q in CH[ch]]
        p.arp(b, ([c[0], c[1], c[2], c[3], c[2] + 12, c[3], c[2], c[1]] * 2)[:n * 4], .45, -4)
    p.beat(go + 1, 'x...o.x.', BIG, .45, -2); p.mallet('glock', c0, 93, .4, -9)

    p = part('grid-3', 64, 70, moved('world-village-pine', 70))  # the dive
    p.boom(64, .6, -3); p.line('violins', 64, [(79, .5), (76, .5), (78, .5), (79, 1.5), (83, 1), (85, .5), (86, .5), (88, 1)], .7, 2); p.line('violins', 64, [(79, .5), (76, .5), (78, .5), (79, 1.5), (83, 1), (85, .5), (86, .5), (88, 1)], .7, -2, up=-12)
    p.line('horns', 64, [(67, 1), (64, .5), (66, .5), (67, 1), (71, 1), (69, 1), (73, 1)], .75, 1, 'brass')
    for b, ch, r, n in [(64, 'Em7', 40, 1), (65, 'G', 43, 2), (67, 'Asus', 45, 2), (69, 'A', 45, 1)]:
        p.pad(b, ch, n, .65, 0); p.low(b, r, n, .75, 2); p.sing(b, [q + 12 for q in CH[ch][1:]], n, .6, -2); p.spic(b, [r + 12, r + 24, r + 19, r + 24] * n, .7, 0); p.spic(b, [r, r + 12] * 2 * n, .7, -2, 'celli')
    p.beat(64, 'X...x...X..x..x.X..x..x.', BIG, .6, 0); p.beat(66, 'x.xxx.xxx.xxXxxx', TAIKO, .6, 0); p.beat(64, 'x.x.x.x.x.x.x.x.xxxxxxxx', fr('shaker', .4), .4, -6); p.swell(70, 2.5, .8, 0); p.roll(68.5, 1.5, 45, .1, .7, -1)

    # === the run: four crossings, one piece. What goes through all of it is the thread of strings with the tune, a bar for each
    # world, and an ostinato that gains a player at each road. Each shot is written from its own first beat. On a road the
    # world that is left plays its last; the new one has the next bar on the beat the body changes
    def world(p, b0, n, ch, r, k, tune, up=0, hit=0.0, still=0.0):
        """what every bar has: a downbeat, a bass, the ostinato, and the thread that carries the tune under its new voice. `k` grows;
        the ostinato is gone for the last `still` beats"""
        p.boom(b0, .9, 1 + hit); p.crash(b0, .7, -1 + hit, 1.6); p.beat(b0, 'X', BIG, 1, 1 + hit); p.stab(b0, ch, .5, .9, -2 + hit)  # (world.py's crossing is the rest of the blow)
        p.line('violins', b0, tune, .6 + .04 * k, -2 + .8 * k, 'thread', up); p.line('horns', b0, tune, .6 + .05 * k, -3 + .9 * k, 'thread', up - 12)
        p.low(b0, r, n / 2, .8, 3); p.low(b0 + n / 2, r, n / 2, .8, 3); p.pad(b0, ch, n, .55 + .05 * k, -5 + .8 * k)
        motor(p, b0, n - still, ch, k)

    def motor(p, b0, n, ch, k):
        """sixteenths that never stop while there is ground under somebody: violas, then celli, then violins too"""
        c = CH[ch]
        fig = [c[1], c[1], c[3], c[1], c[2], c[1], c[3], c[2]]
        ms = (fig * 8)[:round(n * 4)]
        p.spic(b0, ms, .6 + .06 * k, -3 + .8 * k)
        if k > 1:
            p.spic(b0, [m - 12 if i % 4 in (0, 3) else None for i, m in enumerate(ms)], .7 + .05 * k, -3 + .8 * k, 'celli')
        if k > 3:
            p.spic(b0, [m + 12 for m in ms], .75, -3 + .6 * k, 'violins')

    def tremble(p, kind, b, tune, up, lv):
        """a plucked or struck tune, each long note repeated in sixteenths"""
        for m, n in tune:
            for j in range(max(1, round(n * 4))):
                if kind == 'lute':
                    p.pick('lute', b + j / 4, m, .95 if j == 0 else .6, lv if j == 0 else lv - 5, 'lead', 1.2, -.1); p.pick('lute', b + j / 4 + .02, m - 12, .7, lv - 10 if j == 0 else lv - 14, 'lead', 1, .1)
                else:
                    p.mallet('marimba', b + j / 4, m, .95 if j == 0 else .6, lv if j == 0 else lv - 4, 'lead', -.15); p.mallet('marimba', b + j / 4, m - 12, .8 if j == 0 else .5, lv - 3 if j == 0 else lv - 8, 'lead', .2)
            b += n

    # --- the village into Pine Hollow: the flight comes down (3 beats), the feet find the road (3), and the hook, whole, under the trees (4)
    V, W = 'world-village-pine', F['world-village-pine']
    v = moved(V, 0)
    down, line = W['lands'] / FPB, W['line'] / FPB
    p = part('flight', 0, down, v)  # the first wide chord of the run: the land is open and we are still in the air
    p.boom(0, .8, 1); p.crash(0, .7, 0, 3); p.line('horns', 0, [(62, 1), (69, 1.5), (71, .5)], .85, 5, 'brass'); p.line('horns', 0, [(62, 1), (69, 1.5), (71, .5)], .8, 2, 'brass', -12)
    p.line('violins', 0, [(93, 1), (90, .5), (88, .5), (86, .5), (83, .5)], .75, 2); p.line('violins', 0, [(81, 1), (78, .5), (76, .5), (74, .5), (71, .5)], .7, 0)
    for b, ch, r, n in [(0, 'D', 38, 2), (2, 'G', 43, 1)]:
        p.pad(b, ch, n, .7, 0); p.pad(b, ch, n, .6, -5, 12); p.low(b, r, n, .75, 2); p.sing(b, [m + 12 for m in CH[ch][1:]], n, .7, 0)
    p.arp(0, [98, 93, 90, 86, 81, 78, 74, 69, 79, 74, 71, 67], .5, -2)
    p = part('spirit', down, line, v)  # bare feet, and the motor starts with them
    p.boom(down, .7, 0); p.beat(down, 'X...x.x.X.xx', TAIKO, .7, 1); p.beat(down, 'x.xxx.xxx.xx', fr('shaker', .4), .5, -5); p.beat(down + 1, '....x...', fr('clap'), .5, -4)
    for b, ch, r, n in [(down, 'G', 43, 1), (down + 1, 'Asus', 45, 1), (down + 2, 'A', 45, 1)]:
        motor(p, b, n, ch, 1); p.low(b, r, n, .7, 1); p.pad(b, ch, n, .55, -4)
    p.line('violins', down, [(74, .5), (71, .5), (76, .5), (74, .5), (79, .5), (81, .5)], .75, 3); p.line('horns', down, [(59, 1), (62, 1), (64, 1)], .7, 1, 'brass', shape=[(0, .4), (1, 1)])
    p.swell(line, 1.4, .8, 1); p.roll(line - 2, 2, 45, .1, .9, 2); p.sing(down + 1, [57, 62, 64], 2, .75, 1, shape=[(0, .1), (1, 1)]); p.line('trumpets', line - 1, [(69, .5), (69, .25), (73, .25)], .8, 1, 'brass')
    p = part('pine', line, line + 4, v)
    still = round((line + 4 - W['crouch'] / FPB) * 4) / 4  # she crouches and looks up: no more drums, only horns and voices
    world(p, line, 4, 'D', 38, 1, TUNE[0], 12, 1, still)
    go = round((4 - still) * 4)
    p.line('horns', line, TUNE[0], 1, 6, 'lead'); p.line('horns', line, TUNE[0], .95, 4, 'lead', -12); p.line('bones', line, TUNE[0], .8, 1, 'lead', -12)
    p.beat(line, 'X..x..x.X..x..xx'[:go], BIG, .85, 1); p.beat(line, '..x.x..x..x.x.xx'[:go], TOM, .7, 0); p.beat(line, 'x.x.x.x.x.x.x.x.'[:go], fr('wood', -.3), .5, -2)
    t = W['tilt'][0] / FPB  # the lens goes up the trunks, and so do the voices
    p.sing(line + 1, [62, 66, 69], t - line - 1, .6, -3); p.sing(t, [69, 74, 78, 81], line + 4 - t, .9, 4, shape=[(0, .3), (.8, 1), (1, .9)]); p.line('violins', t, [(78, .6), (81, .6), (86, line + 2.8 - t)], .8, 2, shape=[(0, .4), (1, 1)]); p.boom(line + 4 - still, .8, 2, 36); p.low(line + 4 - still, 26 + 12, still, .9, 4)

    # --- Signal Dunes into Brasscap: Bm, then three beats on the sand with nothing but speed, and G as the horse is there
    V, W = 'world-dunes-brasscap', F['world-dunes-brasscap']
    v, line = moved(V, 0), W['line'] / FPB
    p = part('dunes', 0, line, v)  # skin and gut
    world(p, 0, 4, 'Bm', 35, 2, TUNE[2], 12, -2)
    tremble(p, 'lute', 0, TUNE[2], 0, 9); p.line('duduk', 0, [(66, 1), (71, 1.5), (73, .25), (72, .25), (74, 1)], .8, 5, 'lead')
    for b, pat, fn, vel, lv in [(0, 'X..X..x.X...x.x.X..x..x.XxXX', fr('dum', .1), 1, 2), (0, '..x..xx...xx.xxx..x.xxx.xxxx', fr('tek', .3), .8, 0), (0, 'oxoooxoxoxoooxoxoxooxoxoxxxx', fr('ka', -.3), .5, 0), (0, 'x.x.x.x.x.x.x.x.x.x.x.x.x.x.', fr('jingle', -.4), .5, -2), (4, 'X.......X.xx', BIG, .8, 1)]:
        p.beat(b, pat, fn, vel, lv)
    run = [(79, .5), (78, .5), (76, .5), (78, .5), (79, .5), (81, .5)]
    tremble(p, 'lute', 4, run, 0, 8); p.line('duduk', 4, [(76, 1), (79, 1), (78, 1)], .85, 4, 'lead'); p.line('violins', 4, run, .8, 5, 'thread', 12); p.line('horns', 4, [(64, 1), (67, 1), (69, 1)], .85, 5, 'brass', shape=[(0, .5), (1, 1)]); p.sing(4, [64, 67, 71], 3, .75, 2, shape=[(0, .3), (1, 1)]); p.roll(5, 2, 45, .1, .8, 1)
    for b, ch, r, n in [(4, 'Em7', 40, 1), (5, 'Em7', 40, 1), (6, 'A', 45, 1)]:
        motor(p, b, n, ch, 2); p.low(b, r, n, .8, 2); p.pad(b, ch, n, .6, -5)
    p.swell(line, 1.2, .8, 0)
    p = part('brass', line, 13, v)  # a train and an electric guitar
    world(p, line, 4, 'G', 43, 3, TUNE[3], 12)
    t = line
    for m, n in TUNE[3]:
        p.pick('twang', t, m, .95, 8, 'lead', 2.2, -.1); p.pick('twang', t + .04, m - 12, .8, 4, 'lead', 2, .15); t += n
    over, gone = W['lands'] / FPB, 13  # over the bar, and the trumpets come down with the hooves
    p.line('trumpets', over - .5, [(71, .25), (74, .25), (79, 1.2)], .85, 3, 'lead'); p.line('trumpets', over - .5, [(67, .25), (71, .25), (74, 1.2)], .8, 1, 'lead'); p.beat(over, 'X', BIG, 1, 3)
    for b, m in [(11, 74), (11.25, 76), (11.5, 79), (12, 78), (12.25, 76), (12.5, 73), (12.75, 69)]:  # her face, and a riff for it
        p.pick('twang', b, m, .9, 7, 'lead', 1.4, -.1); p.pick('twang', b + .03, m - 12, .8, 2, 'lead', 1.4, .15)
    for b, ch, r, n in [(11, 'G', 43, 1), (12, 'A', 45, 1)]:
        motor(p, b, n, ch, 3); p.low(b, r, n, .85, 2); p.pad(b, ch, n, .65, -5); p.stab(b, ch, .4, .85, -2)
    p.line('violins', 11, [(86, 1), (85, 1)], .75, 1, 'thread'); p.line('horns', 11, [(67, 1), (69, 1)], .8, 1, 'brass')
    p.beat(line, 'X.......x.......X.....xx', BIG, .85, 1); p.beat(line, '....X.......X.xx....X.XX', fr('clap', .2), .9, 3); p.beat(line, 'o.xxo.xxo.xxo.xxo.xxoxxx', fr('snare', .1), .55, 0)  # the horse is the rest of the drums
    for b in range(6):
        p.pick('twang', line + b, (43 if b < 5 else 45) if b % 2 == 0 else (38 if b < 5 else 45), .8, 1, 'low', .7)
        for m in ((55, 59, 62, 67) if b < 5 else (57, 61, 64, 69)):
            p.pick('lute', line + b + .5 + .006 * (m - 55), m, .6, -4, secs=.5, seat=.4)
    p.swell(gone, 1, .7, -2)

    # --- Sky Reach into Driftwood: a run up, and then the ground goes and takes the band with it; the board brings it back
    V, W = 'world-sky-driftwood', F['world-sky-driftwood']
    v, line = moved(V, 0), W['line'] / FPB
    leap, dive, on = (W[q] / FPB for q in ('leap', 'dive', 'board'))
    p = part('leap', 0, leap, v)
    p.boom(0, .8, 2); p.crash(0, .7, 0, 1.2); p.stab(0, 'D/F#', .5, .9, 0); p.beat(0, 'X.xx'[:max(1, round(leap * 4) + 1)], TAIKO, .9, 3); motor(p, 0, .5, 'D/F#', 4); p.line('violins', 0, [(86, leap)], .9, 4, 'lead'); p.line('horns', 0, [(74, leap)], .9, 2, 'lead'); p.low(0, 42, leap, .8, 2)
    p = part('dive', leap, on, v)  # one thread of sound very high up, and what falls past it
    p.line('violins', leap, [(93, on - leap)], .4, 0, shape=[(0, .9), (.4, .5), (1, 1)], trem=9); p.line('flute', leap, [(86, .5), (90, 1), (88, .5), (86, on - leap - 2)], .55, 0, 'lead'); p.sing(dive, [74, 78], on - dive, .4, -5, shape=[(0, .1), (1, 1)])
    for i, m in enumerate([98, 93, 90, 86, 81, 78, 74, 69, 66, 62]):
        p.pick('harp', leap + (on - leap - .4) * i / 10, m, .5, -3, seat=.5 * np.sin(i)); p.mallet('glock', leap + (on - leap - .4) * i / 10, m, .35, -12, seat=-.5 * np.sin(i))
    p.swell(on, .9, .8, 1)
    p = part('board', on, line, v)
    p.boom(on, .95, 5); p.crash(on, .8, 2, 2); p.beat(on, 'X', BIG, 1.1, 6); p.stab(on, 'D/F#', .5, .95, 1); p.mallet('glock', on, 90, .7, 0)
    grid = np.ceil(on * 4 + .01) / 4  # the catch may fall between two sixteenths; what beats goes on with the film
    n4 = round((line - grid) * 4)
    p.beat(grid, '.x.xxx.xxxxx'[-n4:], TAIKO, .85, 2); p.beat(grid, 'x...x.X.x.xX'[-n4:], BIG, .95, 2); motor(p, grid, line - grid, 'D/F#', 4)
    top = [(78, line - on - 1), (76, .5), (74, .5)]
    p.line('horns', on, top, .95, 6, 'lead'); p.line('violins', on, top, .95, 4, 'lead', 12); p.line('celli', on, top, .9, 3, 'lead', -12); p.sing(on, [66, 69, 74, 78], line - on, .9, 3); p.low(on, 42, line - on, .85, 3); p.pad(on, 'D/F#', line - on, .7, -2); p.swell(line, .8, .7, -1)
    p = part('drift', line, 10, v)  # wood and water
    world(p, line, 4, 'Em7', 40, 4, TUNE[5])
    tremble(p, 'marimba', line, TUNE[5] + [(78, .5), (79, .25), (81, .25)], 0, 9)
    t = line
    for m, n in TUNE[5]:
        p.mallet('kalimba', t, m + 12, .7, 1, 'lead'); t += n
    for b in range(5):
        for m in ((64, 67, 71, 74) if b < 4 else (64, 69, 73, 76)):
            p.mallet('marimba', line + .5 + b, m, .6, -5, seat=.4)
    motor(p, 9, 1, 'A7', 4); p.low(9, 45, 1, .9, 3); p.pad(9, 'A7', 1, .7, -3); p.line('violins', 9, [(78, .5), (79, .25), (81, .25)], .85, 2, 'thread', 12); p.line('horns', 9, [(69, .5), (73, .5)], .9, 2, 'brass')
    p.beat(line, 'X..x..X...x.X...X.xx', BIG, .85, 1); p.beat(line, '..x.x..x..x.x.xx.x.x', TOM, .7, 1); p.beat(line, 'xoxxxoxxxoxxxoxxxxxx', fr('shaker', .4), .7, 0); p.beat(line, 'x..x..x...x.x...x.x.', fr('wood', -.4), .8, 1); p.sing(line, [67, 71, 76], 4, .8, 3, shape=[(0, .5), (.5, .7), (1, 1.2)]); p.line('horns', line + 2, [(67, .5), (71, .5), (74, 1)], .85, 4, 'brass'); p.sing(9, [69, 73, 76], 1, .8, 0); p.swell(10, 1, .8, 0)

    # --- Nalati into Mossgate: the herd's drums, all four hooves off the ground, and then everyone, two beats, cut on the note that wants to go home
    V, W = 'world-nalati-mossgate', F['world-nalati-mossgate']
    v, line, stop = moved(V, 0), W['line'] / FPB, W['stop'] / FPB
    up, land = W['leap'] / FPB, W['lands'] / FPB
    p = part('nalati', 0, line, v)
    tune = TUNE[6][:-1]
    world(p, 0, line, 'A7', 45, 5, tune, 0, 1)
    p.line('fiddle', 0, tune, 1, 8, 'lead'); p.line('fiddle', 0, tune, .9, 3, 'lead', -12, seat=-.3); p.line('trumpets', 0, tune, .8, 1, 'lead', -12)
    p.line('growl', 0, [(33, line)], .6, 0, 'low', rasp=.7); p.line('basso', 0, [(45, line)], .9, 2, 'voices'); p.sing(0, [61, 64, 69], line, .75, 1)
    k = round(up * 4)
    for pat, fn, vel, lv in [('X.xxX.xxX.xx', TAIKO, .9, 4), ('X.......X...', BIG, 1, 3), ('..xx..xx..xx', fr('ka', .3), .7, 2), ('x...x...x.xx', fr('jingle', -.3), .7, 1)]:
        p.beat(0, pat[:k], fn, vel, lv)  # no drum while the horse is in the air
    p.sing(up, [73, 76, 81], land - up, .9, 5, shape=[(0, .4), (1, 1)]); p.swell(land, land - up, .8, 2); p.line('violins', up, [(93, land - up)], .8, 2, shape=[(0, .5), (1, 1)], trem=10)
    p.beat(land, 'X', BIG, 1.1, 5); p.boom(land, .8, 2); p.beat(np.ceil(land * 4 + .01) / 4, 'xXX'[-round((line - np.ceil(land * 4 + .01) / 4) * 4):], TAIKO, 1, 4); p.swell(line, 1.2, .9, -3)
    p = part('moss', line, stop, v)  # everyone
    last = [(78, .5), (74, .25), (76, .25), (81, .5), (83, .25), (85, .25)]
    world(p, line, 1, 'G', 43, 6, last, 0, 2)
    p.line('pipes', line, last, 1, 6, 'lead'); p.line('trumpets', line, last, .95, 5, 'lead'); p.line('horns', line, last, 1, 5, 'lead', -12); p.line('violins', line, last, 1, 4, 'lead', 12); p.line('fiddle', line, last, .9, 2, 'lead')
    t = line
    for m, n in last:
        p.mallet('glock', t, m, .8, 1, 'lead'); p.pick('twang', t, m, .8, 0, 'lead'); p.mallet('marimba', t, m, .8, 1, 'lead'); p.mallet('steel', t, m - 12, .7, 0, 'lead'); t += n
    motor(p, line + 1, 1, 'A', 6)
    for b, ch, r in [(line, 'G', 43), (line + 1, 'A', 45)]:
        p.pad(b, ch, 1, .85, 0); p.low(b, r, 1, .95, 4); p.sing(b, [q + 12 for q in CH[ch][1:]], 1, .95, 3); p.stab(b, ch, .9, .95, 1)
    p.boom(line + 1, .95, 3); p.beat(line, 'X.xxXXXX', TAIKO, 1, 4); p.beat(line, 'X...X.X.', BIG, 1.05, 4); p.beat(line, '....X.XX', fr('clap'), .9, 2); p.beat(line, 'XxxxXxxx', fr('tek', .3), .7, 1); p.roll(line + .5, 1.5, 45, .3, 1, 2); p.swell(stop, 1.6, 1, 3)

    # === the games as they are played: after the dead stop the band comes straight back in, and says how it feels to have the pad
    # in your hands. One groove, and at each cut another world takes the lead
    p = part('play', 0, 7, moved('play', 0))
    here = lambda f: f / FPB
    c1, c2 = (here(f) for f in F['play']['cuts'][1:])
    J = F['play']
    p.boom(0, .95, 2); p.crash(0, .85, 0, 1.2); p.stab(0, 'Dm', .4, .95, 1); p.beat(0, 'X..xo.xX', TAIKO, .8, 0); p.beat(0, 'X...x...', BIG, .9, 0); p.beat(0, '..x...x.', IRON(1.2, .2), .7, 0)
    p.low(0, 38, 2, .85, 2); p.spic(0, [38, None, 38, 41, 38, None, 43, 44], .95, 3, 'celli'); p.spic(0, [50, 50, 62, 50, 53, 50, 62, 56], .9, 1)
    for b, m in [(0, 62), (.25, 62), (here(J['crate']['counter']), 69), (here(J['crate']['hit']), 74)]:  # iron: the lead plays what the hands do
        p.mallet('steel', b, m, .95, 4, 'lead', -.1); p.mallet('steel', b + .015, m + 12, .8, 0, 'lead', .2); p.line('bones', b, [(m - 12, .3)], .85, -1, 'lead')
    p.beat(here(J['crate']['hit']), 'X', BIG, 1.1, 5); p.stab(here(J['crate']['hit']), 'Dm', .3, .95, 3)
    d, fly, down = here(J['dunes']['whip']), here(J['dunes']['catches']), here(J['dunes']['feet'][0])
    p.boom(c1, .8, 2, 44); p.low(c1, 33, c2 - c1, .8, 1); p.beat(c1, 'X..x..x.X..x', fr('dum', .1), .85, 3); p.beat(c1, '..x.xx..x.xx', fr('tek', .3), .7, 0); p.spic(c1, [45, 57, 45, 58] * 3, .7, -2, 'celli')
    up = [57, 58, 61, 62, 64, 65, 69, 70, 73, 74, 76, 81]  # he is pulled up through the air
    for k, m in enumerate(up):
        p.pick('lute', fly + (down - fly) * k / len(up), m + 12, .6 + .03 * k, 0, 'lead'); p.put('strings', fly + (down - fly) * k / len(up), lambda m=m, k=k: short('violins', m + 12, .7, k) * worth('short', 'violins', round(m / 6) * 6 + 12), -1)
    p.line('duduk', d, [(69, fly - d), (74, .5), (77, .5), (76, down - fly - 1), (81, c2 - down)], .85, 5, 'lead', shape=[(0, .5), (.7, 1), (1, .9)]); p.sing(fly, [57, 64, 69], c2 - fly, .6, -1, shape=[(0, .2), (1, 1)])
    g = here(J['nalati']['hit'])
    p.boom(c2, .9, 3); p.crash(c2, .7, 0, 1.4); p.beat(c2, 'X.xxX.xxX.x', TAIKO, .95, 4); p.beat(c2, 'x.xxx.xxx.x', fr('dum', -.2), .8, 1); p.low(c2, 38, g - c2, .9, 2); p.spic(c2, [50, None, 50, 62, 50, None, 50, 57, 50, None, 50], .95, 2)
    p.line('fiddle', c2, [(74, .25), (76, .25), (77, .5), (81, .5), (82, g - c2 - 1.5)], .95, 6, 'lead'); p.line('horns', c2, [(62, .5), (65, .5), (69, g - c2 - 1)], .9, 2, 'brass', shape=[(0, .6), (1, 1)])
    p.beat(g, 'X', BIG, 1.2, 8); p.boom(g, 1, 5, 38); p.stab(g, 'Dm', .3, 1, 4); p.crash(g, .8, 2, 1.2)

    # === the five fights, four beats each: something comes (a beat and a half), a breath held (one), and the blow on the fourth
    # beat. Each is another world's music, and each lands a step higher; `fight` is what leads up, `blow` the hit and its tail
    def blow(i, h, ch, r, top, who, beats=.45):
        k = i / 4
        p = part(f'blow-{i + 1}', h, h + 1)
        p.boom(h, 1, 4 + k, 40 - i); p.beat(h, 'X', BIG, 1.2, 9); p.crash(h, .8 + .2 * k, 2 + k, 1 + .5 * k); p.stab(h, ch, beats, 1, 4 + k); p.low(h, r, beats, 1, 3)
        p.sing(h, [q + 12 for q in CH[ch][1:]], beats, .9, 1 + k)
        for w_, up_, lv in who:
            p.line(w_, h, [(top + up_, beats)], 1, lv, 'lead', shape=[(0, 1), (1, .6)])
        return p
    hits = [after('blows', F['blows'][z]['contact']) for z in FIGHTS]
    grow, quick = [(0, .15), (1, 1)], [(0, .4), (1, 1)]

    h = hits[0]; b = h - 3  # Pine Hollow: the King at a gallop, out of the last hoofbeat of the steppe. Horns and wood
    p = part('fight-1', b, h)
    p.beat(b, 'X.xxX.xx', TOM, .75, 2); p.beat(b, 'X...X...', BIG, .8, 2); p.beat(b, 'x.xxx.xx', fr('wood', -.3), .6, -2); p.spic(b, [38, None, 38, 41, 38, None], .8, 1, 'celli')
    p.line('horns', b, [(50, .5), (53, .5), (56, .45)], .85, 4, 'lead', shape=quick); p.line('bones', b, [(38, 1.45)], .7, 0, 'brass', shape=grow); p.line('violins', b + 1.5, [(81, 1)], .35, -7, shape=[(0, 1), (1, .5)], trem=12)
    p.line('horns', b + 2.5, [(62, .25), (65, .2)], .9, 3, 'lead'); p.beat(b + 2.5, 'xX', TAIKO, .8, 2)
    p = blow(0, h, 'Dm', 38, 69, [('horns', 0, 7), ('bones', -12, 4)])
    p.beat(h + .5, '.o', TOM, .7, 0)

    h = hits[1]; b = h - 3  # Brasscap: she rises out of the canyon; one man, one guitar string, one bullet
    p = part('fight-2', b, h)
    for x, m, v in [(0, 57, .9), (.5, 58, .8), (.75, 57, .7), (1, 61, .9), (1.5, 64, .75)]:
        p.pick('twang', b + x, m, v, 4, 'lead', 2.4)
    p.line('growl', b, [(33, 1.5)], .95, 3, 'brass', shape=grow); p.line('violins', b, [(88, 1.5)], .5, -5, shape=grow, trem=10); p.line('violins', b, [(89, 1.5)], .45, -7, shape=grow, trem=11); p.beat(b, 'x..xx.', fr('clap'), .6, -2); p.beat(b, 'X.....', BIG, .8, 2)
    p.mallet('bell', b + 1.5, 69, .5, -2); p.pick('twang', b + 2.25, 69, .6, 2, 'lead', 1)
    p.line('trumpets', b + 2.5, [(73, .25), (76, .2)], .9, 3, 'lead'); p.beat(b + 2.5, 'oxxX', fr('snare'), .7, 0, .125)
    p = blow(1, h, 'A', 33, 74, [('trumpets', 2, 7), ('trumpets', -10, 4), ('horns', -10, 3)])
    for j, m in enumerate([93, 89, 85, 81, 77, 73]):  # her blades come down
        p.mallet('glass', h + .12 + .13 * j, m, .8, -1, 'keys', .5 - .2 * j)

    h = hits[4]; b = h - 3; leap = after('blows', F['blows']['sky']['leaps'])  # Sky Reach, the last and biggest: air and voices, a long jump
    p = part('fight-5', b, h)
    p.sing(b, [58, 65, 70], 1.5, .6, 2, 'choir', grow); p.line('flute', b, [(74, .5), (77, .25), (79, .25), (77, .45)], .7, 2, 'lead'); p.arp(b, [46, 53, 58, 62, 65, 70], .6, -2); p.low(b, 34, 1.5, .6, -1, grow)
    p.beat(b + 1.5, 'x.x.', fr('dum'), .6, 0)
    p.sing(leap, [57, 61, 64, 69], h - leap - .05, .9, 3, 'choir', grow); p.line('violins', leap, [(69, .2), (71, .2), (73, .2), (76, h - leap - .65)], .9, 4, 'lead', 12, shape=quick); p.line('violas', leap, [(57, h - leap)], .7, 0, shape=grow, trem=12)
    p.roll(leap, h - leap, 45, .2, 1, 2); p.swell(h, h - leap + .3, 1, 2); p.beat(h - .5, 'xxXX', TAIKO, 1, 4, .125)
    p = blow(4, h, 'D', 26, 81, [('trumpets', 0, 7), ('horns', -12, 8), ('violins', 12, 6), ('bones', -24, 6), ('horns', -7, 4)], .8)
    p.boom(h, 1, 7, 34); p.beat(h, 'X', TAIKO, 1.2, 7); p.sing(h, [74, 78, 81, 86], .85, 1, 5); p.low(h, 38, .8, 1, 5); p.mallet('bell', h, 74, 1, 3); p.mallet('bell', h, 62, 1, 3)

    h = hits[3]; b = h - 3; leap = after('blows', F['blows']['drift']['leaps'])  # Driftwood: from inside the mouth. Wood, water, deep voices
    p = part('fight-4', b, h)
    for j, m in enumerate([41, 48, 44, 41, 47, 44]):
        p.mallet('marimba', b + j * .25, m + 12, .8, 3, 'lead', -.2); p.mallet('marimba', b + j * .25, m + 24, .5, -3, 'lead', .3)
    p.sing(b, [29, 36, 41], 1.5, .9, 4, 'basso', grow); p.line('bones', b, [(41, .75), (42, .7)], .8, 1, 'brass', shape=quick); p.beat(b, 'X..X..', BIG, .9, 3)
    p.mallet('marimba', b + 1.5, 77, .5, 0, 'lead'); p.mallet('marimba', b + 1.75, 72, .4, -2, 'lead')
    p.line('horns', leap, [(65, .25), (68, .25), (72, h - leap - .55)], .95, 4, 'lead', shape=quick); p.beat(leap, 'xxX', TAIKO, .9, 2); p.roll(leap, h - leap, 41, .2, .8, 0)
    p = blow(3, h, 'F', 29, 79, [('horns', -14, 7), ('trumpets', -2, 6), ('bones', -26, 5)], .5)
    p.beat(h + .06, 'X', TOM, 1, 4); p.sing(h, [29, 41], .6, 1, 5, 'basso'); p.beat(after('blows', F['blows']['drift']['bossDown']), 'X', BIG, .8, 3)

    h = hits[2]; b = h - 3; leap = after('blows', F['blows']['moss']['leaps'])  # Mossgate: the smallest of them, with a light, under the biggest shadow
    p = part('fight-3', b, h)
    for x, m in [(0, 86), (.5, 81), (.75, 83), (1, 81), (1.5, 78), (1.75, 74)]:  # the hook, as a music box has it
        p.mallet('musicbox', b + x, m, .6, 1, 'lead')
    p.line('growl', b, [(26, 2.1)], .9, 2, 'brass', shape=[(0, .3), (.6, 1), (1, .2)]); p.sing(b, [38, 39], 2, .7, 0, 'basso', [(0, .4), (.7, 1), (1, .2)]); p.beat(b, '.X...X', BIG, .75, 1)
    p.line('violas', leap, [(62, h - leap)], .7, 0, shape=grow, trem=12); p.line('violins', leap, [(69, .2), (71, .15), (73, h - leap - .4)], .9, 3, 'lead', 12, shape=quick); p.sing(leap, [57, 64, 69, 73], h - leap - .05, .9, 2, 'choir', grow)
    p.roll(leap, h - leap, 46, .2, .9, 1); p.swell(h, h - leap + .3, .9, 1)
    p = blow(2, h, 'Bb', 34, 77, [('trumpets', 0, 5), ('violins', 12, 6), ('horns', -12, 5)], .55)
    p.sing(h, [74, 77], .7, 1, 4); p.mallet('bell', h, 70, .9, 1)

    # === b129 the eyes: one more note with each pair
    p = part('eyes-1', 129.01, 132)
    dark = after('eyes', F['eyes']['dark'])
    open_ = {k: after('eyes', f) for k, f in F['eyes']['opens'].items()}
    shut = after('eyes', F['eyes']['pupils'])
    p.line('basses', open_['pine'], [(38, shut - open_['pine'])], .6, -2, 'low', shape=[(0, .1), (1, 1)], trem=8); p.sing(open_['crate'], [38, 45], shut - open_['crate'], .6, -4, 'basso', [(0, .05), (1, 1)])
    notes = dict(pine=62, crate=63, dunes=69, brass=70, sky=75, drift=76, nalati=81, moss=82)
    for i, (z, b) in enumerate(open_.items()):
        q = notes[z]
        g = p if i < 4 else None
        if g:
            g.line('violas' if q < 66 else 'violins', b, [(q, shut - b)], .6, 0 + i, trem=9, shape=[(0, 1), (.12, .3), (1, .8)]); god(g, z, b, .45, .8 + .06 * i, 3 + i); g.mallet('bell', b, q, .6, -3 + i, seat=-.5 + i / 4); g.beat(b, 'X', BIG, .6 + .1 * i, 0 + i); g.sing(b, [q - 12], shut - b, .5, -5 + i)
    p = part('eyes-2', 132, 135)
    for z in ('sky', 'drift', 'nalati', 'moss'):
        q, b = notes[z], open_[z]
        god(p, z, b, .9, 1, 3)
        p.line('violins', b, [(q, shut - b)], .8, 1, trem=11); p.sing(b, [q - 12], shut - b, .8, 0); p.mallet('bell', b, q - 12, .8, -1)
    for q in (26, 38, 39):
        p.line('growl', open_['sky'], [(q, shut - open_['sky'])], 1, 2, 'brass')
    p.stab(open_['sky'], 'Dm', .9, 1, 1); p.boom(open_['sky'], 1, 5, 36); p.beat(open_['sky'], 'X', BIG, 1.1, 5); p.line('basses', open_['sky'], [(26, shut - open_['sky'])], 1, 4, 'low'); p.crash(open_['sky'], .8, 0)
    for q in (62, 63, 69, 70, 75, 76, 81, 82):  # the pupils close: the cluster squeezed to one point, and let grow
        p.put('strings', shut, lambda q=q: short('violins', q + 12, 1, q, .05) * worth('short', 'violins', 84), 3)
    p.boom(shut, .6, -2, 36)
    p.line('violins', shut + .55, [(81, 1.4)], .7, -1, shape=[(0, .05), (1, 1)], trem=12); p.line('violins', shut + .55, [(82, 1.4)], .7, -3, shape=[(0, .05), (1, 1)], trem=13); p.line('growl', shut + .55, [(33, 1.4)], .9, 0, 'brass', shape=[(0, .05), (1, 1)]); p.sing(shut + .55, [57, 58, 64], 1.4, .7, 0, 'choir', [(0, 0), (1, 1)]); p.roll(shut + .65, 1.3, 45, .05, .7, 0); p.swell(134.95, 1.3, .9, 0)

    # === b135 the crowd: the piano again, in the major; it all lifts
    p = part('crowd', 135, 138)
    for b, m, v in [(135, 62, .55), (136, 69, .6), (137.5, 71, .55)]:
        p.pick('piano', b, m, v, 2, 'keys', 3); p.pick('harp', b, m + 12, v, -2, secs=2.5)
    p.pick('piano', 135, 43, .5, -1, 'keys', 3); p.pick('piano', 136.5, 40, .5, -1, 'keys', 3)
    p.sing(135, [55, 62], 1.6, .35, -2, 'hum'); p.sing(136.5, [52, 59, 67], 1.6, .4, -2, 'hum'); p.low(135, 43, 1.5, .4, -3); p.low(136.5, 40, 1.5, .5, -2)
    f0 = after('scatter', F['scatter']['first'])
    p.pad(f0, 'Em7', 138 - f0, .45, -3, shape=[(0, .2), (1, 1)]); p.arp(f0 - f0 % .25 + .25, [64, 67, 71, 74, 76, 79, 83], .5, -4); p.beat(137, 'o.o.', TAIKO, .5, -3)
    p = part('lift', 138, 140)
    p.pad(138, 'Asus', 1, .65, 0); p.pad(139, 'A', 1, .75, 1); p.low(138, 45, 2, .7, 1, [(0, .5), (1, 1)]); p.sing(138, [69, 74, 76], 1, .6, 0); p.sing(139, [69, 73, 76], 1, .8, 1)
    p.line('violins', 138, [(81, .5), (83, .5), (85, .5), (88, .5)], .8, 3); p.arp(138, [57, 64, 69, 73, 76, 81, 85, 88], .6, -2); p.spic(138, [57, 57, 69, 57, 64, 57, 69, 64], .7, 1)
    p.beat(138, 'x.xxxxXx', TAIKO, .7, 0); p.roll(138, 2, 45, .1, .9, 0); p.swell(140, 2, 1, 1); p.line('horns', 138.5, [(57, .5), (59, .5), (61, .5)], .8, 1, 'brass')

    # === b140 the title: the hook, whole, and home
    p = part('title', 140, 145)
    home = [(62, 1), (69, 1.5), (71, .5), (69, 1), (71, .5), (73, .5)]
    for who, up, lv in [('horns', 0, 6), ('horns', -12, 4), ('trumpets', 0, 2), ('bones', -12, 1)]:
        p.line(who, 140, home, 1, lv, 'lead', up)
    p.line('violins', 140, home, 1, 5, 'lead', 12); p.line('violins', 140, home, .95, 1, 'lead', 24)
    t = 140
    for m, n in home:
        p.mallet('glock', t, m + 12, .7, -2); p.mallet('bell', t, m, .7, -2); t += n
    for b, ch, r, n in [(140, 'D', 38, 2), (142, 'G', 43, 1), (143, 'D/F#', 42, 1), (144, 'Em7', 40, .5), (144.5, 'A', 45, .5)]:
        p.pad(b, ch, n, .8, 1); p.low(b, r, n, .95, 4); p.sing(b, [q + 12 for q in CH[ch][1:]], n, .95, 3); p.stab(b, ch, n * .8, .9, -1); p.spic(b, [r + 12, r + 24, r + 19, r + 24, r + 12, r + 24, r + 19, r + 26][:int(n * 4)], .95, 2)
    p.boom(140, 1, 3, 37); p.crash(140, 1, 1); p.boom(142, .7, -1); p.boom(144, .8, 0); p.beat(140, 'X..x..x.X..x..x.XxXx', BIG, .95, 2); p.beat(140, '..x.x.xx..x.x.xxxxXX', TAIKO, .9, 2); p.beat(140, 'x.xxx.xxx.xxx.xxxxxx', fr('tek', .3), .5, -2); p.swell(145, 1, .9, 1); p.roll(144, 1, 45, .4, 1, 1)

    p = part('home', 145, 150)
    fade = [(0, 1), (.3, .8), (1, .1)]
    p.boom(145, 1, 4, 37); p.crash(145, 1, 2); p.beat(145, 'X', BIG, 1.2, 5)
    for who, ms, lv in [('horns', [50, 57, 62, 66], 3), ('trumpets', [69, 74], 1), ('bones', [38, 45, 50], 3)]:
        for q in ms:
            p.line(who, 145, [(q, 2.2)], 1, lv, 'brass', shape=fade)
    p.pad(145, 'D', 3, .9, 2, shape=fade); p.line('violins', 145, [(86, 2.6)], .9, 4, shape=fade); p.line('violins', 145, [(74, 2.6)], .9, 2, shape=fade); p.low(145, 38, 2.6, .95, 4, fade); p.sing(145, [62, 69, 74, 78], 2.8, .95, 3, shape=fade)
    p.arp(145, [62, 66, 69, 74, 78, 81, 86, 90], .7, 0); p.mallet('bell', 145, 62, .9, 2)
    for b, m, v in [(147.25, 74, .5), (147.75, 81, .55), (148.5, 83, .45), (148.75, 81, .5)]:  # what the piano played on Earth, healed
        p.mallet('musicbox', b, m, v, 1, 'keys'); p.pick('piano', b, m - 12, v * .8, -4, 'keys', 2)
    p.sing(147, [50, 57, 62], 2.6, .25, -4, 'hum', [(0, .3), (.3, 1), (1, 0)])
    return parts


def loud(x):
    """K-weighted loudness of a stretch, LUFS without the gate"""
    y = eq(x, shelf(1500, 4))
    y = hp(y, 60)
    return -.691 + 10 * np.log10((y ** 2).sum(1).mean() + 1e-12)


def finish(p):
    """a part played, in its hall: (everything, the lead alone), and each group's loudness for the log"""
    bus = p.play()
    send = np.zeros((p.n, 2))
    for g, x in bus.items():
        send += hp(x, 110 if g in ('booms', 'drums') else 180) * GROUPS[g]
    short_ = p.name.startswith('blow') and p.name != 'blow-8'
    tail = wet(np.concatenate([np.zeros((int(.018 * SR), 2)), send])[:p.n], rt=1.5 if short_ else 2.5) * .9
    if 'far' in bus:
        bus['far'], tail = lp(bus['far'], 1800) * .25, lp(tail, 3200)
    k = int((p.z - p.a) * B * SR)
    whole = sum(bus.values()) + tail
    if p.name == 'elder':  # its last chord makes way for the birds
        whole[k:] *= np.interp(np.arange(len(whole) - k) / SR, [0, .5, 1.1], [1, .22, 0])[:, None]
    if p.name == 'gods':  # shut off with the picture, so the elder has room
        whole[k:] *= np.clip(1 - np.arange(len(whole) - k) / (.3 * SR), 0, 1)[:, None] ** 2
    lv = loud(whole[:k])
    return p.name, p.a + p.move, p.z + p.move, whole / db(lv), bus.get('lead', np.zeros((1, 2))) / db(lv), ' '.join(f'{g} {loud(x[:k]) - lv:.0f}' for g, x in bus.items())


PARTS = []


def one(i):
    return finish(PARTS[i])


def render(out, only=(), say=print):
    """plays the parts, six at a time, and keeps each at 0 LUFS in <out>/<part>.npz; mix.py gives them their loudness"""
    PARTS[:] = compose()
    todo = [i for i, p in enumerate(PARTS) if not only or p.name in only]
    with mp.get_context('fork').Pool(min(6, len(todo))) as pool:
        for name, a, z, whole, lead, log in pool.imap(one, todo):
            np.savez(out / f'{name}.npz', a=a, z=z, whole=whole.astype(np.float32), lead=lead.astype(np.float32))
            say(f'  {name:9s} {log}')
    (out / 'parts.json').write_text(json.dumps([p.name for p in PARTS]))


def assemble(out, levels, what='whole'):
    """the parts at their loudness, in their places"""
    y = np.zeros((N, 2))
    for name in json.loads((out / 'parts.json').read_text()):
        d = np.load(out / f'{name}.npz')
        x, i = d[what], round(float(d['a']) * B * SR)
        k = min(len(x), N - i)
        y[i:i + k] += x[:k] * db(levels[name])
    return y


if __name__ == '__main__':
    to = Path(sys.argv[1])
    to.mkdir(parents=True, exist_ok=True)
    render(to, sys.argv[2:])
