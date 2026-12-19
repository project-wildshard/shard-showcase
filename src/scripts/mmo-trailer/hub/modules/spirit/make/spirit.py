#!/usr/bin/env python3
"""Builds the spirits: the one you become, and twelve more for the crowd.

    python3 spirit.py [name ...]     writes ../spirit.bin and ../spirit-brow.webp

Bodies are MakeHuman's (CC0), read the way MT6's people/make/kit.py reads them.
Here each also gets what light needs to know: how deep the body is at every
point, how far it is from the heart, and where the cloth comes to an end. Hair
is single strands, so it can drift. spirit.bin is committed; a render needs
none of this.
"""
import heapq, os, sys
HERE_ = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, f'{HERE_}/../../people/make')
from tailor import *  # kit.py's bodies, and cloth blown out from them

OUT = os.path.dirname(HERE_)
U = 'expression/units/caucasian/'
LR = lambda u, path, k: [target(u, U + path.format(s), k) for s in ('left', 'right')][0]
MORPHS = {
    'blink': lambda u: [target(u, U + f'eye-{s}-closure', 1) for s in ('left', 'right')], 'wide': lambda u: LR(u, 'eye-{}-opened-up', 1),
    'browIn': lambda u: LR(u, 'eyebrows-{}-inner-up', 1), 'browUp': lambda u: LR(u, 'eyebrows-{}-up', 1), 'smile': lambda u: target(u, U + 'mouth-corner-puller', 1),
    'jaw': lambda u: target(u, U + 'mouth-open', 1), 'part': lambda u: target(u, U + 'mouth-part-later', 1),
}
tone = lambda a: a @ np.array([.3, .59, .11], np.float32)


def marks():
    """the skin's own light and dark: lips, lids, nostrils, the edge of the hair"""
    out = 0
    for n, k in (('young_caucasian_female', .6), ('young_asian_male', .4)):
        a = tone(np.asarray(Image.open(skin(n)).convert('RGB'), np.float32) / 255); out = out + k * np.log2((a + .03) / (blur(a, 46) + .03))
    return np.clip(blur(out, 1.2) * .5 + .5, 0, 1)
MARK = marks()


def from_heart(v, f, start):
    """how far along the skin from the middle of the chest"""
    near = {}
    for q in f:
        for i in range(len(q)):
            for j in (q[i - 1], q[(i + 1) % len(q)], q[(i + 2) % len(q)]): near.setdefault(q[i], set()).add(j)
    d = np.full(len(v), 99.); heap = []
    for i in near:
        r = np.linalg.norm(v[i] - start)
        if r < 1.4: d[i] = r * .5; heap.append((d[i], i))
    heapq.heapify(heap)
    while heap:
        a, i = heapq.heappop(heap)
        if a > d[i]: continue
        for j in near[i]:
            b = a + np.linalg.norm(v[i] - v[j])
            if b < d[j]: d[j] = b; heapq.heappush(heap, (b, j))
    return d


def depth(v, n, ids):
    """how deep the body is behind each point, straight in"""
    p, m = v[ids].astype(np.float32), n[ids].astype(np.float32); out = np.full(len(v), 1.)
    for a in range(0, len(ids), 400):
        d = p[None] - p[a:a + 400, None]; t = -(d * m[a:a + 400, None]).sum(2); lat = np.linalg.norm(d + t[..., None] * m[a:a + 400, None], axis=2); ok = (m[a:a + 400] @ m.T < -.2) & (t > .02) & (lat < .12 + .25 * t)
        out[ids[a:a + 400]] = np.where(ok, t, 9).min(1)
    return np.where(out > 8.9, .3, out)


def hollow(v, f, k):
    """folds and hollows are darker, ridges brighter: how far a point lies below its own smoothed surface"""
    u = relax(v, f, 24); d = ((u - v) * normals(v, f)).sum(1); return np.clip(d / .12, -1, 1) * k


def rim(f, v):
    """how far each point of a sheet is from its free edge"""
    e = {}
    for q in f:
        for i in range(len(q)): k = tuple(sorted((q[i], q[(i + 1) % len(q)]))); e[k] = e.get(k, 0) + 1
    edge = sorted({i for k, c in e.items() if c == 1 for i in k}); ids = sorted({i for q in f for i in q}); d = np.full(len(v), 9.)
    if edge: d[ids] = np.linalg.norm(v[ids][:, None] - v[edge][None], axis=2).min(1)
    return d


def smooth_(stack, f, w, rounds, uv=None):
    """rounds of subdivision, then one vertex for each point"""
    t = uv if uv is not None else [np.zeros((4, 2))] * len(f); p = stack
    for _ in range(rounds): p, f, t, w = subdivide(p, f, t, w)
    f = np.array(f); t = np.array(t); used, inv = np.unique(f, return_inverse=True); inv = inv.reshape(f.shape)
    uv_ = np.zeros((len(used), 2)); uv_[inv.reshape(-1)] = t.reshape(-1, 2)
    return p[used], inv, uv_, w[used]


def fitted(kind, name, v):
    """a thin piece laid on the body (brows, lashes): its points, faces and place on the picture"""
    d = f'{ASSETS}/{kind}/{name}/{name}'; _, vt, f, ft, _ = obj(d + '.obj'); rows, scale, on = [], {}, False
    for line in open(d + '.mhclo', encoding='utf8', errors='ignore'):
        p = line.split()
        if not p or p[0] == '#': continue
        if p[0] in ('x_scale', 'y_scale', 'z_scale'): k = 'xyz'.index(p[0][0]); scale[k] = abs(v[int(p[1])] - v[int(p[2])])[k] / float(p[3])
        elif p[0] == 'verts': on = True
        elif on and p[0].isdigit(): rows.append([float(x) for x in p] if len(p) > 1 else [float(p[0])] * 3 + [1, 0, 0, 0, 0, 0])
        elif rows: break
    a = np.array(rows); return (v[a[:, :3].astype(int)] * a[:, 3:6, None]).sum(1) + a[:, 6:9] * [scale.get(i, 1) for i in range(3)], vt, f, ft


def strands(v, n, J, r, o):
    """hair: rooted on the skull, combed from the crown, lying over the head and lifting at its ends"""
    b = v[sorted(BODY)]; top = b[:, 1].max(); ep, *_ = asset('eyes', 'high-poly', v); eye = ep[:, 1].mean(); H = top - eye
    hb = [i for i in BODY if SKULL[i] > .8 and v[i, 1] > eye - H * .9]; hz = v[hb, 2]; zf, zb = v[[i for i in hb if v[i, 1] > eye + .3 * H], 2].max(), hz.min(); mid = zf * .45 + zb * .55
    c = np.array([0, eye + .22 * H, mid + .02]); size = np.array([np.abs(v[hb, 0])[v[hb, 1] > eye + .2 * H].max(), top - c[1], (zf - zb) / 2])
    line = lambda z: eye + H * np.interp((z - mid) / (zf - mid), [-1.3, -.75, -.25, .12, .45, .8, 1], [-.62, -.5, -.18, .06, .34, .60, .66])
    faces = [q for q in BF if all(i in BODY and SKULL[i] > .7 for i in q)]; A = v[np.array(faces)]; cen = A.mean(1); keep = cen[:, 1] > line(cen[:, 2]); A, N_ = A[keep], n[np.array(faces)][keep]
    area = np.linalg.norm(np.cross(A[:, 2] - A[:, 0], A[:, 3] - A[:, 1]), axis=1); pick = r.choice(len(A), o['count'], p=area / area.sum()); s, t = r.uniform(0, 1, (2, o['count'])); k = np.stack([(1 - s) * (1 - t), s * (1 - t), s * t, (1 - s) * t], 1)
    P = (A[pick] * k[:, :, None]).sum(1); N = (N_[pick] * k[:, :, None]).sum(1); N /= np.linalg.norm(N, axis=1, keepdims=True)
    crown = np.array([.35 * o.get('part', 1), top, mid - .25]); comb = P - crown; comb[:, 1] -= .9; comb[:, 2] -= o.get('back', .5); comb -= N * (comb * N).sum(1, keepdims=True); comb /= np.linalg.norm(comb, axis=1, keepdims=True) + 1e-6
    locks = r.choice(len(P), o['locks'], replace=False); own = np.linalg.norm(P[:, None] - P[locks][None], axis=2).argmin(1); L = o['long'] * (1 + .22 * r.normal(0, 1, len(locks)))[own] * (1 + .08 * r.normal(0, 1, len(P)))
    front = np.clip((P[:, 2] - mid) / (zf - mid), 0, 1); L = L * (1 - o.get('fringe', .35) * front)
    segs = o.get('segs', 11); d = N * .5 + comb * .8 + front[:, None] ** 2 * np.array([0, .75, -.9]) * o.get('off', 1) + .12 * r.normal(0, 1, P.shape); pts = [P - N * .03]; turn_ = r.normal(0, 1, (len(locks), 3))[own]
    for j in range(segs):
        u = j / segs; d = d / np.linalg.norm(d, axis=1, keepdims=True); d = d + np.array([0, -1., 0]) * o.get('fall', .34) * (1 - .6 * u) + turn_ * .10 * np.sin(u * 5 + turn_[:, :1] * 2) + comb * .12 + np.array([0, .15, -.25]) * o.get('drift', .5) * u ** 2
        q = pts[-1] + d / np.linalg.norm(d, axis=1, keepdims=True) * (L / segs)[:, None]
        e = (q - c) / (size + .10 + .25 * u); m = np.linalg.norm(e, axis=1, keepdims=True); q = np.where(m < 1, c + e / np.maximum(m, 1e-6) * (size + .10 + .25 * u), q)  # never through the head
        guide = q[locks][own]; q = q + (guide - q) * (.10 + .16 * u) * o.get('clump', 1) * (u > .15); pts.append(q)
    pts = np.stack(pts, 1); tan = np.gradient(pts, axis=1); tan /= np.linalg.norm(tan, axis=2, keepdims=True) + 1e-9
    return pts, tan, r.uniform(0, 1, len(P))


def tidy(tri, *cols):
    """drops points no face uses, and puts near points near each other"""
    used = np.unique(tri); q = cols[0][used, :3]; q = ((q - q.min(0)) / np.ptp(q, axis=0).max() * 1023).astype(np.int64); code = sum(((q[:, a] >> b) & 1) << (3 * b + a) for a in range(3) for b in range(10))
    order = used[np.argsort(code, kind='stable')]; to = np.zeros(len(cols[0]), int); to[order] = np.arange(len(order)); f = to[tri]; f = np.take_along_axis(f, (f.argmin(1)[:, None] + np.arange(3)) % 3, 1); f = f[np.lexsort((f[:, 1], f[:, 0]))]
    return [c[order] for c in cols] + [f, f]


def faces_(name, p, tri, k, s):
    """how the points move for each thing the face can do"""
    face = np.where(np.abs(p[:, 3:k] - np.tile(p[:, :3], len(MORPHS))).max(1) > .004)[0]; pack.add(f'{name}.mi', face, '<u4'); n0 = normals(p[:, :3], tri)[face]
    for j, m in enumerate(MORPHS): a = p[:, 3 + j * 3:6 + j * 3]; pack.add(f'{name}.m.{m}', (a[face] - p[face, :3]) * s, 'q16'); pack.add(f'{name}.mn.{m}', np.clip(normals(a, tri)[face] - n0, -1, 1), 'n8')


def squeeze():
    """steps between neighbours, sorted by byte, gzip far better than the numbers do; figure.js undoes it"""
    wide = {'p': 3, 'n': 3, 'x': 4, 'ix': 4, 'w': 4, 'f': 3, 't': 3}; pack.meta['steps'] = {}
    for key, rec in pack.at.items():
        last = key.split('.')[-1]; n = 3 if '.m.' in key or '.mn.' in key else wide.get(last, 1); size = int(rec['t'][1]); a = np.frombuffer(bytes(pack.blob[rec['off']:rec['off'] + rec['n'] * size]), f'<u{size}').reshape(-1, n)
        d = np.diff(a, axis=0, prepend=np.zeros((1, n), a.dtype)).T.reshape(-1); raw = np.frombuffer(d.tobytes(), 'u1').reshape(-1, size).T.tobytes(); pack.blob[rec['off']:rec['off'] + len(raw)] = raw; pack.meta['steps'][key] = n


def person(name, o):
    r = np.random.default_rng(o.get('seed', 3)); v = body(**o['body'])
    for path, k in o.get('shape', {}).items(): both(v, path, k) if '{}' in path else target(v, path, k)
    f = [q for q in BF if all(i in BODY for i in q)]; soft = np.clip((TORSO + THIGH * 1.5) * 1.3 - .3, 0, 1)[:, None]; J = joints(v); v = v + (relax(v, f, 26) - v) * soft  # under the cloth, no anatomy
    y0, y1 = J['spine_02'][0][1], J['neck_01'][0][1] - .9; chest = np.clip(TORSO * 2 - 1, 0, 1) * np.clip((v[:, 1] - y0) / .5, 0, 1) * np.clip((y1 - v[:, 1]) / .5, 0, 1) * (v[:, 2] > J['spine_03'][0][2])
    for _ in range(30): v = v + (relax(v, f, 12) - v) * chest[:, None]
    flat = v[sorted(BODY)]; s = o['tall'] / np.ptp(flat[:, 1]); floor = flat[:, 1].min(); metre = lambda p: (np.asarray(p) - [0, floor, 0]) * s
    q = [(a, BVT[b]) for a, b in zip(BF, BFT) if all(i in BODY for i in a)]; f, uv = [x[0] for x in q], [x[1] for x in q]; n = normals(v, f); ids = np.array(sorted(BODY))
    y = J['spine_03'][0][1] + 1.15; heart = np.array([0, y, flat[(np.abs(flat[:, 1] - y) < .2) & (np.abs(flat[:, 0]) < 1), 2].max() - .5]); far = from_heart(v, f, heart); deep = depth(v, n, ids)
    # the cloth: what you had on when you fell, as light
    along, near = np.zeros(len(v)), np.where(v[:, 0] > 0, 0, 1)
    for i, z in enumerate('lr'): a = J[f'lowerarm_{z}'][0]; e = J[f'hand_{z}'][0] - a; along = np.where(near == i, ((v - a) @ e) / (e @ e), along)
    arms = UPPER + FORE + HAND; chin = J['neck_01'][0][1] + .05; crotch = J['thigh_l'][0][1]; knee, ankle = J['calf_l'][0][1], J['foot_l'][0][1]; sheets = []; sleeve = o.get('sleeve', .42)
    mask = (TORSO + UPPER + FORE + NECK + THIGH > .6) & ((arms < .5) | (along < sleeve)) & ((arms > .3) | (v[:, 1] < chin - .18 * (v[:, 2] > J['neck_01'][0][2]))) & (v[:, 1] > crotch - o.get('hem', .35)) & (HAND < .3) & ((THIGH < .75) | (v[:, 1] > crotch - .5))
    g = region(mask); low = np.clip((J['spine_02'][0][1] - v[:, 1]) / 2.4, 0, 1) * (arms < .5); puff = .18 + .24 * np.clip(arms, 0, 1) * (along > -.6) + .30 * low; u = relax(v + normals(v, g) * puff[:, None], g, 16); wn = normals(u, g)
    fold = np.sin(u[:, 1] * 4.1 + np.sin(u[:, 0] * 3.7 + 1) * 1.7) * np.sin(u[:, 0] * 5.3 + u[:, 2] * 3.1 + u[:, 1] * 1.1); u = u + wn * (.11 * fold * (.4 + low + arms.clip(0, 1) * .6))[:, None]; sheets.append((u, g, W, far))
    if not o.get('dress'):
        g = region((THIGH + CALF + TORSO > .6) & (v[:, 1] < J['pelvis'][0][1] + .8) & (v[:, 1] > ankle + o.get('leg', 1.3)) & (arms < .3)); x = np.clip((knee + .6 - v[:, 1]) / 2, 0, 1); u = relax(v + normals(v, g) * (.13 + o.get('wide', .10) * x)[:, None], g, 14)
        u = u + normals(u, g) * (.05 * np.sin(u[:, 1] * 3.3 + u[:, 2] * 4 + 2 * np.sin(u[:, 1] * 1.4)))[:, None]; sheets.append((u, g, W, far))
    else:
        m = Cloth(); skirt(m, v, J, J['spine_01'][0][1] + .3, ankle + o['dress'], 'ffffff', ease=.26, flare=1.5, folds=9, seg=72, rows=24, long=True); u = np.concatenate(m.v)
        sheets.append((u, [[a * 72 + i, (a + 1) * 72 + i, (a + 1) * 72 + (i + 1) % 72, a * 72 + (i + 1) % 72] for a in range(23) for i in range(72)], np.concatenate(m.w), np.linalg.norm(u - heart, axis=1)))
    hid = np.zeros(len(v))
    for u, g, *_ in sheets[:1 if o.get('dress') else 2]: d = rim(g, v); hid = np.maximum(hid, np.where(d < 8, d, 0))
    rounds = o.get('rounds', 1); shapes = [v]
    for m in MORPHS.values(): u = v.copy(); m(u); shapes.append(u)
    p, t, uvs, w = smooth_(np.concatenate([*shapes, np.c_[far, deep, hid]], 1), f, W, rounds, uv); ix, ww = four(w); seen = t[p[t, -1].min(1) < .45]; tri = np.concatenate([seen[:, [0, 1, 2]], seen[:, [0, 2, 3]]])  # under the cloth there is only light
    h, wd = MARK.shape; mark = MARK[np.clip((1 - uvs[:, 1]) * h, 0, h - 1).astype(int), np.clip(uvs[:, 0] * wd, 0, wd - 1).astype(int)]; hand = w[:, bone(*[b for b in BONES if b.split('_')[0] in ('hand', 'thumb', 'index', 'middle', 'ring', 'pinky')])].sum(1); head = w[:, bone('head')].sum(1); mark = .5 + (mark - .5) * np.clip(head + hand * .5, 0, 1)
    mark = np.clip(mark - hollow(p[:, :3], t, .35) * (1 - .8 * w[:, bone('spine_01', 'spine_02', 'spine_03', 'pelvis')].sum(1)), 0, 1); k = len(MORPHS) * 3 + 3; aux = np.c_[mark * 255, np.clip(p[:, k + 1] * s / .3, 0, 1) * 255, np.clip(p[:, k] * s / 1.6, 0, 1) * 255, head * 255]
    nn = normals(p[:, :3], t); p, nn, aux, ix, ww, tri, t = tidy(tri, p, nn, aux, ix, ww)
    pack.add(f'{name}.p', metre(p[:, :3]), 'q16'); pack.add(f'{name}.n', nn, 'n8'); pack.add(f'{name}.x', np.clip(aux, 0, 255), 'u1'); pack.add(f'{name}.ix', ix, 'u1'); pack.add(f'{name}.w', ww, 'u1'); pack.add(f'{name}.f', tri, '<u4')
    if name == 'you': faces_(name, p, tri, k, s)

    cp, cn, cx, cix, cw, cf, at = [], [], [], [], [], [], 0
    for u, g, w_, fr in sheets:
        p, t, _, w = smooth_(np.c_[u, fr, rim(g, u)], g, w_, max(1, rounds)); a, b = four(w); cp.append(metre(p[:, :3])); cn.append(normals(p[:, :3], t)); cix.append(a); cw.append(b)
        cx.append(np.c_[(.5 - hollow(p[:, :3], t, 1.1 if rounds > 1 else .6)).clip(0, 1) * 255, np.full(len(p), 20), np.clip(p[:, 3] * s / 1.6, 0, 1) * 255, np.clip(p[:, 4] * s / .25, 0, 1) * 254]); cf.append(np.concatenate([t[:, [0, 1, 2]], t[:, [0, 2, 3]]]) + at); at += len(p)
    cp, cn, cx, cix, cw, cf, _ = tidy(np.concatenate(cf), *(np.concatenate(a) for a in (cp, cn, cx, cix, cw)))
    for key, a, kind in (('p', cp, 'q16'), ('n', cn, 'n8'), ('x', cx, 'u1'), ('ix', cix, 'u1'), ('w', cw, 'u1'), ('f', cf, '<u4')): pack.add(f'{name}.cloth.{key}', a, kind)

    # brows and lashes on their cards, hair in strands, eyes by place and size
    bp, bu, bf, at = [], [], [], 0
    for kind, what, shift in (('eyebrows', 'eyebrow010', 0), ('eyelashes', 'eyelashes01', .5)):
        a, vt, g, ft = fitted(kind, what, v); key, tris = {}, []
        for c, tt in zip(g, ft):
            c = [key.setdefault((i, j), len(key)) for i, j in zip(c, tt)]; tris += [[c[0], c[1], c[2]], [c[0], c[2], c[3]]] if len(c) == 4 else [c]
        i = np.array([x[0] for x in key]); j = np.array([x[1] for x in key]); bp.append(a[i]); bu.append(np.c_[vt[j][:, 0] * .5 + shift, vt[j][:, 1]]); bf.append(np.array(tris) + at); at += len(key)
    allp = np.concatenate(bp); pin = np.concatenate([ids[np.linalg.norm(allp[x:x + 200, None] - v[ids][None], axis=2).argmin(1)] for x in range(0, len(allp), 200)])
    pack.add(f'{name}.brow.p', metre(allp), 'q16'); pack.add(f'{name}.brow.uv', np.concatenate(bu), 'q16'); pack.add(f'{name}.brow.f', np.concatenate(bf), '<u2')
    for m, u in zip(MORPHS, shapes[1:] if name == 'you' else []): pack.add(f'{name}.brow.m.{m}', (u[pin] - v[pin]) * s, 'q16')
    pts, tan, seed = strands(v, n, J, r, o['hair']); pack.add(f'{name}.hair.p', metre(pts), 'q16'); pack.add(f'{name}.hair.t', tan, 'n8'); pack.add(f'{name}.hair.s', seed * 255, 'u1')
    ep, *_ = asset('eyes', 'high-poly', v); eye = {}
    for z, side in (('l', ep[:, 0] > 0), ('r', ep[:, 0] < 0)): a = ep[side]; lo, hi = a.min(0), a.max(0); rr = float((hi - lo)[:2].mean() / 2); eye[z] = dict(at=metre([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, hi[2] - rr * 1.02]).round(5).tolist(), r=round(rr * s, 5))
    pack.meta['people'][name] = dict(tall=o['tall'], heart=metre(heart).round(4).tolist(), eyes=eye, segs=pts.shape[1], joints={b: [metre(a).round(5).tolist(), metre(e).round(5).tolist()] for b, (a, e) in J.items()})
    print(name, len(ww), 'skin', sum(map(len, cp)), 'cloth', len(pts), 'strands', flush=True)


MIX = lambda a, b, c: {'caucasian': a, 'asian': b, 'african': c}
YOUNG = {'eyes/{}-eye-scale-incr': .45, 'head/head-oval': .3, 'eyes/{}-eye-height2-incr': .25}
HAIR = lambda count=700, locks=70, long=1.3, **k: dict(count=count, locks=locks, long=long, segs=7, **k)
CAST = {
    'you': dict(wide=.16, tall=1.70, rounds=2, body=dict(male=.42, age=0, race=MIX(.4, .34, .26), weight=-.25, muscle=.05), shape={**YOUNG, 'eyes/{}-eye-scale-incr': .6, 'chin/chin-width-decr': .25}, hair=dict(count=3400, locks=190, long=1.35, segs=12, fringe=.1, drift=1.1, fall=.22)),
    'tall': dict(tall=1.86, body=dict(male=1, age=.1, race=MIX(.2, .1, .7), weight=-.2, muscle=.3), shape=YOUNG, hair=HAIR(long=.45, fall=.1), leg=.9),
    'small': dict(tall=1.58, body=dict(male=0, age=.05, race=MIX(.2, .7, .1), weight=-.2), shape=YOUNG, hair=HAIR(long=3.2, fall=.5, fringe=.6), dress=1.4),
    'broad': dict(tall=1.75, body=dict(male=1, age=.45, race=MIX(.6, .3, .1), weight=.55, muscle=.4), hair=HAIR(long=.7), sleeve=.8),
    'child': dict(tall=1.22, body=dict(male=.5, age=-.72, race=MIX(.4, .3, .3)), hair=HAIR(long=1.1, drift=1), hem=.6),
    'old': dict(tall=1.63, body=dict(male=.4, age=.95, race=MIX(.4, .4, .2), weight=-.1), hair=HAIR(long=2.2, fringe=.6, fall=.45), dress=.7, sleeve=.85),
    'strong': dict(tall=1.73, body=dict(male=0, age=.15, race=MIX(.4, .1, .5), weight=.2, muscle=.5), shape=YOUNG, hair=HAIR(long=1.8, drift=1.2, fall=.2), leg=.6),
    'lanky': dict(tall=1.90, body=dict(male=.9, age=-.05, race=MIX(.5, .4, .1), weight=-.75, muscle=-.2), shape=YOUNG, hair=HAIR(long=.9, fall=.2), leg=.5, sleeve=.9, hem=.2),
    'round': dict(tall=1.66, body=dict(male=.85, age=.4, race=MIX(.5, .2, .3), weight=1.0, muscle=-.1), hair=HAIR(long=.5, fall=.15), sleeve=-.3, hem=.5, leg=.9),
    'teen': dict(tall=1.50, body=dict(male=.7, age=-.4, race=MIX(.3, .2, .5), weight=-.3), shape=YOUNG, hair=HAIR(long=.8, fall=.05, drift=.9), leg=3.3, sleeve=-.45, hem=.35, wide=.22),
    'gown': dict(tall=1.76, body=dict(male=0, age=.25, race=MIX(.3, .1, .6), weight=-.1), shape=YOUNG, hair=HAIR(long=3.9, fall=.6, fringe=.7), dress=.35, sleeve=.95),
    'scout': dict(tall=1.67, body=dict(male=0, age=0, race=MIX(.7, .2, .1), weight=-.3, muscle=.35), shape=YOUNG, hair=HAIR(long=2.6, fall=.45, fringe=.5), leg=2.9, sleeve=-.4, hem=.15, wide=.05),
    'giant': dict(tall=1.97, body=dict(male=1, age=.3, race=MIX(.3, .4, .3), weight=.45, muscle=.85), hair=HAIR(long=.35, fall=.1), sleeve=-.5, leg=.4, wide=.16),
}

pack = Pack(); pack.meta = dict(bones=BONES, morphs=list(MORPHS), people={})
for k in sys.argv[1:] or CAST: person(k, CAST[k])
squeeze(); pack.write(f'{OUT}/spirit.bin')
brow, lash = (np.asarray(Image.open(f'{ASSETS}/{k}/{n}/{n}.png').convert('RGBA'))[..., 3] for k, n in (('eyebrows', 'eyebrow010'), ('eyelashes', 'eyelashes01')))
Image.fromarray(np.concatenate([brow, lash], 1)).save(f'{OUT}/spirit-brow.webp', lossless=True)
