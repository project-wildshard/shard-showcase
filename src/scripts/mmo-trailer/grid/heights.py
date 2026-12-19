#!/usr/bin/env python3
"""A check: prints how high each zone's road ends stand against the village's
road, from the top-down pictures (record.mjs top all). Writes nothing; the hub
reads the same pictures itself (../hub/modules/grid/files.js).

  python3 heights.py

Heights are in village metres: 0 is road level."""
import json, math, os, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../../../..'))
TOP = os.path.join(ROOT, 'tmp/mmo-trailer/mt3/layers/top')
CENTRE = {k: v['centre'] for k, v in json.load(open(os.path.join(HERE, '../layers/rooms.json'))).items()}
N = 500

def ground(zone):
    """heights on a 1 m grid, [z][x] from the north-west corner; nan where there is nothing"""
    a = np.asarray(Image.open(f'{TOP}/{zone}/depth/00000.png').convert('RGB')).astype(float)
    cam = json.load(open(f'{TOP}/{zone}/camera.json'))['frames'][0]
    d = (a[..., 0] * 256 + a[..., 1]) / 12; h, w = d.shape; t = math.tan(math.radians(cam['fov'] / 2))
    v, u = np.mgrid[0:h, 0:w]; x = ((u + .5) / w * 2 - 1) * t * w / h * d; z = ((v + .5) / h * 2 - 1) * t * d
    ok = (d > 0) & (abs(x) < N / 2) & (abs(z) < N / 2); y = cam['p'][1] - d
    i = (z[ok] + N / 2).astype(int), (x[ok] + N / 2).astype(int)
    g = np.full((N, N), np.inf); np.minimum.at(g, i, y[ok]); g[~np.isfinite(g)] = np.nan
    return g

def low(a, r):
    """the lowest value within r metres: the ground under trees"""
    b = np.where(np.isnan(a), np.inf, a); out = b.copy()
    for s in range(1, r + 1):
        for ax in (0, 1):
            for k in (s, -s):
                c = np.roll(b, k, ax); out = np.minimum(out, c)
    return out

if __name__ == '__main__':
    for zone in CENTRE:
        if not os.path.exists(f'{TOP}/{zone}/depth/00000.png'): print(zone, 'missing'); continue
        g = ground(zone); e = {'n': g[1:5, 244:256], 's': g[-5:-1, 244:256], 'w': g[244:256, 1:5], 'e': g[244:256, -5:-1]}
        print(f'{zone:13}', 'road ends', {k: [round(float(np.nanpercentile(v, p)), 1) if np.isfinite(v).any() else None for p in (10, 50, 90)] for k, v in e.items()},
              'covered %.0f%%' % (100 * np.isfinite(g).mean()), 'low %.0f high %.0f' % (np.nanmin(g), np.nanmax(g)))
