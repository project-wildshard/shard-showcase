#!/usr/bin/env python3
"""Builds the villagers: eight bodies in homespun.

    python3 villagers.py        writes ../villagers.bin

MakeHuman's bodies and skins (CC0); every garment is made here from the body
under it: shirts and hose blown out from the skin and relaxed, skirts hung
from the widest place, scarves from the head. Colour lies on the points.
"""
from tailor import *

MADDER, WOAD, WELD, CREAM, BROWN, MOSS, GREY, RUST = '6f3a2d', '455462', '95793f', 'b3a588', '574432', '5a6044', '6f6a5b', '85573a'
LEATHER, STRAW, DARK = '3b2a1d', 'b5924e', '3a3026'


def scarf(m, v, J, tint, puff=.14, low=.6):
    """a cloth over the head, tied at the nape, open at the face"""
    h = J['head'][0]; top = v[sorted(BODY)][:, 1].max(); mask = (SKULL + NECK + TORSO > .9) & (SKULL + NECK > .35) & ~((v[:, 2] > h[2] + .55) & (v[:, 1] < top - .55)) & (v[:, 1] > h[1] - low)
    f = region(mask); n = normals(v, f); u = relax(v + n * puff, f, 9); n = normals(u, f); back = np.clip((h[2] + .25 - u[:, 2]) / .5, 0, 1); low_ = np.clip((top - .7 - u[:, 1]) / .6, 0, 1)
    u = u + n * puff * .35 + n * ((.03 + .05 * low_ * back) * np.sin(u[:, 1] * 9 - u[:, 2] * 7 + abs(u[:, 0]) * 5 + np.sin(u[:, 0] * 6)) * back)[:, None]
    w = np.zeros((len(v), len(BONES))); w[:, BONES.index('head')] = .85; w[:, BONES.index('spine_03')] = .15; m.add(u, f, rgb(tint), w, 1)
    # the loose corner down the back, over the knot
    y0, seg = top - 1.15, 13; back_z = v[sorted(BODY)][abs(v[sorted(BODY)][:, 1] - y0) < .3][:, 2].min() - .12; g = np.array([[(.75 - .62 * t) * a, y0 + .25 - 1.55 * t - .1 * abs(a), back_z + .35 * a * a * (1 - t) - .34 * t + .07 * np.sin(a * 6 + t * 3) * (.3 + t)] for t in np.linspace(0, 1, 9) for a in np.linspace(-1, 1, seg)])
    w = np.zeros((len(g), len(BONES))); t = np.repeat(np.linspace(0, 1, 9), seg); w[:, BONES.index('head')] = .6 * (1 - t); w[:, BONES.index('spine_03')] = 1 - .6 * (1 - t); m.add(g, [[j * seg + i, j * seg + i + 1, (j + 1) * seg + i + 1, (j + 1) * seg + i] for j in range(8) for i in range(seg - 1)], rgb(tint) * .95, w, 1)


def hat(m, v, J, tint='a08350', brim=1.25, sag=.45):
    b = v[sorted(BODY)]; top = b[:, 1].max(); sk = b[(b[:, 1] > top - .75)]; c = np.array([0, top - .62, (sk[:, 2].max() + sk[:, 2].min()) / 2 - .03]); rx, rz = sk[:, 0].max() + .2, np.ptp(sk[:, 2]) / 2 + .2; seg = 44; a = np.linspace(0, 2 * np.pi, seg, endpoint=False); out = []
    for y, k, e in ((.80, .02, 0), (.78, .45, 0), (.66, .82, 0), (.35, .96, 0), (0, 1.02, 0), (-.06, 1, .45), (-.12, 1, .9), (-.20, 1, 1.35), (-.25, 1, 1), (-.10, 1, .4), (-.03, .99, 0)):
        wob = .06 * np.sin(a * 3 + 1) * (e > .3) - sag * .35 * np.cos(a * 2) * e / 1.35; out.append(np.c_[np.cos(a) * (rx * k + e * brim / 1.75), np.full(seg, y) + wob, np.sin(a) * (rz * k + e * brim / 1.75)] + c)
    w = np.zeros((seg * len(out), len(BONES))); w[:, BONES.index('head')] = 1; m.add(np.concatenate(out), [q[::-1] for q in rings(len(out), seg)], rgb(tint), w, 4)


def person(tall, skin_, body_, shirt, legs=None, skirt_=None, apron=None, vest=None, hair=None, scarf_=None, hat_=False, belt=LEATHER, tunic=None, boots=LEATHER, rolled=False, shape=()):
    v = body(**body_)
    for path, k in shape: both(v, path, k) if '{}' in path else target(v, path, k)
    J = joints(v); m = Cloth(); wrist = {s: J[f'hand_{s}'][0] for s in 'lr'}; elbow = {s: J[f'lowerarm_{s}'][0] for s in 'lr'}
    along = np.zeros(len(v)); near = np.where(v[:, 0] > 0, 0, 1)
    for i, s in enumerate('lr'): d = wrist[s] - elbow[s]; t = ((v - elbow[s]) @ d) / (d @ d); along = np.where(near == i, t, along)
    stop = .35 if rolled else .93; arms = UPPER + FORE + HAND; chin = J['neck_01'][0][1] + .12
    cover = (TORSO + UPPER + FORE + NECK > .6) & ((arms < .5) | (along < stop)) & ((arms > .3) | (v[:, 1] < chin)) & (v[:, 1] > J['thigh_l'][0][1] - .4) & (THIGH < .5)
    waist = J['spine_01'][0][1] + .25; blouse = np.exp(-((v[:, 1] - waist - .55) / .5) ** 2) * (arms < .3); gather = np.sin(np.arctan2(v[:, 0], v[:, 2]) * 17 + 2 * np.sin(v[:, 1] * 2))
    puff = .20 + .14 * np.clip(arms, 0, 1) + .17 * blouse * (1 + .25 * gather); worn, _ = garment(m, v, cover, puff, shirt, 22, wrinkle=.045)
    legged = (THIGH + CALF + FOOT + TORSO > .6) & (v[:, 1] < J['pelvis'][0][1] + .7) & (v[:, 1] > J['foot_l'][0][1] + .75); garment(m, v, legged, .13 if skirt_ else .24, legs or DARK, 9, wrinkle=.05)
    shoes(m, v, J, boots)
    if vest: garment(m, v, (TORSO > .45) & (v[:, 1] < chin - .62) & (v[:, 1] > waist - .9) & ~((abs(v[:, 0]) < .10 + .10 * (v[:, 1] - waist) / 3) & (v[:, 2] > J['spine_03'][0][2] + .3)), .075, vest, 1, over=worn)
    if tunic is not None: skirt(m, v, J, waist + .1, J['calf_l'][0][1] + tunic, shirt, ease=.36, flare=.9, folds=8)
    if skirt_: skirt(m, v, J, waist + .15, J['foot_l'][0][1] + .35, skirt_, flare=1.5, folds=13, rows=34, long=True, apron=apron and (apron, .95, .72))
    if belt: band(m, v, J, waist + .05, .13, belt if not apron else apron, .34 if vest else .24, 3 if not apron else 1)
    if hair:
        name, tint = hair; p, f, w, _, c = asset('hair', name, v); g = c[:, :3].mean(1, keepdims=True); m.add(p, [q for q in f if c[q, 3].mean() > .25], np.clip(rgb(tint) * (.35 + 1.3 * g / max(g.mean(), .05) * .5), 0, 1), w, 2)
    if scarf_: scarf(m, v, J, scarf_)
    if hat_: hat(m, v, J)
    bare = (SKULL + NECK > .5) | (HAND > .3) | ((FORE > .4) & (along > stop - .12)) | ((NECK + TORSO > .6) & (v[:, 1] > chin - .5)); f = region(bare); pairs = {tuple(q): t for q, t in zip(BF, BFT)}; skn = sample(skin(skin_), BVT, f, [pairs[tuple(q)] for q in f], len(v))[:, :3]
    brow = skn * np.array([.94, .86, .80]); m.add(v, f, brow, W, 0, normals(v, [q for q in BF if all(i in BODY for i in q)]))
    ep, *_ = asset('eyes', 'high-poly', v)
    for side in (ep[:, 0] > 0, ep[:, 0] < 0):  # a ball each, dark where it looks out
        q = ep[side]; lo, hi = q.min(0), q.max(0); r = (hi - lo)[:2].mean() / 2; c = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, hi[2] - r * 1.03]; o = [[np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)] for a in np.linspace(.02, 1.9, 9) for b in np.linspace(0, 2 * np.pi, 14, endpoint=False)]; o = np.array(o)
        w = np.zeros((len(o), len(BONES))); w[:, BONES.index('head')] = 1; col = np.where(o[:, 2:] > .88, rgb('2a1d14'), rgb('b9aca0')); m.add(o * r + c, [x[::-1] for x in rings(9, 14)], col, w, 0)
    b = v[sorted(BODY)]; s = tall / np.ptp(b[:, 1]); base = np.concatenate(m.v)[:, 1].min(); mv = lambda p: (np.asarray(p) - [0, base, 0]) * s
    return dict(v=mv(np.concatenate(m.v)), n=np.concatenate(m.n), c=np.concatenate(m.c), w=np.concatenate(m.w), f=np.array(m.f), J={b_: [mv(a).round(4).tolist(), mv(e).round(4).tolist()] for b_, (a, e) in J.items()})


MIX = lambda a, b, c: {'caucasian': a, 'asian': b, 'african': c}
CAST = {
    'basket': dict(tall=1.64, skin_='young_caucasian_female', body_=dict(male=0, age=.25, race=MIX(.6, .2, .2), weight=.1), shirt=CREAM, vest=MADDER, skirt_=WOAD, apron='a99c80', scarf_='c4b491', rolled=True),
    'yoke': dict(tall=1.77, skin_='middleage_caucasian_male', body_=dict(male=1, age=.4, race=MIX(.6, .2, .2), weight=.05, muscle=.2), shirt=WOAD, legs=BROWN, tunic=-.2, hair=('short04', '4a3826'), rolled=True),
    'hoe': dict(tall=1.74, skin_='middleage_asian_male', body_=dict(male=1, age=.55, race=MIX(.3, .6, .1), muscle=.2), shirt=CREAM, vest=BROWN, legs=GREY, tunic=.5, hat_=True, hair=('short02', '2a211a'), rolled=True),
    'water': dict(tall=1.66, skin_='middleage_caucasian_female', body_=dict(male=0, age=.5, race=MIX(.5, .1, .4), weight=.3), shirt=WELD, skirt_=BROWN, apron=CREAM, scarf_=RUST, rolled=True),
    'mend': dict(tall=1.70, skin_='old_caucasian_male', body_=dict(male=1, age=.85, race=MIX(.7, .2, .1), weight=.2), shirt='8d8570', vest=MOSS, legs=DARK, tunic=.4, hair=('short03', 'b6b0a4')),
    'child': dict(tall=1.18, skin_='young_caucasian_female', body_=dict(male=.5, age=-.75, race=MIX(.5, .3, .2)), shirt=RUST, legs=CREAM, tunic=.2, hair=('short02', '7a5a34')),
    'sheaf': dict(tall=1.80, skin_='young_african_male', body_=dict(male=1, age=.15, race=MIX(.1, .1, .8), muscle=.25), shirt=MOSS, legs=CREAM, tunic=.1, hair=('short01', '17120f'), rolled=True),
    'washer': dict(tall=1.68, skin_='young_asian_female', body_=dict(male=0, age=.2, race=MIX(.3, .7, 0)), shirt='c2b597', skirt_=MADDER, vest=WOAD, hair=('braid01', '1e1712'), rolled=True),
}

def far(p, cell=.042):
    """the same body in about a tenth of the points, for a crowd: points that share a small cube become one"""
    key = np.c_[np.floor(p['v'] / cell), np.round(p['c'][:, 3] * 8), np.round(p['c'][:, :3] ** .5 * 4)].astype(int); _, at = np.unique(key, axis=0, return_inverse=True); at = at.ravel(); k = at.max() + 1; c = np.bincount(at)[:, None]
    def mean(a): o = np.zeros((k, a.shape[1])); np.add.at(o, at, a); return o / c
    f = at[p['f']]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; _, one = np.unique(np.sort(f, 1), axis=0, return_index=True); n = mean(p['n']); c_ = mean(p['c'])
    return dict(v=mean(p['v']), n=n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9), c=c_, w=mean(p['w']), f=f[one])


pack = Pack(); pack.meta = dict(bones=BONES, parents=[RIG[b]['parent'] for b in BONES], people={})
for k, s in CAST.items():
    p = person(**s); pack.meta['people'][k] = dict(tall=s['tall'], joints=p['J'])
    for name, q in ((k, p), ('far.' + k, far(p))):
        ix, w = four(q['w']); pack.add(name + '.p', q['v'], 'q16'); pack.add(name + '.n', q['n'], 'n8'); pack.add(name + '.c', np.clip(q['c'], 0, 1) * 255, 'u1'); pack.add(name + '.ix', ix, 'u1'); pack.add(name + '.w', w, 'u1'); pack.add(name + '.f', q['f'], '<u4' if len(q['v']) > 65535 else '<u2'); print(name, len(q['v']), 'vertices', len(q['f']), 'triangles')
pack.write(f'{OUT}/villagers.bin')
