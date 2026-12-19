#!/usr/bin/env python3
"""Builds people.bin: the strangers on the crossing, and your own hands.

    python3 people.py <folder with the unpacked MakeHuman system assets>

Bodies, clothes, shoes and hair are MakeHuman's, released as CC0. The body and
its targets come from the MPFB add-on's data folder in Blender on this Mac;
the clothes from makehuman_system_assets.zip. Coats, hoods, collars and bags
are made here. people.bin is committed, so a render needs neither.
"""
import glob, gzip, json, os, struct, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
MPFB = glob.glob(os.path.expanduser('~/Library/Application Support/Blender/*/extensions/user_default/mpfb/data'))[0]
ASSETS = sys.argv[1]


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
for b, pairs in json.load(open(f'{MPFB}/rigs/standard/weights.game_engine.json'))['weights'].items():
    for i, w in pairs: W[i, BONES.index(b)] = w
W[W.sum(1) == 0, BONES.index('pelvis')] = 1
W /= W.sum(1, keepdims=True)


def target(v, name, k):
    if k == 0: return
    for line in gzip.open(f'{MPFB}/targets/macrodetails/{name}.target.gz', 'rt'):
        p = line.split()
        if len(p) == 4 and p[0] != '#': v[int(p[0])] += k * np.array([float(x) for x in p[1:]])


def body(gender, age=0, race='caucasian', weight=0, muscle=0, height=0):
    """age 0 young .. 1 old; weight, muscle, height -1..1"""
    v = BASE.copy()
    for ak, a in (('young', 1 - age), ('old', age)):
        target(v, f'{race}-{gender}-{ak}', a)
        m, w = ('maxmuscle' if muscle > 0 else 'minmuscle'), ('maxweight' if weight > 0 else 'minweight')
        for mk, mm in ((m, abs(muscle)), ('averagemuscle', 1 - abs(muscle))):
            for wk, ww in ((w, abs(weight)), ('averageweight', 1 - abs(weight))):
                target(v, f'universal-{gender}-{ak}-{mk}-{wk}', a * mm * ww)
                if height: target(v, f'height/{gender}-{ak}-{mk}-{wk}-{"max" if height > 0 else "min"}height', a * mm * ww * abs(height))
    return v


def normals(v, f):
    n = np.zeros_like(v)
    for q in f:
        a = v[q]; c = np.cross(a[1] - a[0], a[2] - a[0]) + (np.cross(a[2] - a[0], a[3] - a[0]) if len(q) == 4 else 0)
        for i in q: n[i] += c
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


_tex = {}
def sample(path, vt, f, ft, count):
    """a texture's colour at each corner, averaged onto the vertices"""
    if path not in _tex: _tex[path] = np.asarray(Image.open(path).convert('RGBA'), float) / 255
    im = _tex[path]; h, w = im.shape[:2]; c = np.zeros((count, 4)); n = np.zeros(count)
    for q, t in zip(f, ft):
        for i, j in zip(q, t):
            u = vt[j]; c[i] += im[int(np.clip((1 - u[1] % 1) * h, 0, h - 1)), int(np.clip(u[0] % 1 * w, 0, w - 1))]; n[i] += 1
    return c / np.maximum(n, 1)[:, None]


class Mesh:
    def __init__(s): s.v, s.n, s.c, s.w, s.f, s.k = [], [], [], [], [], 0
    def add(s, v, f, c, w, n=None):
        """v the points, f faces, c rgb + roughness 0..1, w weights by bone"""
        used = sorted({i for q in f for i in q}); at = {i: j + s.k for j, i in enumerate(used)}
        n = normals(v, f) if n is None else n
        s.v.append(v[used]); s.n.append(n[used]); s.w.append(w[used])
        s.c.append(c[used] if np.ndim(c) == 2 else np.tile(c, (len(used), 1)))
        for q in f:
            for t in ([q[0], q[1], q[2]], [q[0], q[2], q[3]]) if len(q) == 4 else (q,): s.f.append([at[i] for i in t])
        s.k += len(used)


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
    pic = next(f'{d}/{x}' for x in os.listdir(d) if 'diffuse' in x)
    return p, f, w, hide, sample(pic, vt, f, ft, len(p))


def bone(*names): return [BONES.index(n) for n in names]


def joints(v):
    place = lambda r: v[sorted(GROUPS[r['cube_name']])].mean(0) if r['strategy'] == 'CUBE' else v[r['vertex_indices']].mean(0)
    return {b: [place(r['head']), place(r['tail'])] for b, r in RIG.items()}


def ring_faces(rows, seg):
    return [[r * seg + i, r * seg + (i + 1) % seg, (r + 1) * seg + (i + 1) % seg, (r + 1) * seg + i] for r in range(rows - 1) for i in range(seg)]


def skirt(v, w, J, hem, ease=.25, flare=.16, seg=48, rows=16):
    """a coat below the waist: rings round what is under it, falling straight from the widest place"""
    legs = w[:, bone('upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r')].sum(1) < .05
    p = v[legs]; top = J['spine_01'][0][1] + .55; hip = J['thigh_l'][0][1]; ang = np.linspace(0, 2 * np.pi, seg, endpoint=False)
    cz = J['pelvis'][0][2]; out, ww = [], []; last = None
    for r in range(rows):
        t = r / (rows - 1); y = top + (hem - top) * t
        band = p[abs(p[:, 1] - y) < .45]
        if y < hip - .3: band = np.zeros((0, 3))
        x, z = band[:, 0], band[:, 2] - cz; a = np.arctan2(z, x); rr = np.hypot(x, z)
        m = np.array([max([0, *rr[abs((a - q + np.pi) % (2 * np.pi) - np.pi) < .14]]) for q in ang])
        m = np.where(m == 0, 0, m + ease)
        if last is not None: m = np.maximum(m, last + flare * (top - hem) / rows * .35)
        for _ in range(3): m = (np.roll(m, 1) + 2 * m + np.roll(m, -1)) / 4
        last = m; fold = 1 + .035 * t * np.sin(ang * 7 + 1.3) + .02 * t * np.sin(ang * 13)
        out.append(np.c_[np.cos(ang) * m * fold, np.full(seg, y), np.sin(ang) * m * fold + cz])
        k = np.clip((hip + .6 - y) / 3.2, 0, 1); k = k * k * (3 - 2 * k) * .8
        side = np.clip(np.cos(ang) * 1.6 + .5, 0, 1); q = np.zeros((seg, len(BONES)))
        q[:, BONES.index('thigh_l')] = k * side * .86; q[:, BONES.index('thigh_r')] = k * (1 - side) * .86
        q[:, BONES.index('calf_l')] = k * side * .14; q[:, BONES.index('calf_r')] = k * (1 - side) * .14
        q[:, BONES.index('pelvis')] = 1 - k; ww.append(q)
    return np.concatenate(out), [q[::-1] for q in ring_faces(rows, seg)], np.concatenate(ww)


def collar(J, r=.78, high=.75, seg=28):
    n, h = J['neck_01'][0], J['head'][0]; out = []
    for dr, t in ((.25, -.35), (.1, .1), (.02, .55), (.1, 1.0), (.16, .98), (.1, .6)):
        for a in np.linspace(0, 2 * np.pi, seg, endpoint=False):
            c = n + (h - n) * t * high; q = r + dr - .12 * max(0, np.sin(a)) * (t > .5)
            out.append([c[0] + np.cos(a) * q, c[1] - .22 * max(0, np.sin(a)) * (t > .3), c[2] + np.sin(a) * q * 1.05])
    w = np.zeros((len(out), len(BONES))); w[:, BONES.index('neck_01')] = .45; w[:, BONES.index('spine_03')] = .55
    return np.array(out), ring_faces(6, seg), w


def relax(v, f, n):
    near = [set() for _ in range(len(v))]
    for q in f:
        for i in range(len(q)): near[q[i]].update((q[i - 1], q[(i + 1) % len(q)]))
    ids = [i for i in range(len(v)) if near[i]]; near = [list(x) for x in near]
    for _ in range(n):
        u = v.copy()
        for i in ids: u[i] = v[i] * .4 + v[near[i]].mean(0) * .6
        v = u
    return v


def hood(v, J, puff=.32):
    """a hood made from the head itself: blown up, smoothed, open at the face"""
    h = J['head'][0]; hb, nb = bone('head', 'neck_01'); top = v[sorted(BODY)][:, 1].max()
    s = {i for i in BODY if W[i, hb] + W[i, nb] > .5 and not (v[i][2] > h[2] + .62 and v[i][1] < top - .42) and v[i][1] > h[1] - .55}
    f = [q for q in BF if all(i in s for i in q)]
    n = normals(v, f); u = relax(v + n * puff, f, 26); u = u + normals(u, f) * puff * .8
    peak = np.clip((u[:, 2] - h[2] - .1) / .6, 0, 1) * np.clip((u[:, 1] - top + .8) / .8, 0, 1)
    u[:, 2] += peak * .28; u[:, 1] += .04
    w = np.zeros((len(v), len(BONES))); w[:, hb] = .8; w[:, BONES.index('spine_03')] = .2
    return u, f, w


def box(at, size, b, seg=14, p=4.5):
    """a soft box fixed to one bone"""
    out = []; a = np.linspace(-np.pi / 2, np.pi / 2, seg); o = np.linspace(0, 2 * np.pi, seg * 2, endpoint=False)
    pw = lambda x: np.sign(x) * abs(x) ** (2 / p)
    for i in a:
        for j in o: out.append(np.array([pw(np.cos(i)) * pw(np.cos(j)), pw(np.sin(i)), pw(np.cos(i)) * pw(np.sin(j))]) * size / 2 + at)
    w = np.zeros((len(out), len(BONES))); w[:, BONES.index(b)] = 1
    return np.array(out), [q[::-1] for q in ring_faces(seg, seg * 2)], w


def rgb(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])


def skin_of(spec): return glob.glob(f'{ASSETS}/skins/{spec.get("skin", "young_caucasian_male")}/*.png')[0]


def person(spec):
    v = body(**spec['body']); J = joints(v); m = Mesh(); hide = set(); clothes = []
    for kind, name, look in spec['wear']:
        p, f, w, h, c = asset(kind, name, v); hide |= h; clothes.append((p, w))
        alpha = c[:, 3].copy(); c = c[:, :3]
        leg = w[:, bone('thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'foot_l', 'foot_r')].sum(1) > .55
        if 'tint' in look: # keep the weave and folds, change the colour
            g = c.mean(1, keepdims=True); g = g / max(g.mean(), .05)
            t = np.where(leg[:, None], rgb(look.get('legs', look['tint'])), rgb(look['tint'])); c = np.clip(t * (.45 + .55 * g), 0, 1)
        if 'puff' in look: p = p + normals(p, f) * look['puff'] * np.where(leg, .15, 1)[:, None]
        if kind == 'hair': f = [q for q in f if alpha[q].mean() > .25]
        m.add(p, f, np.c_[c, np.full(len(p), look.get('rough', .85))], w)
    if 'coat' in spec:
        tint, hem = spec['coat']; pv = np.concatenate([c[0] for c in clothes]); pw = np.concatenate([c[1] for c in clothes])
        p, f, w = skirt(pv, pw, J, hem); m.add(p, f, np.r_[rgb(tint), .8], w)
    if 'collar' in spec: p, f, w = collar(J); m.add(p, f, np.r_[rgb(spec['collar']), .85], w)
    if 'hood' in spec: p, f, w = hood(v, J); m.add(p, f, np.r_[rgb(spec['hood']), .6], w)
    for b, off, size, col in spec.get('bags', []):
        p, f, w = box(J[b][0] + np.array(off), np.array(size), b); m.add(p, f, np.r_[rgb(col), .5], w)
    vis = BODY - hide
    pairs = [(q, t) for q, t in zip(BF, BFT) if all(i in vis for i in q)]; q, t = [x[0] for x in pairs], [x[1] for x in pairs]
    skin = sample(skin_of(spec), BVT, q, t, len(v))[:, :3]
    m.add(v, q, np.c_[skin, np.full(len(v), .55)], W, normals(v, [x for x in BF if all(i in BODY for i in x)]))
    return finish(m, J, v, spec['tall'])


def finish(m, J, v, tall):
    """to metres, soles on the floor, the four strongest bones for each vertex"""
    b = v[sorted(BODY)]; s = tall / (b[:, 1].max() - b[:, 1].min()); base = min(np.concatenate(m.v)[:, 1].min(), b[:, 1].min())
    mv = lambda p: (np.asarray(p) - [0, base, 0]) * s
    w = np.concatenate(m.w); ix = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, ix, 1); ww /= ww.sum(1, keepdims=True)
    q = np.round(ww * 255).astype(int); q[:, 0] += 255 - q.sum(1)
    return dict(v=mv(np.concatenate(m.v)), n=np.concatenate(m.n), c=np.concatenate(m.c), ix=ix, w=q, f=np.array(m.f),
                joints={b: [mv(a).round(4).tolist(), mv(e).round(4).tolist()] for b, (a, e) in J.items()})


def subdivide(v, f, ft, w):
    """one round of Catmull-Clark; the texture coordinate stays with each corner"""
    n = len(v); fp = np.array([v[q].mean(0) for q in f]); fw = np.array([w[q].mean(0) for q in f]); edges = {}
    for k, q in enumerate(f):
        for i in range(len(q)): edges.setdefault(tuple(sorted((q[i], q[(i + 1) % len(q)]))), []).append(k)
    ids = {e: n + len(f) + j for j, e in enumerate(edges)}
    ep = np.array([(v[a] + v[b] + fp[k].sum(0)) / 4 if len(k) == 2 else (v[a] + v[b]) / 2 for (a, b), k in edges.items()])
    ew = np.array([(w[a] + w[b]) / 2 for a, b in edges]); F, R, val, rim, cnt = np.zeros_like(v), np.zeros_like(v), np.zeros(n), np.zeros(n, bool), np.zeros(n)
    for k, q in enumerate(f):
        for i in q: F[i] += fp[k]; cnt[i] += 1
    for (a, b), k in edges.items():
        for i in (a, b): R[i] += (v[a] + v[b]) / 2; val[i] += 1
        if len(k) == 1: rim[[a, b]] = True
    nv = v.copy(); ok = (val > 0) & ~rim; k = val[ok][:, None]
    nv[ok] = (F[ok] / cnt[ok][:, None] + 2 * R[ok] / k + (k - 3) * v[ok]) / k
    nf, nt = [], []
    for k, (q, t) in enumerate(zip(f, ft)):
        c = np.mean(t, 0); m = len(q)
        for i in range(m):
            a, b, z = q[i], q[(i + 1) % m], q[i - 1]
            nf.append([a, ids[tuple(sorted((a, b)))], n + k, ids[tuple(sorted((z, a)))]])
            nt.append([t[i], (t[i] + t[(i + 1) % m]) / 2, c, (t[i] + t[i - 1]) / 2])
    return np.concatenate([nv, fp, ep]), nf, nt, np.concatenate([w, fw, ew])


def hands(spec):
    """your own forearms and hands, fine enough for the lens, in their sleeves"""
    v = body(**spec['body']); J = joints(v); m = Mesh()
    arm = [i for i, b in enumerate(BONES) if b.split('_')[0] in ('lowerarm', 'hand', 'thumb', 'index', 'middle', 'ring', 'pinky')]
    keep = {i for i in BODY if W[i, arm].sum() > .6}
    g = [(q, BVT[t]) for q, t in zip(BF, BFT) if all(i in keep for i in q)]
    u, f, t, w = v, [x[0] for x in g], [x[1] for x in g], W
    for _ in range(2): u, f, t, w = subdivide(u, f, t, w)
    im = np.asarray(Image.open(skin_of(spec)).convert('RGB'), float) / 255; h, wd = im.shape[:2]
    c = np.zeros((len(u), 3)); k = np.zeros(len(u))
    for q, tt in zip(f, t):
        for i, x in zip(q, tt): c[i] += im[int((1 - x[1]) * h) % h, int(x[0] * wd) % wd]; k[i] += 1
    m.add(u, f, np.c_[c / np.maximum(k, 1)[:, None], np.full(len(u), .45)], w)
    for s in 'lr': # a raincoat sleeve: gathered folds, an elastic cuff short of the wrist
        a, b = J[f'lowerarm_{s}'][0], J[f'hand_{s}'][0]; ax = b - a; L = np.linalg.norm(ax); ax /= L
        x = np.cross(ax, [0, 0, 1]); x /= np.linalg.norm(x); y = np.cross(ax, x); out, seg, rows = [], 56, 80
        for r in range(rows):
            q = r / (rows - 1); along = -.1 + 1.02 * q; cuff = q > .93
            fold = .05 * np.sin(q * 41 + 1.1) + .035 * np.sin(q * 67) + .03 * np.sin(q * 23 + 2)
            base = .74 - .26 * q + (.04 + .02 * np.sin(q * 400) if cuff else 0) - (.12 if q > .985 else 0)
            for o in np.linspace(0, 2 * np.pi, seg, endpoint=False):
                rr = base + fold * (.25 if cuff else 1) * (.55 + .45 * np.sin(o * 2 + q * 19)) + .014 * np.sin(o * 5 + q * 33)
                out.append(a + ax * L * along + (x * np.cos(o) * 1.05 + y * np.sin(o) * .95) * rr)
        ws = np.zeros((len(out), len(BONES))); ws[:, BONES.index(f'lowerarm_{s}')] = 1
        m.add(np.array(out), ring_faces(rows, seg), np.r_[rgb(spec['sleeve']), .35], ws)
    return finish(m, J, v, spec['tall'])


SHOE = lambda n, tint='1a1a1c': ('clothes', n, dict(tint=tint, rough=.3))
HAIR = lambda n, tint: ('hair', n, dict(tint=tint, rough=.5))
WEAR = lambda n, **look: ('clothes', n, look)
CAST = {
    'suit': dict(body=dict(gender='male', height=.3), tall=1.82, wear=[WEAR('male_elegantsuit01', rough=.75), SHOE('shoes03'), HAIR('short04', '15110e')],
                 bags=[('hand_r', (-.15, -2.6, .1), (.9, 3.0, 4.2), '1c1512')]),
    'coat': dict(body=dict(gender='female', weight=-.3), tall=1.69, skin='young_caucasian_female', coat=('4a3a2c', -5.2), collar='44352a',
                 wear=[WEAR('male_elegantsuit01', tint='4a3a2c', legs='15161a', puff=.14), SHOE('shoes03'), HAIR('bob01', '1a120d')]),
    'jacket': dict(body=dict(gender='male', weight=.35), tall=1.77, hood='26303a', bags=[('spine_03', (0, -.55, -1.95), (2.9, 4.3, 1.5), '20242a')],
                   wear=[WEAR('male_casualsuit05', tint='26303a', legs='1c222c', puff=.06), SHOE('shoes05', '8a8a88'), HAIR('short02', '1d1712')]),
    'skirt': dict(body=dict(gender='female', weight=-.2, height=.2), tall=1.7, skin='young_caucasian_female', coat=('5a1f22', -3.1), collar='541c20',
                  wear=[WEAR('female_casualsuit01', tint='5a1f22', legs='14151a', puff=.3), SHOE('shoes03'), HAIR('long01', '2a1a10')]),
    'old': dict(body=dict(gender='male', age=.8, weight=.3), tall=1.7, skin='middleage_caucasian_male', coat=('33332f', -5.0), collar='2e2e2a',
                wear=[WEAR('male_elegantsuit01', tint='33332f', legs='20201f', puff=.16), SHOE('shoes01'), WEAR('fedora01', tint='2a2824')]),
    'woman': dict(body=dict(gender='female', weight=.1), tall=1.64, skin='young_caucasian_female', collar='2c4a4c', bags=[('pelvis', (2.1, .1, -.2), (.9, 2.6, 2.9), '6a5a44')],
                  wear=[WEAR('female_casualsuit01', tint='2c4a4c', legs='232a38', puff=.22), SHOE('shoes05', '9a9690'), HAIR('ponytail01', '241710')]),
    'young': dict(body=dict(gender='male', weight=-.4, height=.2), tall=1.79, hood='3c3c40',
                  wear=[WEAR('male_casualsuit02', tint='3c3c40', legs='1a1d26', puff=.2), SHOE('shoes05', 'b0aca4'), HAIR('short01', '120e0c')]),
    'you': dict(body=dict(gender='male', weight=-.1), tall=1.76, coat=('8a6420', -1.3), hood='8a6420',
                wear=[WEAR('male_casualsuit05', tint='8a6420', legs='1c2432', puff=.22), SHOE('shoes05', 'c8c2b4')]),
}

out = {k: person(s) for k, s in CAST.items()}
out['hands'] = hands(dict(body=dict(gender='male', weight=-.1), tall=1.76, skin='young_caucasian_male', sleeve='8a6420'))

# the file, gzipped: a JSON head, then each part's numbers, every block on a multiple of four
head, blob = {'bones': BONES, 'parents': [RIG[b]['parent'] for b in BONES], 'people': {}}, b''
for k, p in out.items():
    n = len(p['v']); lo, hi = p['v'].min(0), p['v'].max(0); wide = n > 65535; pad = np.zeros(n)
    rec = {'count': n, 'lo': lo.tolist(), 'size': (hi - lo).tolist(), 'joints': p['joints'], 'wide': wide, 'at': {}}
    blocks = {
        'p': np.c_[np.round((p['v'] - lo) / (hi - lo) * 65535), pad].astype('<u2'), 'n': np.c_[np.round(p['n'] * 127), pad].astype('i1'),
        'c': np.round(np.clip(p['c'], 0, 1) * 255).astype('u1'), 'ix': p['ix'].astype('u1'), 'w': p['w'].astype('u1'), 'f': p['f'].astype('<u4' if wide else '<u2')}
    for name, a in blocks.items():
        raw = a.tobytes(); rec['at'][name] = [len(blob), int(a.size)]; blob += raw + b'\0' * (-len(raw) % 4)
    head['people'][k] = rec; print(k, n, 'vertices', len(p['f']), 'triangles', f"{p['v'][:, 1].max():.2f} m")
h = json.dumps(head, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
with open(f'{HERE}/people.bin', 'wb') as f: f.write(gzip.compress(struct.pack('<I', len(h)) + h + blob, 9, mtime=0))
print(f'{os.path.getsize(f"{HERE}/people.bin") / 1e6:.1f} MB')
