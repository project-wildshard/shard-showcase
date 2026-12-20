"""The flight's music and what is heard of each place, 25 s: the trailer's own tune (../cut/score.py) in a new setting,
played by the same band, written to the same 100 bpm (18 frames a beat). The wind is the lens's speed and height.

  sound.py <camera.json> <kit folder> <out.wav>      kit: the games' own effects, from ../cut/sound.mjs

-14 LUFS and the ceiling are set here too."""
import json
import multiprocessing as mp
import re
import subprocess
import sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'cut'))
import soundfile as sf  # noqa: E402
from band import SR, db, hp, lp, pan, play, rng, wander  # noqa: E402
from mix import round_off  # noqa: E402
from score import BIG, CH, HOOK, TAIKO, Part, finish, fr, loud  # noqa: E402
import world  # noqa: E402
from world import World, grains, lark, noise, whoosh, wind  # noqa: E402

FPB, B = 18, .6
CUT = 25 * SR
world.N = CUT


def b_(frame):
    return frame / FPB


def compose():
    parts = []

    def sing(ch):
        return [m + 12 for m in CH[ch][1:]]

    def part(name, a, z, level):
        parts.append((Part(name, a, z), level))
        return parts[-1][0]

    # the cloud opens on the world: wide and slow, the hook on horns
    p = part('wide', 0, 4, -17)
    rise = [(0, .35), (.35, 1), (1, .9)]
    p.boom(1, .8, -2, 38); p.swell(1, 1, .55, -3); p.crash(1, .45, -5)
    p.pad(0, 'D9', 4, .55, 0, shape=rise); p.pad(0, 'D9', 4, .45, -6, 12, shape=rise); p.low(0, 38, 4, .65, 1, rise); p.sing(0, [62, 69, 74], 4, .5, -2, shape=rise)
    p.line('horns', 1, [(62, 1), (69, 1.5), (71, .5)], .75, 6, 'lead'); p.line('horns', 1, [(62, 1), (69, 1.5), (71, .5)], .7, 2, 'lead', -12)
    p.arp(1, [62, 66, 69, 74, 78, 81, 78, 74, 69, 74, 78, 86], .5, -3); p.mallet('glock', 1, 86, .4, -8); p.mallet('glock', 3, 93, .4, -10)

    # down between the peaks and the giant trees
    p = part('dive', 4, 8, -14.5)
    run = [(79, .5), (76, .5), (78, .5), (79, .5), (83, .75), (81, .25), (83, .5), (85, .25), (86, .25)]
    p.line('violins', 4, run, .8, 4); p.line('violins', 4, run, .75, -1, up=-12); p.line('horns', 4, [(69, 1), (67, .5), (66, .5), (67, 1), (71, .5), (73, .5)], .8, 3, 'brass')
    for b, ch, r, n in [(4, 'G', 43, 1.5), (5.5, 'Em7', 40, 1), (6.5, 'Asus', 45, .75), (7.25, 'A', 45, .75)]:
        p.pad(b, ch, n, .65, 0); p.low(b, r, n, .8, 2); p.sing(b, sing(ch), n, .6, -2)
    p.spic(4, [55, 67, 62, 67] * 2 + [52, 64, 59, 64, 57, 69, 64, 73], .75, 1); p.spic(4, [43, 55] * 4 + [40, 52, 40, 52, 45, 57, 45, 57], .8, 0, 'celli')
    p.beat(4, 'X..x..x.X.x.xxXx', BIG, .6, 0); p.beat(6, 'x.x.xxxX', TAIKO, .7, 0); p.beat(4, 'x.x.x.x.x.xxxxxx', fr('shaker', .4), .4, -6); p.swell(8, 2, .8, 0); p.boom(4, .6, -3); p.roll(7, 1, 45, .1, .7, -1)

    # the road, the village, its beam
    p = part('road', 8, 16, -15.5)
    p.boom(8, .9, 0); p.crash(8, .55, -3)
    p.line('horns', 8, HOOK[:3] + [(69, 1)], .75, 4, 'lead'); p.line('fiddle', 10, [(74, .5), (76, .5), (78, 1), (76, .5), (74, .5), (71, 1), (73, .5), (74, .5), (76, 1)], .6, 5, 'lead'); p.line('flute', 10, [(86, .5), (88, .5), (90, 1), (88, .5), (86, .5), (83, 1)], .45, -4, 'lead')
    for b, ch, r, n in [(8, 'D', 38, 2), (10, 'Bm7', 47, 2), (12, 'G', 43, 2), (14, 'Asus', 45, 1), (15, 'A', 45, 1)]:
        p.pad(b, ch, n, .5, -2); p.low(b, r, n, .7, 1); c = [m + 12 for m in CH[ch]]
        for k in range(int(n * 4)):
            p.pick('lute', b + k * .25, [c[0], c[2], c[1], c[3]][k % 4], .55 if k % 4 else .75, 0, seat=-.3)
        p.spic(b, [r + 12, r + 24, r + 19, r + 24] * int(n), .6, -1, 'celli')
    p.beat(8, 'X..x..x.X..x..x.' * 2, BIG, .5, -2); p.beat(8, '..x.x.xx..x.x.xx' * 2, TAIKO, .45, -3); p.beat(8, 'xoxxxoxx' * 4, fr('shaker', .4), .45, -5); p.beat(10, '....x.......x.......x...', fr('clap'), .4, -6)
    p.sing(b_(176), [74, 81], 3, .45, -2, 'hum', [(0, 0), (.4, 1), (1, 0)]); p.mallet('bell', b_(200), 74, .6, -3); p.swell(16, 1.5, .8, 0)

    # the sea opens
    p = part('sea', 16, 20, -13.5)
    p.boom(16, 1, 2); p.crash(16, .8, 0); sea = [(76, 1), (71, .5), (74, .5), (76, 1), (78, .5), (79, .5)]
    p.line('violins', 16, sea, .85, 6, 'lead'); p.line('violins', 16, sea, .8, 2, 'lead', 12); p.line('horns', 16, sea, .8, 4, 'lead', -12)
    for b, ch, r, n in [(16, 'Em7', 40, 2), (18, 'G', 43, 1), (19, 'A', 45, 1)]:
        p.pad(b, ch, n, .7, 1); p.low(b, r, n, .85, 3); p.sing(b, sing(ch), n, .75, 1); c = [m + 12 for m in CH[ch]]
        for k in range(int(n * 4)):
            p.mallet('marimba', b + k * .25, [c[1], c[3], c[2], c[3] + 12][k % 4], .6, 0, seat=.3)
        p.spic(b, [r + 12, r + 24, r + 19, r + 24] * int(n), .75, 0)
    p.beat(16, 'X..x..X.X..x..xx', BIG, .7, 0); p.beat(16, 'x.xxx.xxx.xxx.xx', TAIKO, .6, -1); p.beat(16, 'xoxxxoxxxoxxxoxx', fr('shaker', .4), .45, -5)

    # between the islands: the band thins to the air, then fills again
    p = part('islands', 20, 27.5, -14.5)
    air = [(74, 1), (78, 1.5), (76, .5), (74, 1), (81, 1), (79, .5), (78, .5), (79, 1), (83, .5)]
    p.line('violins', 20, air, .8, 5, 'lead'); p.line('flute', 20, air, .6, 0, 'lead', 12); p.line('violins', 20, air, .7, -2, 'lead', -12)
    for b, ch, r, n in [(20, 'D/F#', 42, 2), (22, 'D9', 38, 2), (24, 'G9', 43, 2), (26, 'Asus', 45, 1.5)]:
        p.pad(b, ch, n, .6, 0); p.low(b, r, n, .65, 0); p.sing(b, sing(ch), n, .7, 1); c = [m + 24 for m in CH[ch][1:]]
        p.arp(b, ([c[0] - 12, c[1] - 12, c[2] - 12, c[0], c[1], c[2], c[1], c[0]] * 2)[:int(n * 4)], .55, 0)
        p.mallet('celesta', b, c[2], .5, -5)
    p.beat(20, 'X.....o.X.....o.X..x..o.X..x..', BIG, .5, -3); p.beat(24, 'x.xxx.xxx.xxxx', TAIKO, .5, -3); p.beat(20, 'x.o.x.o.x.o.x.o.x.oxx.oxx.oxxx', fr('shaker', .4), .4, -6); p.swell(27.5, 2, .85, 0); p.roll(26.5, 1, 45, .1, .7, -2)

    # the canyon, into the low sun: the hook, whole
    p = part('canyon', 27.5, 31, -13)
    p.boom(27.5, 1, 2); p.crash(27.5, .8, 0); big = [(62, .75), (69, 1.25), (71, .5), (69, .5), (67, .5)]
    for who, up, lv in [('horns', 0, 6), ('horns', -12, 3), ('trumpets', 0, 0)]:
        p.line(who, 27.5, big, .95, lv, 'lead', up)
    p.line('violins', 27.5, big, .85, 1, up=12)
    for k, q in enumerate([43, 55, 50, 55, 43, 55, 50, 59, 38, 50, 45, 50, 42, 50]):
        p.pick('twang', 27.5 + k * .25, q + 12, .65, 1, seat=.3)
    for b, ch, r, n in [(27.5, 'G', 43, 2), (29.5, 'D', 38, 1.5)]:
        p.pad(b, ch, n, .75, 0); p.low(b, r, n, .9, 3); p.sing(b, sing(ch), n, .75, 0)
        p.spic(b, [r + 12, r + 12, r + 24, r + 12, r + 19, r + 12, r + 24, r + 12][:int(n * 4)], .85, 1, 'celli')
    p.beat(27.5, 'X..xX.x.X..xXx', BIG, .85, 1); p.beat(27.5, '..x.x.xx..x.xx', TAIKO, .75, 0); p.beat(27.5, '....x.......x.', fr('clap'), .5, -4)

    # over the dunes and round the tower
    p = part('tower', 31, 35, -14)
    t = b_(596)
    reed = [(66, .5), (71, 1), (73, .5), (74, t - 33), (73, .25), (71, 35 - t - .25)]
    p.line('duduk', 31, reed, .8, 6, 'lead'); p.line('violas', 31, reed, .7, 1, 'lead'); p.line('horns', 31, reed, .6, -2, 'lead', -12)
    for b, ch, r, n in [(31, 'Bm', 35, 2), (33, 'G', 43, 1), (34, 'Em', 40, 1)]:
        p.pad(b, ch, n, .65, 0); p.low(b, r, n, .85, 3); p.sing(b, CH[ch][1:], n, .65, 0, 'basso'); p.spic(b, [r + 12, r + 24, r + 19, r + 24] * int(n), .75, 0, 'celli')
    p.beat(31, 'x.ox.oxxx.ox.ox', fr('tek', .3), .55, 0); p.beat(31, 'X.....x.X....xxx', BIG, .7, 0); p.boom(t, .95, 1, 36); p.beat(t, 'X', BIG, 1, 3); p.line('bones', t, [(43, 34 - t), (40, 1)], .8, 2, 'brass', shape=[(0, 1), (1, .5)])

    # the city at night, then up
    p = part('night', 35, 39, -14)
    for k, q in enumerate([64, 71, 76, 79, 83, 79, 76, 71]):
        p.mallet('steel', 35 + k * .25, q, .55, 1, 'keys', .5 * np.sin(k * 1.7)); p.mallet('glass', 35 + k * .25, q + 12, .4, -6, seat=-.5 * np.sin(k * 1.7))
    climb = [(67, .5), (71, .5), (74, .5), (76, .5), (73, .5), (76, .5), (78, .5), (81, .5)]
    p.line('violins', 35, climb, .8, 3, up=12, shape=[(0, .8), (1, 1.1)]); p.line('horns', 35, [(64, 1), (67, 1), (69, 1), (73, 1)], .85, 4, 'brass')
    for b, ch, r, n in [(35, 'Em7', 40, 1), (36, 'G', 43, 1), (37, 'Asus', 45, 1), (38, 'A', 45, 1)]:
        p.pad(b, ch, n, .7, 0); p.low(b, r, n, .85, 2); p.sing(b, sing(ch), n, .75, 1); p.spic(b, [r + 12, r + 24, r + 19, r + 24], .85, 0)
    p.beat(35, 'X..x..x.X.x.XxXx', BIG, .7, 0); p.beat(36, 'x.xxx.xxxxxX', TAIKO, .75, 0); p.swell(39, 2.2, .95, 1); p.roll(37.5, 1.5, 45, .1, .9, 0)

    # the whole world again, in the evening: home, and held
    p = part('home', 39, 42, -12.5)
    held = [(0, 1), (.35, .8), (1, .55)]
    p.boom(39, 1, 4, 37); p.crash(39, 1, 1); p.beat(39, 'X', BIG, 1.2, 4)
    for who, ms, lv in [('horns', [50, 57, 62, 66], 3), ('trumpets', [69, 74], -1), ('bones', [38, 45, 50], 2)]:
        for q in ms:
            p.line(who, 39, [(q, 3)], .95, lv, 'brass', shape=held)
    p.pad(39, 'D', 3.2, .85, 2, shape=held); p.line('violins', 39, [(86, 3.2)], .85, 4, shape=held); p.line('violins', 39, [(74, 3.2)], .85, 2, shape=held); p.low(39, 38, 3.2, .95, 4, held); p.sing(39, [62, 69, 74, 78], 3.2, .9, 3, shape=held)
    p.arp(39, [62, 66, 69, 74, 78, 81, 86, 90], .6, -1); p.mallet('bell', 39, 62, .9, 2); p.mallet('musicbox', 40, 81, .5, -1); p.mallet('musicbox', 40.5, 83, .45, -2); p.mallet('musicbox', 41, 86, .5, -2)
    return parts


PARTS = []


def one(i):
    return finish(PARTS[i][0])[3] * db(PARTS[i][1])


def music():
    PARTS[:] = compose()
    out = np.zeros((CUT + 8 * SR, 2))
    with mp.get_context('fork').Pool(4) as pool:
        for (p, _), x in zip(PARTS, pool.imap(one, range(len(PARTS)))):
            i = round(p.a * B * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out[:CUT]


def places(camera, kit):
    F = json.loads(Path(camera).read_text())['frames']
    P = np.array([f['p'] for f in F]); speed, high = np.linalg.norm(np.gradient(P, axis=0) * 30, axis=1), P[:, 1]
    t = np.arange(CUT) / SR * 30

    def line(y):
        return np.interp(t, np.arange(len(y)), y)

    def near(a, up, z, down):
        return np.interp(t, [a - up, a, z, z + down], [0, 1, 1, 0])[:, None]

    def at(f):
        return int(f / 30 * SR)

    sp, hi, w = line(speed) / 250, line(high), World(kit)
    # the wind: how fast, how high; three bands, so that it opens as the lens speeds up
    low = wind(CUT, 'fly low', 90, 420, .8, .5) * (np.clip(sp, .2, 2) ** 1.1)[:, None]
    mid = wind(CUT, 'fly mid', 350, 1700, .5, .55) * (np.clip(sp, 0, 2) ** 1.8)[:, None]
    top = wind(CUT, 'fly top', 1600, 6000, .4, .6) * (np.clip(sp, 0, 2) ** 2.6)[:, None]
    air = wind(CUT, 'fly high', 200, 900, 1.2, .6) * np.clip(hi / 500, 0, 1)[:, None]
    w.put('wind', 0, low * .9 + mid * .5 + top * .3 + air * .5, -17.5)
    # what goes by close
    for f, seat, lv, size in [(101, -1, -20, 1.3), (130, 1, -23, 1.3), (158, 1, -25, .8), (262, -1, -27, .9), (304, 1, -20, 1), (436, 1, -21, 1.1), (477, -1, -20, 1), (514, -1, -20, 1.2), (598, 1, -17, 1.5), (640, 1, -24, 1)]:
        n = int(size * SR); w.put('near', at(f) - int(.55 * n), whoosh(n, ('by', f), .55, 160, 4800, seat, 3), lv, 'sky', .3)
    # birds in the trees, a lark over the fields
    n = int(3 * SR); w.put('life', at(100), pan(lark(n, 21), .5) * np.sin(np.pi * np.linspace(0, 1, n))[:, None], -33, 'wood', .8); w.put('life', at(176), pan(lark(n, 9), -.35), -31, 'field', .7)
    w.put('life', at(112), w.game('moss-crow_caw', 0, 1, -.5, high=200), -34, 'sky', 1.2); w.put('life', at(222), w.game('nalati-sheep_bleat', 0, 1, -.5, high=180), -33, 'field', .9); w.put('life', at(150), w.game('nalati-eagle_cry', 0, 1, -.4, high=200), -31, 'sky', 1.2)
    # the beam of light, as it passes
    w.put('life', at(168), play('hum', [(0, 3, 74)], .5, 'beam', [(0, 0), (.45, 1), (1, 0)]) + play('hum', [(0, 3, 81)], .4, 'beam 2', [(0, 0), (.45, 1), (1, 0)]), -29, 'sky', .9)
    # the sea: surf that rises and falls, then a wave
    surf = (lp(noise(CUT, 'surf'), 900) * .9 + hp(lp(noise(CUT, 'spray'), 5200), 1400) * .5) * (.55 + .45 * np.clip(wander(CUT, .9, rng('surf', 1)), -1, 1))[:, None]
    w.put('sea', 0, surf * near(296, 34, 352, 40), -25); w.put('sea', at(282), w.game('drift-tide_rush', 0, 1, .2, cut=2.6), -25, 'sky', .6); w.put('sea', at(330), w.game('drift-manta_call', 0, 1, -.3, high=120), -30, 'sky', 1.2)
    # the islands
    w.put('life', at(392), w.game('sky-whale_song', 0, 1, .5, high=80), -26, 'sky', 1.3); w.put('life', at(446), w.game('sky-gust', 0, 1, -.4), -26, 'sky', .7); w.put('life', at(425), w.game('sky-goat_bleat', 0, 1, .5, high=200), -35, 'sky', 1)
    # the canyon's train
    w.put('life', at(505), w.game('brass-whistle', 0, 1, .4, high=160), -24, 'sky', 1.2); w.put('life', at(528), w.game('brass-train_bell', 0, 1, .5, high=200), -31, 'sky', 1)
    # sand, and the city: sparks and servos
    w.put('life', at(560), w.game('dunes-sand_gust', 0, 1, .1), -27, 'sky', .5)
    w.put('life', at(624), w.game('crate-sparks', 0, 1, .3, high=300), -30, 'street', .9); w.put('life', at(640), w.game('crate-servo', 0, 1, -.3), -32, 'street', .8)
    n = int(1.6 * SR); w.put('life', at(620), grains(n, 'lamps', np.interp(np.arange(n) / SR, [0, .8, 1.6], [5, 60, 5]), 2200, 7000, .02), -36, 'sky', .9)
    return w.done()


def measure(f):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    log = log[log.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', log)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', log)[1])


def main(camera, kit, out):
    m = music(); groups = places(camera, kit)
    x = m + sum(groups.values())
    print('music', round(loud(m), 1), {k: round(loud(v), 1) for k, v in groups.items()})
    x *= (np.clip((CUT - np.arange(CUT)) / (.45 * SR), 0, 1) ** .8 * np.clip(np.arange(CUT) / (.02 * SR), 0, 1))[:, None]
    gain, raw = -14 - loud(x), out + '.raw.wav'
    for k in range(6):
        sf.write(raw, round_off(x * db(gain), -6, -1.5), SR, 'FLOAT')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'aresample=192000,alimiter=limit=0.82:attack=4:release=60:level=0:latency=1,aresample=48000', '-c:a', 'pcm_s24le', out], check=True)
        i, p = measure(out); print(f'pass {k}: {i} LUFS, true peak {p} dB'); gain += -14 - i
        if abs(-14 - i) < .15:
            break
    Path(raw).unlink()
    d, _ = sf.read(out); print(len(d) / SR, 's; loudness of each second:', [round(loud(d[s * SR:(s + 1) * SR])) for s in range(25)])


if __name__ == '__main__':
    main(*sys.argv[1:])
