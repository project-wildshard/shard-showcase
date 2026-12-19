#!/usr/bin/env python3
"""Do the two halves of the body meet? measure.py <border> [take] [--work dir]

Left of the wall the body's outline is the light layer's; right of it, the one
in the game's own picture. For every frame in which a wall cuts the body this
finds the outline of the light within 15 cm of the cut, and looks along the
outline's normal for where the played picture really stops being the hero: where
it stops differing from the play without her. That does not use the mask, so it
would see a layer that had slipped. Prints the middle and the 95th centile of
the gap, in pixels, a frame.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
SLIP = int(sys.argv.pop(sys.argv.index('--slip') + 1)) if '--slip' in sys.argv else 0  # push the played picture aside, to see that this notices
sys.argv = [a for a in sys.argv if a != '--slip']
WORK = sys.argv.pop(sys.argv.index('--work') + 1) if '--work' in sys.argv else None
sys.argv = [a for a in sys.argv if a != '--work']
border = sys.argv[1]
sheet = json.loads((HERE / 'borders' / f'{border}.json').read_text())
work = Path(WORK) if WORK else HERE.parents[3] / 'tmp/mmo-trailer/lap' / border
W, H, REACH = 1920, 1080, 14


def pic(take, layer, i, kind='png'):
    return np.asarray(Image.open(work / take / layer / f'{i:05d}.{kind}')).astype(np.float32)


def turn(q, v):
    x, y, z, w = q
    u = np.array([x, y, z])
    t = 2 * np.cross(u, v)
    return v + w * t + np.cross(u, t)


def sample(a, x, y):
    x, y = np.clip(x, 0, W - 1.001), np.clip(y, 0, H - 1.001)
    i, j = x.astype(int), y.astype(int)
    u, v = x - i, y - j
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v


worst = (0, None)
cameras = [sheet['camera']] if isinstance(sheet['camera'], str) else sheet['camera']
for name in [sys.argv[2]] if len(sys.argv) > 2 else cameras:
    cam = json.loads((work / name / 'camera-border.json').read_text())
    meta = json.loads((work / name / 'take.json').read_text())['frames']
    way, at = np.array([cam['dir'][0], 0, cam['dir'][1]], float), np.array(cam['at'], float)
    for i in range(len(meta)):
        c, off = cam['frames'][i], meta[i]['off']
        depth = pic(name, 'depth', i)[..., 2]
        on = depth > 0
        tan = np.tan(np.radians(c['fov']) / 2)
        X, Y = np.meshgrid((np.arange(W) + .5) / W * 2 - 1, 1 - (np.arange(H) + .5) / H * 2)
        right, up, back = (turn(c['q'], np.array(v, float)) @ way for v in ([1, 0, 0], [0, 1, 0], [0, 0, 1]))
        z = off + (depth - 1) / 254 * 4 - 2
        along = (np.array(c['p']) - at) @ way + (X * tan * W / H * right + Y * tan * up - back) * z
        for wall in sheet['walls']:
            near = on & (np.abs(along - wall['at']) < 0.15)
            if not (on & (along > wall['at'])).any() or not (on & (along < wall['at'])).any():
                continue
            a = pic(name, 'light', i)[..., 3] / 255
            gy, gx = np.gradient(a)
            size = np.hypot(gx, gy)
            edge = (a > .3) & (a < .7) & (size > .1)
            grown = near.copy()
            for s in (1, 2):
                grown[s:] |= near[:-s]; grown[:-s] |= near[s:]; grown[:, s:] |= near[:, :-s]; grown[:, :-s] |= near[:, s:]
            y, x = np.nonzero(edge & grown)
            if len(x) < 20:
                continue
            ny, nx = -gy[y, x] / size[y, x], -gx[y, x] / size[y, x]  # outward
            diff = np.abs(pic(name, 'played', i, 'jpg') - pic(name, 'bare', i, 'jpg')).max(-1)
            if SLIP:
                diff = np.roll(diff, SLIP, 1)
            t = np.arange(-REACH, REACH + .01, .25)
            line = np.stack([sample(diff, x + nx * k, y + ny * k) for k in t], 1)
            inside, outside = line[:, :24].mean(1), line[:, -24:].mean(1)
            own = np.stack([sample(a, x + nx * k, y + ny * k) for k in t], 1)
            clear = (inside > 45) & (outside < inside * .25) & (own[:, :24].min(1) > .5) & (own[:, -24:].max(1) < .02)
            if clear.sum() < 12:
                print(f'{name} {i:3d}  too little contrast at the cut ({clear.sum()} places)')
                continue
            def crossing(v, level):  # the last place, going outward, where it is still above the level
                k = v.shape[1] - 1 - np.argmax((v > level)[:, ::-1], 1)
                return t[np.clip(k, 0, len(t) - 1)]
            # only where the picture itself has a clean step, wherever that step lies: a dark sleeve on dark trees has none
            lo, hi = (outside + (inside - outside) * .25)[:, None], (outside + (inside - outside) * .75)[:, None]
            clear &= crossing(line, lo) - crossing(line, hi) < 2.5
            if clear.sum() < 12:
                print(f'{name} {i:3d}  too little contrast at the cut ({clear.sum()} places)')
                continue
            mid = ((inside + outside) / 2)[clear, None]
            gap = crossing(line[clear], mid) - crossing(own[clear], np.full_like(mid, .5) * own[clear][:, :24].mean(1)[:, None])
            m, p = np.median(gap), np.percentile(np.abs(gap), 95)
            print(f'{name} {i:3d}  middle {m:+.2f} px   95% within {p:.2f} px   {clear.sum()} places')
            if p > worst[0]:
                worst = (p, i)
print(f'worst frame: {worst[1]}, 95% of the outline at the cut within {worst[0]:.2f} px')
