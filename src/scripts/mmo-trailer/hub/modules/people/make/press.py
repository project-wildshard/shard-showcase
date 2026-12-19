#!/usr/bin/env python3
"""Irons the cloth that cloth.py let fall, and packs it: python3 press.py <in.npz> <out.bin>

Each sheet is kept as a mean shape and the thirty-two ways it moves most.
"""
import sys
import numpy as np
from pack import Pack


def iron(G, n=5):
    """takes out the buckles one thread wide that a solver leaves, and keeps the folds; G is (frames, rows, round, 3)"""
    for k in (.5, -.52) * n:
        up, dn = np.concatenate([G[:, :1], G[:, :-1]], 1), np.concatenate([G[:, 1:], G[:, -1:]], 1); L = (np.roll(G, 1, 2) + np.roll(G, -1, 2)) / 2 - G; L[:, 1:-1] = (L[:, 1:-1] + (up + dn)[:, 1:-1] / 2 - G[:, 1:-1]) / 2; G = G + k * L
    return G


def hem(G, rows, n):
    """the first rows, smoothed along themselves: a sewn edge, not a torn one; less and less further in"""
    G = G.copy(); k = np.clip(1 - np.arange(G.shape[1]) / rows, 0, 1)[None, :, None, None] * .5
    for _ in range(n): G = G + k * ((np.roll(G, 1, 2) + np.roll(G, -1, 2)) / 2 - G)
    return G


raw = np.load(sys.argv[1]); pack = Pack(); pack.meta = dict(first=-1, parts={})
for k in [x for x in raw.files if '-' not in x]:
    seg, rows = (int(x) for x in raw[k + '-grid']); A = iron(raw[k].astype(np.float64).reshape(-1, rows, seg, 3))
    if k == 'scarf': A = hem(A, 9, 60)
    if k.startswith('sleeve'): A = hem(A, 14, 30)
    if k == 'cape': A = hem(A, 4, 6)
    mean = A.mean(0).reshape(-1, 3); D = A.reshape(len(A), -1) - mean.ravel(); U, Sv, Vt = np.linalg.svd(D, full_matrices=False)
    for m in range(4, len(Sv)):
        err = np.abs(D - (U[:, :m] * Sv[:m]) @ Vt[:m]).max()
        if err < .0006 or m >= 32: break
    g = raw[k + '-base'].reshape(rows, seg, 3)
    # cloth's own measure, for its weave: metres along the sheet both ways
    u = np.concatenate([np.zeros((rows, 1)), np.cumsum(np.linalg.norm(np.diff(np.concatenate([g, g[:, :1]], 1), axis=1), axis=2), 1)], 1).mean(0)[:seg]; v = np.concatenate([np.zeros((1, seg)), np.cumsum(np.linalg.norm(np.diff(g, axis=0), axis=2), 0)], 0)
    pack.meta['parts'][k] = dict(seg=seg, rows=rows, modes=m, gain=[float(x) for x in Sv[:m]], round=float(u[-1] + u[1]))
    pack.add(k + '.mean', mean, 'q16'); pack.add(k + '.modes', Vt[:m], 'q16'); pack.add(k + '.time', U[:, :m], '<f4'); pack.add(k + '.v', v, 'q16')
    print(k, len(mean), 'points', m, 'ways of moving, off by', round(err * 1000, 2), 'mm at worst')
pack.write(sys.argv[2])
