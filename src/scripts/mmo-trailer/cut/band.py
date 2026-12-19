"""The trailer's orchestra, made from nothing but arithmetic: numpy in, stereo sound out. No samples, no downloads.

Three ways of making a sound, and everything is one of them:
  play()   bowed, blown and sung: several players, each with their own tuning, drift, vibrato, lateness and seat;
           a tone that gets brighter as it gets louder; notes joined by a slide, as a section joins them
  ring()   plucked and struck: the modes of a string, a bar, a bell, a plate, each dying at its own speed
  skin()   drums: the modes of a membrane, falling in pitch, with the stick's own noise
All take a `key`, which seeds their small differences: no two hits are the same, and every render is.
Times are seconds; pitches are midi numbers; results start at the note's own time."""
import zlib
from functools import lru_cache
import numpy as np
from scipy.signal import butter, oaconvolve, sosfilt

SR = 48000  # samples a second, everywhere
TAB = 4096


def rng(*key):
    return np.random.default_rng(zlib.crc32(repr(key).encode()))


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def db(x):
    return 10 ** (x / 20)


# ---------------------------------------------------------------- filters
def peak(f, q, g):
    w, a = 2 * np.pi * f / SR, 10 ** (g / 40)
    al, c = np.sin(w) / (2 * q), np.cos(w)
    b = np.array([1 + al * a, -2 * c, 1 - al * a, 1 + al / a, -2 * c, 1 - al / a])
    return b / b[3]


def shelf(f, g, high=True):
    w, a = 2 * np.pi * f / SR, 10 ** (g / 40)
    c, s = np.cos(w), np.sin(w) / 2 * 2 ** .5
    k, r = (1 if high else -1), 2 * a ** .5 * s
    b = np.array([a * ((a + 1) + k * (a - 1) * c + r), -2 * k * a * ((a - 1) + k * (a + 1) * c), a * ((a + 1) + k * (a - 1) * c - r),
                  (a + 1) - k * (a - 1) * c + r, 2 * k * ((a - 1) - k * (a + 1) * c), (a + 1) - k * (a - 1) * c - r])
    return b / b[3]


def eq(x, *sos):
    return sosfilt(np.vstack(sos), x, axis=0)


def lp(x, f, n=2):
    return sosfilt(butter(n, f, 'low', fs=SR, output='sos'), x, axis=0)


def hp(x, f, n=2):
    return sosfilt(butter(n, f, 'high', fs=SR, output='sos'), x, axis=0)


def bp(x, a, z, n=2):
    return sosfilt(butter(n, [a, z], 'band', fs=SR, output='sos'), x, axis=0)


def sweep_lp(x, cut):
    """a low-pass whose corner moves: `cut` is a list of (seconds, Hz). Blends of fixed filters, so it never rings"""
    fs = np.geomspace(150, 18000, 12)
    t = np.arange(len(x)) / SR
    want = np.interp(np.log(np.interp(t, *zip(*cut))), np.log(fs), np.arange(12))
    out = np.zeros_like(x)
    for i, f in enumerate(fs):
        g = np.clip(1 - np.abs(want - i), 0, 1)
        if g.any():
            out += (lp(x, f) if f < 17000 else x) * (g[:, None] if x.ndim > 1 else g)
    return out


def pan(x, p):
    """one line into two, equal power; p from -1 to 1. The far ear hears it up to 0.4 ms late"""
    a = (np.clip(p, -1, 1) + 1) * np.pi / 4
    d = int(abs(p) * 0.0004 * SR)
    late = np.concatenate([np.zeros(d), x[:len(x) - d]]) if d else x
    return np.stack([(late if p > 0 else x) * np.cos(a), (late if p < 0 else x) * np.sin(a)], 1) * 2 ** .5


def wander(n, rate, r, smooth=True):
    """a slow random line between about -1 and 1, `rate` turns a second"""
    k = max(2, int(n / SR * rate) + 3)
    p = r.normal(0, 0.6, k)
    x = np.linspace(0, k - 1.001, n)
    i = x.astype(int)
    f = x - i
    f = f * f * (3 - 2 * f) if smooth else f
    return p[i] * (1 - f) + p[np.minimum(i + 1, k - 1)] * f


# ---------------------------------------------------------------- bowed, blown, sung
@lru_cache(maxsize=None)
def tables(kind, top):
    """one cycle at six loudnesses, with no harmonic over 15 kHz at `top` Hz"""
    n = max(1, min(80, int(15000 / top)))
    k = np.arange(1, n + 1)
    out = []
    for i in range(6):
        v = i / 5
        f = k * top
        if kind == 'bow':
            a = k ** -(1.75 - 0.75 * v) * (1 + 0.5 * np.sin(k * 2.1))
        elif kind == 'horn':
            a = np.exp(-f / (260 + 1500 * v ** 1.4)) * (k ** -0.15)
        elif kind == 'bone':
            a = np.exp(-f / (330 + 2300 * v ** 1.3)) * (k ** -0.1)
        elif kind == 'trumpet':
            a = np.exp(-f / (620 + 3000 * v ** 1.2))
        elif kind == 'voice':
            a = k ** -(1.9 - 0.7 * v)
        elif kind == 'flute':
            a = np.array([1, 0.28 + 0.4 * v, 0.16 + 0.22 * v, 0.04 + 0.1 * v, 0.02 + 0.05 * v, 0.01 + 0.02 * v] + [0.0] * 80)[:n]
        elif kind == 'reed':
            a = k ** -(1.5 - 0.5 * v) * np.where(k % 2, 1, 0.45)
        elif kind == 'saw':
            a = 1.0 / k
        spec = np.zeros(TAB // 2 + 1, complex)
        spec[1:n + 1] = a * np.exp(1j * rng(kind, 1).uniform(0, 6.28, n) * (0.35 if kind in ('horn', 'bone', 'trumpet') else 1))
        w = np.fft.irfft(spec) * TAB / 2
        out.append(np.append(w, w[0]) / np.sqrt((w ** 2).mean()))
    return np.array(out)


SPEC = {
    # kind, players, cents apart, vibrato (Hz, cents, starts s), drift cents, lateness s, attack, release, seat, width, bow or breath noise
    'violins': dict(kind='bow', n=9, apart=7, vib=(5.6, 14, .18), drift=5, late=.028, a=.09, r=.28, seat=-.5, wide=.5, air=.05, glide=.05,
                    body=[peak(290, 1.2, 3), peak(520, 1.5, 2), peak(1100, 1, -2), peak(2700, .9, 3.5), shelf(7500, -8)]),
    'violas': dict(kind='bow', n=7, apart=7, vib=(5.2, 13, .2), drift=5, late=.03, a=.1, r=.3, seat=.15, wide=.4, air=.04, glide=.05,
                   body=[peak(230, 1.2, 3), peak(450, 1.5, 2), peak(1500, 1, -2), peak(2300, 1, 2), shelf(6000, -9)]),
    'celli': dict(kind='bow', n=7, apart=6, vib=(5, 13, .2), drift=5, late=.03, a=.1, r=.32, seat=.45, wide=.4, air=.035, glide=.06,
                  body=[peak(115, 1.2, 2), peak(220, 1.2, 3), peak(650, 1.2, 1.5), peak(1800, 1, 2), shelf(5000, -10)]),
    'basses': dict(kind='bow', n=5, apart=5, vib=(4.4, 7, .3), drift=4, late=.03, a=.09, r=.3, seat=.55, wide=.3, air=.03, glide=.06,
                   body=[peak(70, 1, 2), peak(160, 1.2, 3), peak(700, 1, 2), shelf(3200, -8)]),
    'horns': dict(kind='horn', n=6, apart=5, vib=(4.8, 4, .4), drift=4, late=.024, a=.055, r=.22, seat=-.2, wide=.35, air=.02, glide=.03, scoop=-35,
                  body=[peak(370, 1.2, 3), peak(800, 1.4, 2.5), peak(2600, 1, 2)]),
    'bones': dict(kind='bone', n=5, apart=5, vib=(4.8, 2, .5), drift=4, late=.02, a=.04, r=.18, seat=.3, wide=.3, air=.02, glide=.03, scoop=-25,
                  body=[peak(520, 1.2, 3), peak(1500, 1.2, 2.5)]),
    'trumpets': dict(kind='trumpet', n=4, apart=5, vib=(5.4, 7, .3), drift=3, late=.018, a=.03, r=.15, seat=.15, wide=.3, air=.02, glide=.025, scoop=-25,
                     body=[peak(1250, 1.1, 3), peak(2500, 1.3, 2), shelf(8000, -6)]),
    'choir': dict(kind='voice', n=14, apart=13, vib=(5.3, 26, .25), drift=9, late=.06, a=.2, r=.45, seat=0, wide=.85, air=.1, glide=.08, sung='ah'),
    'hum': dict(kind='voice', n=10, apart=11, vib=(5, 18, .3), drift=9, late=.07, a=.35, r=.6, seat=0, wide=.8, air=.08, glide=.1, sung='oo'),
    'basso': dict(kind='voice', n=9, apart=10, vib=(4.8, 16, .3), drift=8, late=.05, a=.12, r=.4, seat=0, wide=.7, air=.08, glide=.08, sung='oh'),
    'flute': dict(kind='flute', n=1, apart=0, vib=(5.1, 16, .22), drift=5, late=0, a=.05, r=.12, seat=-.1, wide=0, air=.13, glide=.03, chiff=.5,
                  body=[peak(800, .8, 2), shelf(6000, -4)]),
    'pipes': dict(kind='flute', n=3, apart=6, vib=(5.4, 13, .18), drift=5, late=.012, a=.035, r=.1, seat=-.1, wide=.3, air=.16, glide=.025, chiff=.9,
                  body=[peak(1300, .8, 3)]),
    'fiddle': dict(kind='bow', n=2, apart=5, vib=(5.8, 21, .1), drift=7, late=.01, a=.035, r=.1, seat=.1, wide=.15, air=.13, glide=.07, scoop=-60,
                   body=[peak(310, 2, 5), peak(560, 2.5, 4), peak(1150, 2, 5), peak(2300, 2, 3), shelf(6500, -7), shelf(220, -5, False)]),
    'duduk': dict(kind='reed', n=1, apart=0, vib=(4.9, 22, .2), drift=8, late=0, a=.07, r=.14, seat=.05, wide=0, air=.12, glide=.07, scoop=-70,
                  body=[peak(480, 1.4, 6), peak(1200, 1.6, 4), shelf(3200, -9)]),
    'growl': dict(kind='bone', n=7, apart=9, vib=(3, 4, 0), drift=9, late=.03, a=.05, r=.5, seat=0, wide=.7, air=.03, glide=.2, scoop=-80, rasp=.5,
                  body=[peak(120, 1, 3), peak(420, 1, 3), shelf(2600, -6)]),
}
FORMANTS = {'ah': [(720, 90, 1), (1150, 110, .55), (2750, 170, .28), (3350, 220, .2), (4500, 400, .06)],
            'oh': [(470, 80, 1), (830, 100, .5), (2600, 170, .14), (3200, 220, .09)],
            'oo': [(340, 70, 1), (760, 110, .25), (2500, 180, .05), (3200, 250, .03)]}


def sung(x, vowel, r):
    out = np.zeros_like(x)
    for f, wide, g in FORMANTS[vowel]:
        f *= r.uniform(.96, 1.05)
        out += bp(x, f - wide, f + wide, 1) * g
    return out * 2.4


def play(who, notes, vel=.6, key=0, shape=None, trem=0, **over):
    """notes: [(start s, length s, midi, loudness 0-1.3)]. `shape`: [(share of the whole, level)], a swell over all of
    them. `trem`: bow strokes a second. Returns stereo, starting at time 0, and as long as the last note and its tail"""
    s = {**SPEC[who], **over}
    r = rng(who, key, round(notes[0][2], 2), round(notes[0][1], 3))
    end = max(a + d for a, d, *_ in notes)
    n = int((end + s['r'] * 3) * SR)
    top = hz(max(m for _, _, m, *_ in notes) + .6)
    tab = tables(s['kind'], round(top, 1))
    ct = np.arange(0, n + 240, 240) / SR  # the slow lines are worked out 200 times a second
    t = np.arange(n)
    two = np.zeros((n, 2))
    if shape:
        xs, ys = zip(*shape)
        swell = np.interp(ct / end, xs, ys)
    else:
        swell = np.ones(len(ct))
    for p in range(s['n']):
        off = r.uniform(0, s['late']) if s['late'] else 0
        pitch, loud, shake = np.zeros(len(ct)), np.zeros(len(ct)), np.zeros(len(ct))
        for i, (a, d, m, *v) in enumerate(notes):
            a = a + off * (1 if i == 0 else r.uniform(.2, 1))
            joined = i and a - s['late'] - (notes[i - 1][0] + notes[i - 1][1]) < .03
            on = ct >= a
            prev = notes[i - 1][2] if joined else m + s.get('scoop', 0) / 100
            g = s['glide'] * r.uniform(.7, 1.3) * (1 if joined else .8)
            pitch[on] = (m + (prev - m) * np.exp(-((ct[on] - a) / g) * 2.2))
            lv = (v[0] if v else 1)
            atk = s['a'] * r.uniform(.8, 1.25) * (.45 if joined else 1)
            rise = np.clip((ct - a) / atk, 0, 1) ** .8
            fall = np.where(ct < a + d, 1, np.exp(-(ct - a - d) / s['r'] * 2.6))
            e = lv * rise * fall * (1 - .12 * np.clip((ct - a) / max(d, .2), 0, 1))
            if not joined:
                e *= 1 + .25 * np.exp(-((ct - a - atk) / .07) ** 2)
            loud = np.where(on, np.maximum(e, loud * np.exp(-np.clip(ct - a, 0, None) / .035) if joined else np.maximum(0, loud)), loud)
            depth = np.clip((ct - a - s['vib'][2]) / .3, 0, 1)
            shake[on] = depth[on]
        if not on.all():
            pitch[pitch == 0] = notes[0][2] + s.get('scoop', 0) / 100
        rate = s['vib'][0] * r.uniform(.92, 1.08)
        vib = np.sin(2 * np.pi * np.cumsum(rate * (1 + .12 * wander(len(ct), 300, r))) / 200 + r.uniform(0, 6.28))
        cents = r.normal(0, 1) * s['apart'] * .7 + s['drift'] * wander(len(ct), 240, r) + s['vib'][1] * vib * shake * r.uniform(.75, 1.25)
        level = loud * swell * vel * (1 + .07 * wander(len(ct), 900, r)) * (1 + .05 * vib * shake)
        if trem:
            level *= .45 + .55 * np.abs(np.sin(np.pi * (ct * trem * r.uniform(.94, 1.06) + r.uniform()))) ** .7
        if s.get('rasp'):
            level *= 1 - s['rasp'] * .5 * (1 + np.sin(2 * np.pi * np.cumsum(np.full(len(ct), r.uniform(21, 27))) / 200))
        f = np.interp(t, ct * SR, hz(pitch + cents / 100))
        ph = np.cumsum(f) / SR + r.uniform()
        lv = np.interp(t, ct * SR, level)
        x = (ph % 1) * TAB
        i = np.minimum(x.astype(np.int32), TAB - 1)
        fr = x - i
        b = np.clip(lv, 0, 1) ** .8 * 4.999
        j = b.astype(np.int32)
        bf = b - j
        w0, w1 = tab[j, i] * (1 - fr) + tab[j, i + 1] * fr, tab[j + 1, i] * (1 - fr) + tab[j + 1, i + 1] * fr
        y = (w0 * (1 - bf) + w1 * bf) * lv
        seat = s['seat'] + s['wide'] * ((p + .5) / s['n'] * 2 - 1) * .9 if s['n'] > 1 else s['seat']
        if s.get('sung'):
            y = sung(y, s['sung'], r)
        two += pan(y, seat)
    two /= s['n'] ** .5
    air = r.normal(0, 1, (n, 2)) * np.interp(t, ct * SR, loud * swell * vel)[:, None] ** 1.3
    if s['kind'] == 'flute':
        c = hz(notes[0][2])
        air = bp(air, c * .9, min(c * 4, 12000), 1)
        if s.get('chiff'):
            e = sum(np.where(t >= a * SR, np.exp(-(t - a * SR) / (.018 * SR)), 0) for a, *_ in notes)
            air = air * (1 + s['chiff'] * 5 * e)[:, None]
    else:
        air = bp(air, 1800, 7500, 1)
    two += air * s['air']
    return eq(two, *s['body']) if s.get('body') else two


def short(who, m, vel=.6, key=0, secs=.11, seat=None):
    """a bow thrown at the string and off again: bright, then dark, a little scrape first"""
    s = SPEC[who]
    r = rng('short', who, m, key)
    n = int((secs * 4 + .05) * SR)
    t = np.arange(n) / SR
    tab = tables('bow', round(hz(m), 1))
    two = np.zeros((n, 2))
    k = 6
    for p in range(k):
        late = r.uniform(0, .013)
        f = hz(m + r.normal(0, .05))
        u = np.clip(t - late, 0, None)
        ph = (u * f * (1 + .006 * np.exp(-u / .02)) + r.uniform()) % 1 * TAB
        i = np.minimum(ph.astype(np.int32), TAB - 1)
        fr = ph - i
        e = np.clip(u / .006, 0, 1) * np.exp(-u / (secs * r.uniform(.8, 1.2)))
        b = np.clip(vel * np.exp(-u / (secs * .6)), 0, 1)
        y = (tab[1, i] * (1 - fr) + tab[1, i + 1] * fr) * (1 - b) + (tab[5, i] * (1 - fr) + tab[5, i + 1] * fr) * b
        two += pan(y * e * vel, (s['seat'] if seat is None else seat) + s['wide'] * ((p + .5) / k * 2 - 1))
    scr = bp(r.normal(0, 1, (n, 2)), 1500, 8000, 1) * (np.exp(-t / .014) * .5 * vel)[:, None]
    return eq(two / k ** .5 + scr, *s['body'])


# ---------------------------------------------------------------- plucked and struck
def ring(f, a, tau, secs, r, at=0):
    """a sum of dying sines; each is only worked out for as long as it is heard"""
    n = int(secs * SR)
    out = np.zeros(n)
    for fk, ak, tk in zip(f, a, tau):
        if fk > 17000 or abs(ak) < 1e-5:
            continue
        k = min(n, int(tk * 7.5 * SR))
        t = np.arange(k) / SR
        out[:k] += ak * np.exp(-t / tk) * np.sin(2 * np.pi * fk * t + r.uniform(0, 6.28) * at)
    return out


def click(n, r, f0, f1, tau, g):
    return bp(r.normal(0, 1, n), f0, f1, 1) * np.exp(-np.arange(n) / SR / tau) * g


def soft(x, ms=1.0):
    k = int(ms / 1000 * SR)
    e = len(x) // 3
    up, down = np.linspace(0, 1, k), np.linspace(1, 0, e) ** 1.5
    x[:k] *= up if x.ndim == 1 else up[:, None]
    x[-e:] *= down if x.ndim == 1 else down[:, None]
    return x


def pluck(kind, m, vel=.6, key=0, secs=2.2, seat=0.0):
    """harp, lute (a doubled gut string), twang (an electric guitar with a little spring), piano (felt on the hammers), koto"""
    r = rng(kind, m, key)
    f0 = hz(m + r.normal(0, .02))
    k = np.arange(1, min(45, int(15000 / f0)) + 1)
    n = int(secs * SR)
    P = {'harp': (2.2, .9, 1.6, .23, 2e-5), 'lute': (.75, .8, 1.2, .13, 4e-5), 'twang': (1.9, 1.1, .95, .11, 6e-5),
         'piano': (2.8, 1.0, 2.3, .12, 2.5e-4), 'koto': (1.2, .9, 1.1, .08, 5e-5)}[kind]
    t0, fall, tilt, at, stiff = P
    t0 *= (220 / f0) ** .45
    f = f0 * k * np.sqrt(1 + stiff * k * k)
    a = np.abs(np.sin(k * np.pi * (at + r.normal(0, .008)))) * k ** -(tilt + .9 * (1 - vel)) + 1e-4
    tau = t0 / (1 + (f / 1400) ** fall)
    x = np.zeros(n)
    for c in {'harp': (-.5, .5), 'lute': (-5, 4), 'twang': (-.4, .4), 'piano': (-.9, .1, .9), 'koto': (-.5, .6)}[kind]:
        x += ring(f * 2 ** (c / 1200), a, tau * r.uniform(.85, 1.15), secs, r, .2)
    if kind == 'twang':  # the pickup likes the middle, and the amp squeezes it
        x = np.tanh(x * 2.2) * .5
        x = eq(x, peak(2400, 1.2, 6), shelf(150, -5, False), shelf(5500, -10))
        x *= 1 - .22 * (1 + np.sin(2 * np.pi * 6.2 * np.arange(n) / SR)) * np.clip(np.arange(n) / SR / .25, 0, 1)
    x += {'harp': lambda: click(n, r, 150, 900, .012, .25), 'lute': lambda: click(n, r, 900, 5000, .006, .7), 'twang': lambda: click(n, r, 1500, 6000, .004, .5),
          'piano': lambda: click(n, r, 60, 500, .03, .5) + click(n, r, 2000, 6000, .004, .05), 'koto': lambda: click(n, r, 1200, 7000, .005, .6)}[kind]()
    if kind == 'lute':
        x = eq(x, peak(260, 1.6, 4), peak(820, 1.5, 4), shelf(6000, -6))
    if kind == 'harp':
        x = eq(x, peak(300, 1, 2), shelf(7000, -4))
    if kind == 'piano':
        x = eq(x, peak(200, 1, 2), shelf(2500, -9))
    return pan(soft(x) * vel * .6, seat + r.normal(0, .03))


BAR = {'marimba': ([1, 3.98, 9.2, 15.8], [1, .28, .09, .04], [.42, .11, .04, .02], 1.0, (700, 4000, .006, .35)),
       'kalimba': ([1, 2.0, 5.95, 13.2], [1, .12, .22, .05], [.8, .3, .12, .04], 1.6, (1500, 6000, .004, .3)),
       'musicbox': ([1, 2.0, 3.01, 6.27, 11.5], [1, .18, .1, .2, .05], [1.3, .7, .4, .25, .08], 2.6, (3000, 9000, .003, .12)),
       'celesta': ([1, 2.0, 4.0, 6.7, 10.1], [1, .22, .28, .05, .03], [1.1, .6, .35, .12, .06], 2.4, (2000, 7000, .004, .08)),
       'glock': ([1, 2.76, 5.4, 8.93], [1, .4, .22, .1], [1.6, .7, .3, .12], 3.0, (4000, 12000, .002, .15)),
       'bell': ([.5, 1, 1.19, 1.5, 2.0, 2.51, 2.67, 3.01, 4.17, 5.43], [.5, .8, .5, .25, 1, .35, .25, .3, .22, .12], [4.5, 3.2, 2.6, 2, 1.8, 1.1, .9, .7, .45, .3], 5.5, (1200, 6000, .008, .3)),
       'steel': ([1, 2.76, 4.1, 5.4, 7.2, 8.9, 11.3], [1, .7, .4, .5, .3, .25, .15], [.9, .5, .3, .28, .16, .12, .08], 1.8, (2500, 9000, .004, .9)),
       'glass': ([1, 2.32, 4.25, 6.63, 9.38], [1, .35, .2, .1, .05], [1.4, .8, .4, .2, .1], 2.6, (5000, 12000, .002, .05))}


def bar(kind, m, vel=.6, key=0, seat=0.0, secs=None):
    r = rng(kind, m, key)
    q, a, tau, s, (c0, c1, ct, cg) = BAR[kind]
    f = hz(m) * np.array(q) * (1 + r.normal(0, .0015, len(q)))
    long = (523 / hz(m)) ** .35
    a = np.array(a) * r.uniform(.8, 1.2, len(a)) * (.35 + .65 * vel) ** np.arange(len(a))
    s = secs or s
    x = ring(f, a, np.array(tau) * long, s, r, .15)
    if kind in ('bell', 'celesta', 'glock', 'glass', 'musicbox'):
        x += .6 * ring(f * 1.0013, a, np.array(tau) * long, s, r, .15)
    x += click(len(x), r, c0, c1, ct, cg * vel)
    return pan(soft(x, .6) * vel * .5, seat + r.normal(0, .02))


# ---------------------------------------------------------------- drums and metal
MEMBRANE = np.array([1, 1.59, 2.14, 2.30, 2.65, 2.92, 3.16, 3.5, 3.6, 4.06])


def skin(f0, vel=.7, key=0, secs=1.2, bend=.25, dull=1.0, stick=.5, seat=0.0, tau=.35):
    r = rng('skin', round(f0, 1), key)
    n = int(secs * SR)
    t = np.arange(n) / SR
    f0 *= r.uniform(.985, 1.015)
    fall = t + bend * vel * .03 * (1 - np.exp(-t / .03))
    x = np.zeros(n)
    for i, q in enumerate(MEMBRANE * r.uniform(.99, 1.01, 10)):
        a = (1 if i == 0 else .62 * r.uniform(.5, 1.3) * (i + 1) ** -.45 * vel ** (.4 * dull))
        x += a * np.exp(-t / (tau / (1 + i * .55 * dull))) * np.sin(2 * np.pi * f0 * q * fall + r.uniform(0, .6))
    x = np.tanh(x * .8) * 1.1
    x += click(n, r, 180, 1100, .016, .9 * vel) + click(n, r, 1800, 6500, .005, stick * 1.3 * vel)
    return pan(soft(x, .4) * vel, seat)


def drums(f0, vel=.7, key=0, n=4, loose=.009, wide=.8, **k):
    """several people hitting the same kind of drum, nearly together"""
    r = rng('drums', round(f0, 1), key)
    parts = [(0 if i == 0 else int(r.uniform(0, loose) * SR), skin(f0 * r.uniform(.95, 1.06), vel * r.uniform(.8, 1.05), (key, i), seat=wide * ((i + .5) / n * 2 - 1), **k)) for i in range(n)]
    out = np.zeros((max(o + len(x) for o, x in parts), 2))
    for o, x in parts:
        out[o:o + len(x)] += x
    return out / n ** .6


def boom(vel=.9, key=0, f0=41, secs=3.0):
    """the cinema drum: a very large skin, the room moving, and the crack that a small speaker can still give"""
    r = rng('boom', key)
    a = drums(f0 * 1.5, vel, key, 5, .012, .7, secs=secs, tau=.5, bend=.5, stick=.9)
    n = int(secs * SR)
    t = np.arange(n) / SR
    low = np.sin(2 * np.pi * (f0 * t + 6 * (1 - np.exp(-t * 14)))) * np.exp(-t / .75) * np.clip(t / .003, 0, 1)
    rum = lp(r.normal(0, 1, (n, 2)), 120, 2) * (np.exp(-t / .6))[:, None] * 2.2
    out = np.zeros((max(n, len(a)), 2))
    out[:len(a)] += a
    out[:n] += (low * .95)[:, None] * vel + rum * vel * .5
    out[:n] += bp(r.normal(0, 1, (n, 2)), 250, 2200, 1) * (np.exp(-t / .05) * .55 * vel)[:, None]
    return out


def kettle(m, vel=.6, key=0, secs=1.8, seat=.35):
    r = rng('kettle', m, key)
    f = hz(m)
    q = np.array([1, 1.504, 1.742, 2.0, 2.245, 2.494, 2.8])
    x = ring(f * q * (1 + r.normal(0, .002, 7)), [1, .65, .3, .4, .2, .2, .1], np.array([.9, .7, .35, .45, .3, .25, .2]), secs, r, .1)
    x += click(len(x), r, 120, 900, .015, .5)
    return pan(soft(x, .5) * vel * .55, seat)


def frame(kind, vel=.6, key=0, seat=0.0):
    """small hand drums: dum (the middle), tek (the rim), ka (the rim, damped), and what shakes and claps beside them"""
    r = rng(kind, key)
    if kind == 'dum':
        return skin(88, vel, key, .5, .22, 1.3, .25, seat, .16)
    n = int({'tek': .25, 'ka': .16, 'clap': .3, 'shaker': .12, 'jingle': .4, 'wood': .2, 'brush': .22, 'snare': .4, 'rim': .12}[kind] * SR)
    if kind in ('tek', 'ka'):
        g = 1 if kind == 'tek' else .6
        x = ring(np.array([410, 905, 1480, 2250, 3400]) * r.uniform(.96, 1.04), [.5, .6, .5, .4, .3], np.array([.05, .045, .03, .02, .015]) * g, n / SR, r, 1) + click(n, r, 1500, 9000, .011 * g, 1.1)
    elif kind == 'wood':
        x = ring(np.array([620, 1580, 2900]) * r.uniform(.97, 1.03), [1, .5, .3], [.05, .03, .012], n / SR, r, .3) + click(n, r, 800, 4000, .004, .5)
    elif kind == 'rim':
        x = ring(np.array([780, 1740, 3100, 4600]) * r.uniform(.98, 1.02), [.7, .8, .5, .3], [.03, .022, .012, .008], n / SR, r, 1) + click(n, r, 2500, 9000, .004, .9)
    elif kind == 'clap':
        x = sum(np.concatenate([np.zeros(o), click(n, r, 900, 4200, .03 * r.uniform(.6, 1.2), .6)])[:n] for o in r.integers(0, 900, 6))
    elif kind == 'snare':
        x = ring([188, 331, 440], [.8, .5, .3], [.09, .07, .05], n / SR, r, .2) + click(n, r, 1600, 9500, .075, 1.5)
    elif kind == 'brush':
        e = np.arange(n) / SR
        x = bp(r.normal(0, 1, n), 2500, 9500, 1) * np.clip(e / .02, 0, 1) * np.exp(-e / .045) * 1.2
    elif kind == 'shaker':
        e = np.arange(n) / SR
        x = bp(r.normal(0, 1, n), 4500, 12000, 1) * np.sin(np.pi * np.clip(e / .075, 0, 1)) ** 2 * 1.2
    else:
        x = sum(np.concatenate([np.zeros(o), ring(r.uniform(3800, 11000, 7), np.full(7, .16), np.full(7, r.uniform(.04, .12)), n / SR, r, 1)])[:n] for o in r.integers(0, 1400, 4))
    return pan(soft(x, .3) * vel * .6, seat + r.normal(0, .04))


def metal(size=1.0, vel=.7, key=0, secs=1.6, seat=0.0, hard=1.0):
    """a plate, a pipe, an anvil: partials with no family likeness"""
    r = rng('metal', round(size, 2), key)
    k = 26
    f = np.sort(r.uniform(260, 7200, k)) / size
    a = r.uniform(.2, 1, k) * (f / 600) ** -.35
    x = ring(f, a * .25, .5 * size ** .5 / (1 + (f / 1800) ** 1.1) * r.uniform(.5, 1.6, k), secs, r, 1) + click(int(secs * SR), r, 1500, 9000, .004, hard)
    return pan(soft(x, .3) * vel * .7, seat)


def cymbal(kind='crash', vel=.6, key=0, secs=4.0, rise=None):
    """crash: struck. swell: rolled with soft sticks up to `rise` seconds, and choked there"""
    r = rng('cymbal', kind, key)
    n = int((rise + .25 if kind == 'swell' else secs) * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    f = np.geomspace(340, 13500, 150) * r.uniform(.97, 1.03, 150)
    for c in (0, 1):
        x = np.zeros(n)
        for fk in f:
            tau = 1.7 / (1 + (fk / 3800) ** 1.2)
            g = r.uniform(.3, 1) * (fk / 3000) ** .25
            e = np.exp(-t / tau) * (1 - .8 * np.exp(-t / (.004 + .02 * min(1, fk / 6000)))) if kind == 'crash' else 1
            x += g * e * np.sin(2 * np.pi * fk * t + r.uniform(0, 6.28))
        hiss = bp(r.normal(0, 1, n), 3000, 14000, 1) * 9 * (np.exp(-t / .55) if kind == 'crash' else 1)
        out[:, c] = (x + hiss) * .035
    if kind == 'swell':
        k = np.clip(t / rise, 0, 1)
        e = (k ** 2.6) * (1 + .12 * wander(n, 14, r)) * np.where(t > rise, np.exp(-(t - rise) / .04), 1)
        dark = lp(out, 3500, 1)
        out = (dark * (1 - k ** 2)[:, None] + out * (k ** 2)[:, None]) * e[:, None]
    return out * vel


# ---------------------------------------------------------------- rooms
@lru_cache(maxsize=None)
def hall(rt=2.6, size=1.0, bright=1.0, seed=1):
    """an impulse response: a few walls, then a thickening tail that loses its top first"""
    r = rng('hall', seed)
    n = int(rt * 1.25 * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    edges = [20, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]
    times = [1.15, 1.2, 1.08, 1, .92, .76 * bright ** .5, .52 * bright, .32 * bright]
    for (a, z), q in zip(zip(edges, edges[1:]), times):
        b = sosfilt(butter(2, [a, z], 'band', fs=SR, output='sos'), r.normal(0, 1, (n, 2)), axis=0)
        out += b * (np.exp(-6.91 * t / (rt * q)) * np.clip(t / (.035 * size), .02, 1) ** .7)[:, None]
    for _ in range(14):
        i = int(r.uniform(.009, .075) * size * SR)
        out[i, r.integers(0, 2)] += 16 * (.02 / (i / SR + .02))
    return out / np.sqrt((out ** 2).sum() / 2)


def wet(x, **k):
    return oaconvolve(x, hall(**k), axes=0)[:len(x)]
