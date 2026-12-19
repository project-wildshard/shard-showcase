#!/usr/bin/env python3
"""Measures a recorded take (python3, numpy, pillow; all on this Mac already).

  python3 compare.py <take folder> [...]

repeat   every later run (run2/, run3/, ...) against the first; the worst of
         them is given: how many frames are the same to the bit,
         the mean difference (0-255) over the take and in its worst frame, and
         the share of the hero's outline (3 pixels either side) that differs.
         `hero_m` is how far the hero was from the first run's place, metres.
outline  played/ against bare/ (the same frames without the hero): where the
         hero's picture really ends, measured across the mask's edge, in
         pixels. 0 means the mask and the game agree. Only edges where the
         hero clearly differs from what is behind, evenly, can be measured.
shift    the move of the mask, in whole pixels, that fits that difference
         best; [0, 0] in every frame means it lines up ('shifted_frames' counts the rest).
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


def load(f, mode='RGB'):
    return np.asarray(Image.open(f).convert(mode)).astype(np.float32)


def meta(d):
    return json.loads((d / 'take.json').read_text())


def repeat(d):
    runs = [against(d, r) for r in sorted(d.glob('run*')) if (r / 'take.json').exists()]
    if not runs:
        return None
    worst = max(runs, key=lambda r: r['mean'])
    return {**worst, 'plays': len(runs) + 1, 'means': [round(r['mean'], 2) for r in runs], 'hero_m': max(r['hero_m'] for r in runs)}


def against(d, r):
    a, b = meta(d), meta(r)
    ha, hb = [f['hash'] for f in a['frames']], [f['hash'] for f in b['frames']]
    same = sum(x == y for x, y in zip(ha, hb))
    out = {'frames': len(ha), 'same': same, 'mean': 0.0, 'worst': 0.0, 'worst_frame': None, 'outline': 0.0}
    out['hero_m'] = round(max(max(abs(p - q) for p, q in zip(x['world'], y['world'])) for x, y in zip(a['frames'], b['frames'])), 3)
    if same == len(ha):
        return out
    means, edges = [], []
    for i in range(len(ha)):
        if ha[i] == hb[i]:
            means.append(0.0)
            edges.append(0.0)
            continue
        n = f'{i:05d}'
        diff = np.abs(load(d / 'played' / f'{n}.jpg') - load(r / 'played' / f'{n}.jpg')).max(axis=2)
        means.append(float(diff.mean()))
        m = Image.open(d / 'mask' / f'{n}.png').convert('L').point(lambda v: 255 if v > 127 else 0)
        band = np.asarray(m.filter(ImageFilter.MaxFilter(7))) != np.asarray(m.filter(ImageFilter.MinFilter(7)))
        edges.append(float((diff[band] > 24).mean()) if band.any() else 0.0)
    out.update(mean=float(np.mean(means)), worst=max(means), worst_frame=int(np.argmax(means)), outline=max(edges))
    return out


def outline(d, every=5):
    if not (d / 'bare').is_dir():
        return None
    found, moves = [], []
    for f in sorted((d / 'bare').glob('*.jpg'))[::every]:
        m = load(d / 'seen' / f'{f.stem}.png', 'L') / 255
        diff = np.abs(load(d / 'played' / f.name) - load(f)).max(axis=2)
        soft = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)
        gy, gx = np.gradient(soft)
        ys, xs = np.nonzero((m > 0.5) & (np.hypot(gx, gy) > 12))
        keep = (ys > 8) & (ys < m.shape[0] - 8) & (xs > 8) & (xs < m.shape[1] - 8)
        ys, xs = ys[keep], xs[keep]
        l = np.hypot(gx[ys, xs], gy[ys, xs])
        ny, nx = -gy[ys, xs] / l, -gx[ys, xs] / l  # outward
        t = np.arange(-6, 6.01, 0.5)
        Y, X = ys[:, None] + ny[:, None] * t, xs[:, None] + nx[:, None] * t
        def at(a):
            y0, x0 = np.floor(Y).astype(int), np.floor(X).astype(int)
            fy, fx = Y - y0, X - x0
            return a[y0, x0] * (1 - fy) * (1 - fx) + a[y0 + 1, x0] * fy * (1 - fx) + a[y0, x0 + 1] * (1 - fy) * fx + a[y0 + 1, x0 + 1] * fy * fx
        D, K = at(diff), at(m)
        inside, outside = D[:, :5].mean(axis=1), D[:, -5:].mean(axis=1)
        # only where the hero stands out from what is behind, and the edge is a plain one
        even = D[:, :9].min(axis=1) > 0.6 * inside  # the same difference right up to the edge
        good = (inside > 50) & even & (outside < 0.2 * inside) & (K[:, :5].min(axis=1) > 0.9) & (K[:, -5:].max(axis=1) < 0.1)
        D, K, inside = D[good], K[good], inside[good]
        def cross(a, h):
            i = np.maximum(np.argmax(a < h[:, None], axis=1), 1)
            r = np.arange(len(a))
            hi, lo = a[r, i - 1], a[r, i]
            return t[i - 1] + 0.5 * np.clip((hi - h) / np.maximum(hi - lo, 1e-3), 0, 1)
        sy, sx = slice(40, -40), slice(40, -40)
        c = np.minimum(diff, 80)
        edge = np.hypot(*np.gradient(c))
        ring = np.hypot(*np.gradient(m))
        fit = {(dx, dy): float((edge[sy, sx] * np.roll(ring, (dy, dx), (0, 1))[sy, sx]).sum()) for dx in range(-3, 4) for dy in range(-3, 4)}
        moves.append(list(max(fit, key=fit.get)))
        if len(D):
            found.append(cross(D, inside * 0.5) - cross(K, np.full(len(K), 0.5)))
    if not found:
        return None
    o = np.concatenate(found)
    return {'points': len(o), 'median': float(np.median(o)), 'p95': float(np.percentile(np.abs(o - np.median(o)), 95)), 'shifted_frames': sum(v != [0, 0] for v in moves), 'of': len(moves)}


if __name__ == '__main__':
    for p in sys.argv[1:]:
        d = Path(p)
        r = repeat(d)
        m = meta(d)
        print(json.dumps({'take': f"{m['zone']} {m['take']}", 'repeat': r, 'outline': outline(d), 'record_s_per_s': round(m['seconds'] / (len(m['frames']) / 30), 1)}))
