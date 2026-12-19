#!/usr/bin/env python3
"""Is the lens clear of the land? Reads the rooms' shapes (record.mjs scan all)
and a camera file, and prints how near the flight comes to something.

  clear.py path <camera.json> [out.png]          distance to the land, every 15 frames; a map of the way
  clear.py level <zone> <low> <high> <out.png> [camera.json]
                                                 what stands between two heights, to find a way through"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../../../..')); SCAN = os.path.join(ROOT, 'tmp/mmo-trailer/flyover/layers/scan')
CENTRE = {k: v['centre'] for k, v in json.load(open(os.path.join(HERE, '../layers/rooms.json'))).items()}
R = 860


def cloud(zone, step=2, cell=2.0):
    """the zone as points: all that can be seen from 26 sides, one in each 2 m"""
    memo = f'{SCAN}/{zone}/cloud.npy'
    if os.path.exists(memo): return np.load(memo)
    out = []; F = json.load(open(f'{SCAN}/{zone}/camera.json'))['frames']
    for i, c in enumerate(F):
        a = np.asarray(Image.open(f'{SCAN}/{zone}/depth/{i:05d}.png').convert('RGB')).astype(np.float32)[::step, ::step]; h, w = a.shape[:2]
        d = (a[..., 0] * 256 + a[..., 1]) / 12; t = math.tan(math.radians(c['fov'] / 2)); v, u = np.mgrid[0:h, 0:w]; ok = (d > 1) & (a[..., 2] > 200)
        P = np.stack([((u + .5) / w * 2 - 1) * t * w / h * d, -((v + .5) / h * 2 - 1) * t * d, -d], -1)[ok]; x, y, z, q = c['q']
        M = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * q), 2 * (x * z + y * q)], [2 * (x * y + z * q), 1 - 2 * (x * x + z * z), 2 * (y * z - x * q)], [2 * (x * z - y * q), 2 * (y * z + x * q), 1 - 2 * (x * x + y * y)]])
        out.append(np.unique(np.round((P @ M.T + c['p']) / cell).astype(np.int32), axis=0))
    P = np.unique(np.concatenate(out), axis=0).astype(np.float32) * cell; np.save(memo, P); return P


def plan(P, centre, half, lo, hi, way=None, k=2):
    n = half * 2; im = np.zeros((n, n, 3), 'uint8'); P = P[(P[:, 1] >= lo) & (P[:, 1] < hi)]; P = P[np.argsort(P[:, 1])]
    i = np.clip((P[:, 2] - centre[1] + half).astype(int), 0, n - 2); j = np.clip((P[:, 0] - centre[0] + half).astype(int), 0, n - 2); c = ((P[:, 1] - lo) / (hi - lo) * 200 + 55).astype('uint8')
    for a in (0, 1):
        for b in (0, 1): im[i + a, j + b] = np.stack([c, 255 - c, c * 0 + 90], -1)
    m = Image.fromarray(im).resize((n * k, n * k), 0); d = ImageDraw.Draw(m); step = 50 if half < 400 else 200
    for s in range(-half // step * step, half, step):
        d.text(((s + half) * k, 2), str(int(s + centre[0])), fill='yellow'); d.text((2, (s + half) * k), str(int(s + centre[1])), fill='yellow')
        d.line([((s + half) * k, 0), ((s + half) * k, n * k)], fill=(50, 50, 70)); d.line([(0, (s + half) * k), (n * k, (s + half) * k)], fill=(50, 50, 70))
    if way:
        Q = [((c['p'][0] - centre[0] + half) * k, (c['p'][2] - centre[1] + half) * k) for c in way]; d.line(Q, fill='white', width=3)
        for f in range(0, len(Q), 15): d.text((Q[f][0] + 6, Q[f][1]), f'{f}:{way[f]["p"][1]:.0f}', fill='white')
    return m


def nearest(P, p, reach=60):
    Q = P[(abs(P - p) < reach).all(1)]
    return float(np.sqrt(((Q - p) ** 2).sum(1).min())) if len(Q) else 999.0


if __name__ == '__main__':
    if sys.argv[1] == 'level':
        zone = sys.argv[2]; c = CENTRE[zone]; way = json.load(open(sys.argv[6]))['frames'] if len(sys.argv) > 6 else None
        plan(cloud(zone), (c[0], c[2]), 260, float(sys.argv[3]), float(sys.argv[4]), way).save(sys.argv[5]); sys.exit()
    F = json.load(open(sys.argv[2]))['frames']; T = {z: cloud(z) for z in CENTRE if os.path.exists(f'{SCAN}/{z}/camera.json')}; near = []
    for c in F:
        x, y, z = c['p']; a = [(nearest(P, np.array(c['p'])), k) for k, P in T.items() if abs(x - CENTRE[k][0]) < 320 and abs(z - CENTRE[k][2]) < 320]
        near.append(min(a + [(y - (14 if max(abs(x), abs(z)) < 250 else 0), 'ground')]))
    v = [0] + [math.dist(F[k]['p'], F[k - 1]['p']) * 30 for k in range(1, len(F))]
    for f in range(0, len(F), 15): print(f, [round(a) for a in F[f]['p']], f'clear {near[f][0]:.0f} m ({near[f][1]}), {v[f]:.0f} m/s')
    for k, f in enumerate(sorted(range(len(F)), key=lambda k: near[k][0])[:1]): print(f'nearest {near[f][0]:.1f} m, frame {f}, {near[f][1]}')
    tight = [f for f in range(len(F)) if near[f][0] < 18 and near[f][1] != 'ground']; print('under 18 m from something that stands:', tight)
    if len(sys.argv) > 3: plan(np.concatenate(list(T.values())), (0, 0), R, -60, 300, F, 1).save(sys.argv[3])
