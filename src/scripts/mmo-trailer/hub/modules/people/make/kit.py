"""Shared by elder.py and villagers.py: MakeHuman's body as numbers.

Bodies, skins, eyes, hair and clothes are MakeHuman's, released as CC0. They
come from the MPFB add-on on this Mac (its own data, and the system asset pack
in its user folder). What is built from them is committed, so a render needs
neither. The body, asset and subdivision code began as MT8's people.py.
"""
import glob, gzip, json, os
import numpy as np
from PIL import Image
from pack import Pack  # noqa: F401

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
EXT = glob.glob(os.path.expanduser('~/Library/Application Support/Blender/*/extensions/user_default/mpfb'))[-1][:-len('/user_default/mpfb')]
MPFB = f'{EXT}/user_default/mpfb/data'
ASSETS = f'{EXT}/.user/user_default/mpfb/data'


def obj(path):
    v, vt, f, ft, groups, g = [], [], [], [], {}, None
    for line in open(path, encoding='utf8', errors='ignore'):
        p = line.split()
        if not p: continue
        if p[0] == 'v': v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': vt.append([float(x) for x in p[1:3]])
        elif p[0] in 'go' and len(p) > 1: g = p[1]
        elif p[0] == 'f':
            c = [x.split('/') for x in p[1:]]
            f.append([int(x[0]) - 1 for x in c]); ft.append([int(x[1]) - 1 if len(x) > 1 and x[1] else 0 for x in c])
            groups.setdefault(g, set()).update(f[-1])
    return np.array(v), np.array(vt), f, ft, groups


BASE, BVT, BF, BFT, GROUPS = obj(f'{MPFB}/3dobjs/base.obj')
BODY = GROUPS['body']
RIG = json.load(open(f'{MPFB}/rigs/standard/rig.game_engine.json'))
BONES = list(RIG)
W = np.zeros((len(BASE), len(BONES)))
for _b, _pairs in json.load(open(f'{MPFB}/rigs/standard/weights.game_engine.json'))['weights'].items():
    for _i, _w in _pairs: W[_i, BONES.index(_b)] = _w
W[W.sum(1) == 0, BONES.index('pelvis')] = 1
W /= W.sum(1, keepdims=True)


def target(v, path, k=1):
    """push v along one of MakeHuman's shapes; path is under targets/"""
    if not k: return v
    for line in gzip.open(f'{MPFB}/targets/{path}.target.gz', 'rt'):
        p = line.split()
        if len(p) == 4 and p[0] != '#': v[int(p[0])] += k * np.array([float(x) for x in p[1:]])
    return v


def both(v, path, k=1):
    """the same on the left and the right: 'cheek/{}-cheek-inner-decr'"""
    for s in 'lr': target(v, path.format(s), k)
    return v


def body(male=.5, age=0, race={'caucasian': 1}, weight=0, muscle=0, height=0):
    """male 0..1; age 0 young .. 1 old, below 0 a child; weight, muscle, height -1..1"""
    v = BASE.copy()
    for gender, g in (('male', male), ('female', 1 - male)):
        for ak, a in (('child', max(0, -age)), ('young', 1 - abs(age)), ('old', max(0, age))):
            for r, k in race.items(): target(v, f'macrodetails/{r}-{gender}-{ak}', a * g * k)
            m, w = ('maxmuscle' if muscle > 0 else 'minmuscle'), ('maxweight' if weight > 0 else 'minweight')
            for mk, mm in ((m, abs(muscle)), ('averagemuscle', 1 - abs(muscle))):
                for wk, ww in ((w, abs(weight)), ('averageweight', 1 - abs(weight))):
                    target(v, f'macrodetails/universal-{gender}-{ak}-{mk}-{wk}', a * g * mm * ww)
                    if height: target(v, f'macrodetails/height/{gender}-{ak}-{mk}-{wk}-{"max" if height > 0 else "min"}height', a * g * mm * ww * abs(height))
    return v


def normals(v, f):
    """area-weighted, for faces of three or four corners"""
    n = np.zeros_like(v)
    q = np.array([list(x) + [x[0]] * (4 - len(x)) for x in f])
    a, b, c, d = (v[q[:, i]] for i in range(4))
    fn = np.cross(b - a, c - a) + np.where((q[:, 3] == q[:, 0])[:, None], 0, np.cross(c - a, d - a))
    for i in range(4):
        ok = (i < 3) | (q[:, 3] != q[:, 0])
        np.add.at(n, q[ok if isinstance(ok, np.ndarray) else slice(None), i], fn[ok if isinstance(ok, np.ndarray) else slice(None)])
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


_tex = {}
def picture(path):
    if path not in _tex: _tex[path] = np.asarray(Image.open(path).convert('RGBA'), float) / 255
    return _tex[path]


def sample(path, vt, f, ft, count):
    """a texture's colour at each corner, averaged onto the vertices"""
    im = picture(path); h, w = im.shape[:2]; c = np.zeros((count, 4)); n = np.zeros(count)
    for q, t in zip(f, ft):
        for i, j in zip(q, t):
            u = vt[j]; c[i] += im[int(np.clip((1 - u[1] % 1) * h, 0, h - 1)), int(np.clip(u[0] % 1 * w, 0, w - 1))]; n[i] += 1
    return c / np.maximum(n, 1)[:, None]


def skin(name): return next(p for p in glob.glob(f'{ASSETS}/skins/{name}/*.png'))


def asset(kind, name, v):
    """a fitted piece: vertices, faces, weights, the body it hides, its colours"""
    d = f'{ASSETS}/{kind}/{name}'; V, vt, f, ft, _ = obj(f'{d}/{next(x for x in os.listdir(d) if x.endswith(".obj"))}')
    scale, rows, hide, mode = {}, [], set(), None
    for line in open(f'{d}/{name}.mhclo', encoding='utf8', errors='ignore'):
        p = line.split()
        if not p or p[0] == '#': continue
        if p[0] in ('x_scale', 'y_scale', 'z_scale'):
            k = 'xyz'.index(p[0][0]); scale[k] = abs(v[int(p[1])] - v[int(p[2])])[k] / float(p[3])
        elif p[0] == 'verts': mode = 'v'
        elif p[0] == 'delete_verts': mode = 'd'
        elif mode == 'v' and p[0].isdigit():
            rows.append(([int(p[0])] * 3, [1, 0, 0], [0, 0, 0]) if len(p) == 1 else ([int(x) for x in p[:3]], [float(x) for x in p[3:6]], [float(x) for x in p[6:9]]))
        elif mode == 'd':
            i = 0
            while i < len(p):
                if i + 2 < len(p) and p[i + 1] == '-': hide.update(range(int(p[i]), int(p[i + 2]) + 1)); i += 3
                else: hide.add(int(p[i])); i += 1
    s = np.array([scale.get(i, 1) for i in range(3)])
    ix = np.array([r[0] for r in rows]); k = np.array([r[1] for r in rows]); o = np.array([r[2] for r in rows])
    p = (v[ix] * k[:, :, None]).sum(1) + o * s
    kk = np.maximum(k, 0); kk /= kk.sum(1, keepdims=True); w = (W[ix] * kk[:, :, None]).sum(1)
    pic = [f'{d}/{x}' for x in os.listdir(d) if 'diffuse' in x]
    return p, f, w, hide, sample(pic[0], vt, f, ft, len(p)) if pic else None


def joints(v):
    place = lambda r: v[sorted(GROUPS[r['cube_name']])].mean(0) if r['strategy'] == 'CUBE' else v[r['vertex_indices']].mean(0)
    return {b: [place(r['head']), place(r['tail'])] for b, r in RIG.items()}


def bone(*names): return [BONES.index(n) for n in names]


def subdivide(v, f, ft, w):
    """One round of Catmull-Clark. v may hold several shapes side by side (n, 3k):
    the rule is linear. The texture coordinate stays with each corner."""
    n = len(v); F = np.array(f); T = np.array(ft, float)
    fp, fw = v[F].mean(1), w[F].mean(1)
    e = np.sort(np.stack([F, np.roll(F, -1, 1)], 2).reshape(-1, 2), 1)
    ue, inv, cnt = np.unique(e, axis=0, return_inverse=True, return_counts=True); inv = inv.reshape(-1)
    own = np.repeat(np.arange(len(F)), 4); s = np.zeros((len(ue), v.shape[1])); np.add.at(s, inv, fp[own])
    mid = (v[ue[:, 0]] + v[ue[:, 1]]) / 2; inner = (cnt == 2)[:, None]
    ep = np.where(inner, (mid * 2 + s) / 4, mid); ew = (w[ue[:, 0]] + w[ue[:, 1]]) / 2
    Fs, Rs, c, val, rim = np.zeros_like(v), np.zeros_like(v), np.zeros(n), np.zeros(n), np.zeros(n, bool)
    for i in range(4): np.add.at(Fs, F[:, i], fp); np.add.at(c, F[:, i], 1)
    for i in (0, 1): np.add.at(Rs, ue[:, i], mid); np.add.at(val, ue[:, i], 1); rim[ue[cnt == 1, i]] = True
    nv = v.copy(); ok = (val > 0) & ~rim; k = val[ok][:, None]
    nv[ok] = (Fs[ok] / c[ok][:, None] + 2 * Rs[ok] / k + (k - 3) * v[ok]) / k
    E = n + len(F) + inv.reshape(-1, 4); fi = n + np.arange(len(F)); tc = T.mean(1); nf, nt = [], []
    for i in range(4):
        nf.append(np.stack([F[:, i], E[:, i], fi, E[:, i - 1]], 1))
        nt.append(np.stack([T[:, i], (T[:, i] + T[:, (i + 1) % 4]) / 2, tc, (T[:, i] + T[:, i - 1]) / 2], 1))
    return np.concatenate([nv, fp, ep]), np.concatenate(nf), np.concatenate(nt), np.concatenate([w, fw, ew])


def four(w):
    """the four strongest bones of each vertex, in 255ths"""
    ix = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, ix, 1); ww = ww / ww.sum(1, keepdims=True)
    q = np.round(ww * 255).astype(int); q[:, 0] += 255 - q.sum(1)
    return ix.astype('u1'), q.astype('u1')


def rgb(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])


# pictures as arrays -------------------------------------------------------
def blur(a, r):
    """a soft blur of radius r pixels: three boxes each way"""
    a = np.asarray(a, np.float32); k = max(1, int(round(r)))
    for ax in (0, 1):
        for _ in range(3):
            p = np.concatenate([np.repeat(np.take(a, [0], ax), k + 1, ax), a, np.repeat(np.take(a, [-1], ax), k, ax)], ax)
            c = np.cumsum(p, ax, dtype=np.float64); n = a.shape[ax]
            a = ((np.take(c, np.arange(2 * k + 1, 2 * k + 1 + n), ax) - np.take(c, np.arange(n), ax)) / (2 * k + 1)).astype(np.float32)
    return a


def noise(h, w, cell, rng, stretch=(1, 1)):
    """smooth noise, -1..1, with bumps about `cell` pixels across"""
    gh, gw = int(h / cell / stretch[0]) + 3, int(w / cell / stretch[1]) + 3
    g = Image.fromarray(rng.uniform(-1, 1, (gh, gw)).astype(np.float32), 'F')
    big = g.resize((int(gw * cell * stretch[1]) + 1, int(gh * cell * stretch[0]) + 1), Image.BICUBIC)
    return np.asarray(big)[:h, :w]
