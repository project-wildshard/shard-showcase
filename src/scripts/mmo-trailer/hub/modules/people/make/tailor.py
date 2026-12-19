"""Clothes cut from the body under them: sheets blown out from the skin and
relaxed, skirts hung from the widest place, shoes on a last. Colour lies on the
points, and each piece is carried by the same bones as the body."""
from kit import *

rng = np.random.default_rng(11)


class Cloth:
    def __init__(s): s.v, s.n, s.c, s.w, s.f, s.k = [], [], [], [], [], 0
    def add(s, v, f, c, w, kind, n=None):
        """kind: 0 skin, 1 cloth, 2 hair, 3 leather, 4 straw; c is one colour or one a point"""
        used = sorted({i for q in f for i in q}); at = {i: j + s.k for j, i in enumerate(used)}; n = normals(v, f) if n is None else n
        c = np.tile(c, (len(v), 1)) if np.ndim(c) == 1 else c
        s.v.append(v[used]); s.n.append(n[used]); s.w.append(w[used]); s.c.append(np.c_[c[used], np.full(len(used), kind / 8)])
        for q in f:
            for t in ([q[0], q[1], q[2]], [q[0], q[2], q[3]]) if len(q) == 4 else (q,): s.f.append([at[i] for i in t])
        s.k += len(used)


def relax(v, f, n, k=.6):
    """smooths a sheet; its edges only along themselves, so it keeps its size"""
    q = np.array([list(x) + [x[0]] * (4 - len(x)) for x in f]); e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); e = e[e[:, 0] != e[:, 1]]
    u, c = np.unique(np.sort(e, 1), axis=0, return_counts=True); rim = np.zeros(len(v), bool); rim[u[c == 1]] = True; u = u[(c == 1) | ~(rim[u[:, 0]] & rim[u[:, 1]])]; e = np.concatenate([u, u[:, ::-1]]); e = e[~rim[e[:, 0]] | rim[e[:, 1]]]; c = np.bincount(e[:, 0], minlength=len(v))[:, None]
    for _ in range(n): s = np.zeros_like(v); np.add.at(s, e[:, 0], v[e[:, 1]]); v = np.where(c > 0, v * (1 - k) + k * s / np.maximum(c, 1), v)
    return v


def part_of(*names): return W[:, [i for i, b in enumerate(BONES) if b.rsplit('_', 1)[0] in names or b in names]].sum(1)
TORSO = part_of('spine_01', 'spine_02', 'spine_03', 'clavicle', 'pelvis'); UPPER, FORE, HAND = part_of('upperarm'), part_of('lowerarm'), part_of('hand', *[f'{f}_0{k}' for f in ('thumb', 'index', 'middle', 'ring', 'pinky') for k in (1, 2, 3)])
THIGH, CALF, FOOT = part_of('thigh'), part_of('calf'), part_of('foot', 'ball'); SKULL, NECK = part_of('head'), part_of('neck_01')


def region(mask): s = {i for i in BODY if mask[i]}; return [q for q in BF if all(i in s for i in q)]


def garment(m, v, mask, puff, tint, smooth=8, kind=1, wrinkle=0., over=None):
    f = region(mask); n = normals(v, f); v = v if over is None else over; n = n if over is None else normals(v, f); p = puff if np.ndim(puff) else np.full(len(v), puff); u = relax(v + n * p[:, None], f, smooth); n = normals(u, f)
    if wrinkle: u = u + n * (wrinkle * np.sin(u[:, 1] * 9 + np.sin(u[:, 0] * 5) * 2) * np.sin(u[:, 2] * 4 + u[:, 1] * 3))[:, None]
    c = rgb(tint) * (1 - .25 * np.clip(-n[:, 1:2], 0, 1)); m.add(u, f, c, W, kind); return u, f


def rings(rows, seg): return [[r * seg + i, (r + 1) * seg + i, (r + 1) * seg + (i + 1) % seg, r * seg + (i + 1) % seg] for r in range(rows - 1) for i in range(seg)]


def skirt(m, v, J, top, hem, tint, ease=.28, flare=1.0, folds=9, seg=80, rows=26, apron=None, long=False):
    """hung from the waist: rings round the widest thing above, falling, gathered in folds. apron=(tint, half angle, how far down): a second piece on the first"""
    body_ = [i for i in BODY if UPPER[i] + FORE[i] + HAND[i] < .05]; p = v[body_]; hip = J['thigh_l'][0][1]; knee = J['calf_l'][0][1]; cz = J['pelvis'][0][2]
    ang = np.linspace(0, 2 * np.pi, seg, endpoint=False); out, ws, last, ph = [], [], None, rng.uniform(0, 6, 3)
    for r in range(rows):
        t = r / (rows - 1); y = top + (hem - top) * t; b = p[abs(p[:, 1] - max(y, hip - .6)) < .3]; a, rr = np.arctan2(b[:, 2] - cz, b[:, 0]), np.hypot(b[:, 0], b[:, 2] - cz)
        q = np.array([max([0, *rr[abs((a - g + np.pi) % (2 * np.pi) - np.pi) < .2]]) for g in ang]) + ease * min(1, .25 + t * 4)
        for _ in range(4): q = (np.roll(q, 1) + 2 * q + np.roll(q, -1)) / 4
        last = q if last is None else np.maximum(q, last + flare * (top - hem) / rows * .12)
        z = last * (1 + (.012 + .075 * t) * np.sin(ang * folds + ph[0] + .6 * np.sin(ang * 2 + ph[1])) + .025 * t * np.sin(ang * (folds * 1.7 // 1) + ph[2]))
        out.append(np.c_[np.cos(ang) * z, np.full(seg, y) + .06 * t * np.sin(ang * 3 + ph[1]), np.sin(ang) * z + cz])
        k = np.clip((hip + .35 - y) / ((hip - knee) * .55), 0, 1); k = k * k * (3 - 2 * k) * (.88 if long else .97); side = np.clip(np.cos(ang) * 1.6 + .5, 0, 1); w = np.zeros((seg, len(BONES))); c = np.clip((knee - .5 - y) / 2.5, 0, .5)
        for s_, g in (('l', side), ('r', 1 - side)): w[:, BONES.index('thigh_' + s_)] = k * g * (1 - c); w[:, BONES.index('calf_' + s_)] = k * g * c
        up = np.clip((y - hip - .5) / 1.2, 0, 1); w[:, BONES.index('pelvis')] = (1 - k) * (1 - up); w[:, BONES.index('spine_01')] = (1 - k) * up; ws.append(w)
    o, w = np.concatenate(out), np.concatenate(ws); f = rings(rows, seg); n = normals(o, f); tt = np.repeat(np.linspace(0, 1, rows), seg)[:, None]; soil = np.clip((tt - .72) / .28, 0, 1) ** 1.5 * (1 if long else .4)
    c = rgb(tint) * (1 - .1 * tt); c = c * (1 - .45 * soil) + rgb('54432f') * .45 * soil; m.add(o, f, c, w, 1)
    if apron:
        hue, half, far = apron; mid = abs((ang - np.pi / 2 + np.pi) % (2 * np.pi) - np.pi) < half; far = int(far * rows); g = [x for x in f if all(mid[i % seg] and i // seg < far for i in x)]
        away = o - [0, 0, cz]; away[:, 1] = 0; away /= np.linalg.norm(away, axis=1, keepdims=True); u = o + away * .09; edge = (tt[:, 0] * rows > far - 2.2); c = np.where(edge[:, None], rgb(hue) * .88, rgb(hue)); m.add(u, g, c, w, 1)


def shoes(m, v, J, tint):
    """a last round each foot: wide as the widest toe, no toes; then a soft shaft"""
    f = region((FOOT + CALF > .7) & (v[:, 1] < J['foot_l'][0][1] + 1.5)); n = normals(v, f); u = v + n * .07; floor = v[sorted(BODY)][:, 1].min()
    for s in 'lr':
        a, e = J[f'foot_{s}'][0], J[f'ball_{s}'][1]; d = e - a; d[1] = 0; d /= np.linalg.norm(d); side = np.array([d[2], 0, -d[0]]); i = np.array([j for j in {j for q in f for j in q} if (v[j, 0] > 0) == (s == 'l') and v[j, 1] < a[1] + .15]); p = u[i] - [a[0], floor + .28, a[2]]
        z, x, y = p @ d, p @ side, p[:, 1]; an, r = np.arctan2(y, x), np.hypot(x, y); nr = np.zeros(len(i))
        for k in range(len(i)): da = (an - an[k] + np.pi) % (2 * np.pi) - np.pi; w = np.exp(-(z - z[k]) ** 2 / .05 - da ** 2 / .14); nr[k] = ((w * r ** 6).sum() / w.sum()) ** (1 / 6)
        mix = np.clip((z - .25) / .5, 0, 1)[:, None]; hull = np.outer(z, d) + np.outer(np.cos(an) * nr, side) + np.c_[0 * z, np.maximum(np.sin(an) * nr, -.33), 0 * z] + [a[0], floor + .28, a[2]]; u[i] = u[i] * (1 - mix) + hull * mix
    u = relax(u, f, 5); m.add(u, f, rgb(tint) * (1 - .3 * np.clip((floor + .25 - u[:, 1:2]) / .2, 0, 1)), W, 3)


def band(m, v, J, y, h, tint, ease=.16, kind=3):
    body_ = [i for i in BODY if UPPER[i] + FORE[i] + HAND[i] < .05]; p = v[body_]; seg = 48; ang = np.linspace(0, 2 * np.pi, seg, endpoint=False); cz = J['pelvis'][0][2]; b = p[abs(p[:, 1] - y) < .35]; a, rr = np.arctan2(b[:, 2] - cz, b[:, 0]), np.hypot(b[:, 0], b[:, 2] - cz)
    q = np.array([max(rr[abs((a - g + np.pi) % (2 * np.pi) - np.pi) < .2]) for g in ang]) + ease; q = (np.roll(q, 1) + 2 * q + np.roll(q, -1)) / 4; o = np.concatenate([np.c_[np.cos(ang) * (q + e), np.full(seg, y + d), np.sin(ang) * (q + e) + cz] for d, e in ((h, -.1), (h, .05), (-h, .05), (-h, -.1))])
    w = np.zeros((len(o), len(BONES))); w[:, BONES.index('spine_01')] = 1; m.add(o, rings(4, seg), rgb(tint), w, kind)
