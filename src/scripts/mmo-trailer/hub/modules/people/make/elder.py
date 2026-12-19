#!/usr/bin/env python3
"""Builds the elder: head, hands, eyes, hair and the shapes the face can take.

    python3 elder.py            writes ../elder.bin, ../elder-*.webp

Neither an old man nor an old woman: halfway between the two in MakeHuman's
body, with a skin mixed from three of its old ones. The wrinkles are ours,
drawn as strokes on the face, pushed into the shape and the light.
"""
import sys
from tailor import *

TALL = 1.60
S, SIDE = 4, 768  # the map of the face is this many times finer than the skin picture
M = 349.5  # the middle of the face on that map
rng = np.random.default_rng(7)

# --- the body ---------------------------------------------------------------
v = body(.5, 1, {'caucasian': .4, 'asian': .34, 'african': .26}, weight=-.45, muscle=-.35)
for path, k in {
    'head/head-age-incr': .75, 'head/head-fat-decr': .35, 'head/head-oval': .3, 'cheek/{}-cheek-volume-decr': .55, 'cheek/{}-cheek-inner-decr': .45,
    'cheek/{}-cheek-bones-incr': .45, 'cheek/{}-cheek-trans-down': .25, 'forehead/forehead-temple-decr': .6, 'eyes/{}-eye-bag-incr': .75, 'eyes/{}-eye-bag-out': .35,
    'eyes/{}-eye-eyefold-down': .75, 'eyes/{}-eye-corner2-down': .4, 'eyes/{}-eye-height2-decr': .12, 'eyes/{}-eye-scale-incr': .12, 'nose/nose-hump-incr': .4, 'nose/nose-scale-vert-incr': .3,
    'nose/nose-point-down': .35, 'nose/nose-width2-incr': .25, 'nose/nose-volume-incr': .2, 'mouth/mouth-laugh-lines-in': .55, 'mouth/mouth-upperlip-volume-decr': .6,
    'mouth/mouth-lowerlip-volume-decr': .5, 'mouth/mouth-scale-horiz-incr': .25, 'mouth/mouth-dimples-in': .2, 'chin/chin-jaw-drop-incr': .2, 'ears/{}-ear-scale-vert-incr': .3,
}.items(): both(v, path, k) if '{}' in path else target(v, path, k)
# a face is not a mirror
for path, k in {'eyes/l-eye-trans-down': .12, 'eyes/r-eye-bag-incr': .12, 'cheek/l-cheek-volume-decr': .15, 'nose/nose-trans-in': .08, 'mouth/mouth-angles-down': .1, 'eyes/l-eye-height2-decr': .08}.items(): target(v, path, k)
smile = lambda u, k: (target(u, 'expression/units/caucasian/mouth-corner-puller', k), both(u, 'expression/units/caucasian/eye-{}-slit'.replace('{}', '{}'), 0))[0]
U = 'expression/units/caucasian/'
LR = lambda u, path, k: [target(u, U + path.format(s), k) for s in ('left', 'right')][0]
smile(v, .22); LR(v, 'eye-{}-slit', .18)  # at rest the face is already kind
J = joints(v)

MORPHS = {
    'blinkL': lambda u: target(u, U + 'eye-left-closure', 1), 'blinkR': lambda u: target(u, U + 'eye-right-closure', 1),
    'squint': lambda u: LR(u, 'eye-{}-slit', 1), 'browUp': lambda u: LR(u, 'eyebrows-{}-up', 1), 'browIn': lambda u: LR(u, 'eyebrows-{}-inner-up', 1),
    'browDown': lambda u: LR(u, 'eyebrows-{}-down', 1), 'smile': lambda u: smile(u, 1), 'jaw': lambda u: target(u, U + 'mouth-open', 1),
    'wide': lambda u: target(u, U + 'mouth-retraction', 1), 'round': lambda u: target(u, U + 'mouth-pursing', 1),
}
shapes = [v]
for f in MORPHS.values(): u = v.copy(); f(u); shapes.append(u)
stack = np.concatenate(shapes, 1)
scale = TALL / np.ptp(v[sorted(BODY)][:, 1]); floor = v[sorted(BODY)][:, 1].min()
metre = lambda p: (np.asarray(p) - [0, floor, 0]) * scale


def part(keep, rounds, cut=None):
    """a piece of the body, subdivided, its vertices split where the skin picture is"""
    q = [(a, BVT[b]) for a, b in zip(BF, BFT) if all(i in keep for i in a)]
    p, f, t, w = stack, [x[0] for x in q], [x[1] for x in q], W
    for _ in range(rounds): p, f, t, w = subdivide(p, f, t, w)
    n = [normals(p[:, k * 3:k * 3 + 3], f) for k in range(len(shapes))]
    key = np.concatenate([f.reshape(-1, 1), np.round(t.reshape(-1, 2) * 1e5).astype(int)], 1)
    uk, inv = np.unique(key, axis=0, return_inverse=True); src = uk[:, 0]
    quads = inv.reshape(-1, 4); tris = np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]])
    return dict(p=p[src], n=[x[src] for x in n], uv=uk[:, 1:] / 1e5, w=w[src], f=tris)


face = part({i for i in BODY if v[i][1] > J['neck_01'][0][1] - .62 and W[i, bone('head', 'neck_01', 'spine_03')].sum() > .75 and abs(v[i][0]) < 1.5}, 2)
cx, cy = face['uv'][:, 1] * 2048 - 640, face['uv'][:, 0] * 2048 - 1280  # places on the map, in pixels of the old picture
print('face', len(face['p']), 'vertices', len(face['f']), 'triangles')

# --- the map of the face -----------------------------------------------------
N = SIDE * S


def upright(name, box=(640, 1280, 1408, 2048), by=S):
    im = Image.open(skin(name)).convert('RGB').rotate(-90, expand=True).crop(box)
    return np.asarray(im.resize((im.width * by, im.height * by), Image.BICUBIC), np.float32) / 255


def strokes(lines, size):
    """lines: (points, width, depth, puff) in old pixels and millimetres. Returns the height they press into the skin."""
    H = np.zeros((size, size), np.float32)
    for pts, wide, deep, puff in lines:
        pts = np.array(pts, float); t = np.linspace(0, 1, 60); k = np.linspace(0, 1, len(pts))
        # a smooth line through the points, then a hand's unsteadiness
        P = np.stack([np.interp(t, k, pts[:, j]) for j in (0, 1)], 1)
        for _ in range(6): P[1:-1] = (P[:-2] + 2 * P[1:-1] + P[2:]) / 4
        seg = np.linalg.norm(np.diff(pts, axis=0), axis=1).sum()
        wob = np.interp(t, np.linspace(0, 1, max(3, int(seg / 7))), rng.normal(0, .5, max(3, int(seg / 7)))); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        P += np.stack([-d[:, 1], d[:, 0]], 1) * wob[:, None]
        fade = np.minimum(1, np.minimum(t, 1 - t) * 5) ** .8 * (1 + .35 * np.interp(t, np.linspace(0, 1, 9), rng.uniform(-1, 1, 9)))
        r = wide * 7; lo = np.maximum(0, ((P.min(0) - r) * S)).astype(int); hi = np.minimum(size, ((P.max(0) + r) * S)).astype(int)
        if (hi <= lo).any(): continue
        yy, xx = np.mgrid[lo[1]:hi[1], lo[0]:hi[0]] / S
        best = np.full(xx.shape, 1e9, np.float32); amp = np.zeros_like(best)
        for a in range(59):
            e = P[a + 1] - P[a]; q = np.clip(((xx - P[a, 0]) * e[0] + (yy - P[a, 1]) * e[1]) / (e @ e + 1e-9), 0, 1)
            dd = np.hypot(xx - P[a, 0] - e[0] * q, yy - P[a, 1] - e[1] * q); m = dd < best
            best[m] = dd[m]; amp[m] = (fade[a] + (fade[a + 1] - fade[a]) * q)[m]
        x = best / wide
        H[lo[1]:hi[1], lo[0]:hi[0]] += deep * amp * (-np.exp(-x * x * 1.6) + puff * np.exp(-((x - 2.4) / 1.5) ** 2))
    return H


def both_sides(dx_pts, *rest, jitter=1.2):
    out = []
    for s in (-1, 1):
        j = rng.normal(0, jitter, (len(dx_pts), 2)); out.append(([(M + s * (x + a), y + b) for (x, y), (a, b) in zip(dx_pts, j)], *rest))
    return out


L = []
# the brow: long folds that rise over each eye and dip between them
for y, deep, reach in ((306, .28, 62), (320, .5, 84), (335, .75, 96), (350, .85, 98), (364, .75, 88), (377, .45, 64)):
    cut = rng.uniform(-12, 12)
    if rng.random() < .5: L.append(([(M + x, y - 7 * np.sin(abs(x) / 96 * 2.6) + 4 * np.exp(-(x / 22) ** 2) + rng.normal(0, .8)) for x in np.linspace(-reach, reach, 13)], 1.9, deep, .4))
    else:
        L.append(([(M + x, y - 7 * np.sin(abs(x) / 96 * 2.6) + 4 * np.exp(-(x / 22) ** 2) + rng.normal(0, .8)) for x in np.linspace(-reach, cut + 8, 8)], 1.9, deep, .4))
        L.append(([(M + x, y + 2.6 - 7 * np.sin(abs(x) / 96 * 2.6) + 4 * np.exp(-(x / 22) ** 2) + rng.normal(0, .8)) for x in np.linspace(cut - 6, reach * .95, 8)], 1.9, deep * .9, .4))
for _ in range(26): x, y, w = rng.uniform(-90, 78), rng.uniform(300, 384), rng.uniform(14, 40); L.append(([(M + x + w * t, y - 5 * np.sin(abs(x + w * t) / 96 * 2.6) + rng.normal(0, 1)) for t in (0, .33, .66, 1)], .8, rng.uniform(.06, .16), .3))
# between the brows, and across the root of the nose
L += [([(M - 13, 366), (M - 11, 380), (M - 10, 394), (M - 13, 406)], 2.0, .85, .5), ([(M + 11, 370), (M + 9, 384), (M + 10, 400)], 1.8, .65, .5), ([(M + 19, 378), (M + 17, 392), (M + 20, 402)], 1.3, .3, .4)]
L += [([(M - 17, 416), (M, 413), (M + 16, 417)], 1.5, .4, .4), ([(M - 13, 424), (M, 422), (M + 14, 424)], 1.2, .25, .4)]
# crow's feet
for a0, a1, r0, r1, deep in ((-38, -46, 8, 34, .4), (-22, -28, 7, 44, .6), (-7, -10, 6, 52, .75), (9, 8, 6, 54, .75), (24, 26, 8, 50, .65), (39, 44, 10, 40, .45), (54, 60, 12, 30, .25)):
    c = (101, 439); L += both_sides([(c[0] + np.cos(np.radians(a0 + (a1 - a0) * t)) * (r0 + (r1 - r0) * t), c[1] + np.sin(np.radians(a0 + (a1 - a0) * t)) * (r0 + (r1 - r0) * t)) for t in (0, .3, .6, 1)], 1.35, deep, .5)
# under the eyes
L += both_sides([(46, 444), (54, 456), (68, 463), (84, 461), (98, 452)], 1.3, .45, .45) + both_sides([(40, 450), (47, 466), (62, 477), (82, 477), (103, 466)], 2.0, .8, .55)
L += both_sides([(58, 452), (72, 456), (88, 453)], .9, .22, .4) + both_sides([(60, 486), (80, 488), (104, 480), (124, 470)], 1.4, .28, .4) + both_sides([(36, 458), (40, 476), (50, 490)], 1.4, .3, .4)
# upper lids
L += both_sides([(48, 424), (62, 416), (80, 415), (98, 424)], 1.0, .25, .3) + both_sides([(52, 419), (68, 410), (90, 413), (104, 424)], 1.1, .3, .3)
# nose to mouth, and down from its corners
L += both_sides([(27, 494), (34, 506), (44, 522), (54, 540), (63, 560), (66, 580), (62, 598)], 3.3, 1.7, .55, jitter=1.6) + both_sides([(41, 586), (45, 602), (46, 620), (42, 640)], 2.2, .9, .45)
L += both_sides([(52, 522), (63, 538), (74, 560), (77, 582)], 1.2, .35, .4)
# the hollow cheek: long curves outside the first
L += both_sides([(84, 506), (93, 530), (95, 560), (88, 594), (74, 622)], 2.3, .75, .5) + both_sides([(104, 500), (115, 530), (118, 566), (108, 606), (92, 640)], 2.0, .55, .5) + both_sides([(126, 520), (134, 552), (132, 592), (118, 630)], 1.7, .35, .5)
L += both_sides([(70, 600), (66, 618), (56, 634)], 1.5, .4, .4)
# round the lips
for x in np.arange(-30, 31, 5.2): L.append(([(M + x * 1.1, 545 + rng.uniform(-3, 4)), (M + x, 556), (M + x * .93, 568)], .9, rng.uniform(.2, .42), .35)); L.append(([(M + x * .95, 592), (M + x, 600), (M + x * 1.08, 611 + rng.uniform(-3, 4))], .9, rng.uniform(.12, .3), .35))
L += [([(M - 26, 626), (M, 620), (M + 26, 627)], 2.2, .7, .4)]
# fine lines on the cheeks, across one another as on old leather
for _ in range(420):
    s = rng.choice((-1, 1)); x, y = rng.uniform(52, 150), rng.uniform(470, 660); a = np.radians(rng.choice((62, 118, 20)) + rng.normal(0, 13)); l = rng.uniform(5, 20)
    L.append(([(M + s * (x + np.cos(a) * l * t), y + np.sin(a) * l * t + rng.normal(0, .5)) for t in (0, .35, .7, 1)], rng.uniform(.55, .9), rng.uniform(.04, .15), .35))
for _ in range(150):
    s = rng.choice((-1, 1)); x, y = rng.uniform(44, 108), rng.uniform(446, 482); l = rng.uniform(4, 13); L.append(([(M + s * (x + l * t), y + (x - 72) * .12 * t + rng.normal(0, .5)) for t in (0, .5, 1)], .6, rng.uniform(.05, .14), .3))
# the neck: rings and cords
for y, d in ((668, .6), (690, .9), (712, .7), (736, .9)): L.append(([(M + x, y + 8 * np.cos(x / 110) + rng.normal(0, 1.4)) for x in np.linspace(-130, 130, 14)], 2.2, d, .4))
H = strokes(L, N)
big = blur(H, 3)

# what the photographs know: their finest light and dark is taken as height
tone = lambda a: a @ np.array([.3, .59, .11], np.float32)
pics = {k: upright(k) for k in ('old_caucasian_female', 'old_asian_female', 'old_caucasian_male', 'old_asian_male', 'middleage_african_male')}
fine = sum(k * (tone(pics[n]) - blur(tone(pics[n]), 9)) for n, k in (('old_caucasian_female', .75), ('old_caucasian_male', .45)))
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32) / S
eyes = np.exp(-(((np.abs(xx - M) - 72) / 34) ** 2 + ((yy - 436) / 15) ** 2) ** 2); lips = np.exp(-(((xx - M) / 40) ** 2 + ((yy - 578) / 17) ** 2) ** 2); nost = np.exp(-(((np.abs(xx - M) - 16) / 9) ** 2 + ((yy - 517) / 8) ** 2) ** 2)
hair = np.clip((300 - yy) / 22 + ((np.abs(xx - M) - 128) / 14).clip(0, 9) * (yy < 470), 0, 1)
calm = (1 - eyes) * (1 - nost) * (1 - .6 * lips) * (1 - hair)
pores = np.minimum(0, noise(N, N, 5.2, rng) - .12) + .5 * np.minimum(0, noise(N, N, 8.5, rng) - .2)
nose = np.exp(-(((xx - M) / 34) ** 2 + ((yy - 495) / 30) ** 2)); rough = .6 + .4 * nose + .3 * np.exp(-((np.abs(xx - M) - 70) / 40) ** 2 - ((yy - 520) / 50) ** 2)
grain = noise(N, N, 3, rng) * .5 + noise(N, N, 11, rng, (1, 1.6)) * .8
detail = H + calm * (fine * 1.5 + pores * .085 * rough + grain * .018) + .05 * noise(N, N, 60, rng) * calm

# --- its colour: the large tones of five skins, one photograph's fine ones ----
avg = sum(k * blur(pics[n], 10) for n, k in (('old_caucasian_female', .22), ('old_asian_female', .12), ('old_caucasian_male', .24), ('old_asian_male', .24), ('middleage_african_male', .18)))
col = avg * (1 + 1.15 * (fine / (blur(tone(pics['old_caucasian_female']), 9) + .05))[..., None] * (1 - .75 * eyes - .7 * nost)[..., None].clip(0, 1))
plain = blur(avg[int(470 * S):int(540 * S), int(200 * S):int(270 * S)], 4).mean((0, 1))
col = col * (1 - .8 * eyes[..., None]) + plain * np.array([.82, .70, .66], np.float32) * .8 * eyes[..., None]  # the painted eyes go
col = col * (1 - hair[..., None]) + plain * np.array([.96, .93, .9], np.float32) * hair[..., None]  # and the shaved scalp
col = col * (1 - lips[..., None] * .55) + plain * np.array([.9, .68, .63], np.float32) * lips[..., None] * .55
cav = np.clip(blur(H, 5) - H, 0, 1.2) + .4 * np.clip(blur(H, 16) - blur(H, 4), 0, 1)
col *= np.exp(-cav[..., None] * np.array([.42, .72, .85], np.float32))
red = .10 * nose + .09 * np.exp(-((np.abs(xx - M) - 92) / 34) ** 2 - ((yy - 505) / 30) ** 2) + .05 * noise(N, N, 70, rng) + .035 * noise(N, N, 22, rng)
col *= np.stack([1 + .35 * red, 1 - .9 * red, 1 - 1.0 * red], -1)
col *= (1 + .05 * noise(N, N, 130, rng) + .045 * noise(N, N, 30, rng) + .03 * noise(N, N, 7, rng))[..., None]
for _ in range(95):  # the sun's spots
    s = rng.choice((-1, 1)); x, y = M + s * abs(rng.normal(88, 34)), rng.choice((rng.uniform(300, 400), rng.uniform(455, 620))); r = rng.gamma(2.2, .85) + .5
    a = slice(int(max(0, (y - 4 * r) * S)), int(min(N, (y + 4 * r) * S))), slice(int(max(0, (x - 4 * r) * S)), int(min(N, (x + 4 * r) * S)))
    d = np.hypot(xx[a] - x, (yy[a] - y) * rng.uniform(.8, 1.2)) / r; d = d * (1 + .3 * noise(*d.shape, max(4, r * 2), rng)); k = rng.uniform(.1, .34) / (1 + np.exp((d - 1) * 5)); col[a] *= np.exp(-k[..., None] * np.array([.7, 1.25, 1.6], np.float32))
col = np.clip(col * np.array([.98, .97, .96], np.float32), 0, 1)
gloss = np.clip(.60 - .10 * nose - .05 * np.exp(-((yy - 335) / 40) ** 2) - .12 * lips + .10 * cav - .5 * np.minimum(0, pores) * .2 + .05 * noise(N, N, 14, rng), 0, 1)


def normal_map(h, mm):
    """h in millimetres, mm the size of one pixel"""
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / (2 * mm); gy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) / (2 * mm)
    n = np.stack([-gx, -gy, np.ones_like(gx)], -1); return n / np.linalg.norm(n, axis=-1, keepdims=True)


def save(name, a, q=92): Image.fromarray(np.round(np.clip(a, 0, 1) * 255).astype('u1')).save(f'{OUT}/{name}', quality=q, method=6); print(name, f'{os.path.getsize(f"{OUT}/{name}") / 1e6:.2f} MB')


mm = float(np.median(np.linalg.norm(np.diff(metre(face['p'][:, :3])[face['f'][:, :2]], axis=1)[:, 0], axis=1) / np.maximum(np.hypot(*np.stack([np.diff(cx[face['f'][:, :2]])[:, 0], np.diff(cy[face['f'][:, :2]])[:, 0]])), 1e-6))) * 1000 / S
print('one pixel of the face map is', round(mm, 3), 'mm')
save('elder-face.webp', col, 90); save('elder-face-n.webp', normal_map(detail, mm) * .5 + .5, 90)
eye = lambda n: np.asarray(Image.open(f'{ASSETS}/eyes/materials/{n}_eye.png').convert('RGB')).astype(float) / 255
save('elder-eye.webp', eye('grey') * .45 + eye('brownlight') * .55, 90)
save('elder-face-r.webp', np.stack([gloss, np.exp(-cav * .9), np.zeros_like(gloss)], -1)[::2, ::2], 86)

# press the big folds into the shape itself; the normals stay the smooth ones, since the map holds the light
ix, iy = np.clip(cx * S, 0, N - 1).astype(int), np.clip(cy * S, 0, N - 1).astype(int); on = (cx > 0) & (cx < SIDE) & (cy > 0) & (cy < SIDE)
push = np.where(on, big[iy, ix], 0) / 1000 / scale
for k in range(len(shapes)): face['p'][:, k * 3:k * 3 + 3] += face['n'][0] * push[:, None]
face['uv'] = np.stack([cx / SIDE, 1 - cy / SIDE], 1)

# --- hands --------------------------------------------------------------------
arm = [i for i, b in enumerate(BONES) if b.split('_')[0] in ('lowerarm', 'hand', 'thumb', 'index', 'middle', 'ring', 'pinky')]
hands = part({i for i in BODY if W[i, arm].sum() > .6}, 2)
u, t = hands['uv'][:, 0], hands['uv'][:, 1]; hb = (736, 1600, 1600, 2048)  # where the hands lie on the skin picture
skins = [np.asarray(Image.open(skin(n)).convert('RGB').crop(hb).resize(((hb[2] - hb[0]) * 3, (hb[3] - hb[1]) * 3), Image.BICUBIC), np.float32) / 255 for n in ('old_caucasian_male', 'old_asian_male', 'old_caucasian_female')]
hc = skins[0] * .4 + skins[1] * .35 + skins[2] * .25; tc = tone(skins[0]) * .6 + tone(skins[2]) * .4; hh, hw = tc.shape; hf = tc - blur(tc, 8)
hc = hc * np.array([.86, .80, .74], np.float32) * (1 + .9 * hf / (blur(tc, 8) + .05))[..., None] * (1 + .06 * noise(hh, hw, 40, rng) + .05 * noise(hh, hw, 9, rng))[..., None]
for _ in range(70):
    x, y, r = rng.uniform(0, hw), rng.uniform(0, hh), rng.gamma(2.2, 1.9) + 2; a = slice(int(max(0, y - 4 * r)), int(min(hh, y + 4 * r + 1))), slice(int(max(0, x - 4 * r)), int(min(hw, x + 4 * r + 1))); Y, X = np.mgrid[a]
    hc[a] *= np.exp(-(rng.uniform(.1, .3) / (1 + np.exp((np.hypot(X - x, Y - y) / r - 1) * 5)))[..., None] * np.array([.7, 1.2, 1.5], np.float32))
hmm = .28
save('elder-hand.webp', hc, 90); save('elder-hand-n.webp', normal_map(hf * 2.6 + .05 * noise(hh, hw, 4, rng) + .12 * noise(hh, hw, 9, rng, (1, 2)) * .5, hmm) * .5 + .5, 88)
hands['uv'] = np.stack([(u * 2048 - hb[0]) / (hb[2] - hb[0]), 1 - ((1 - t) * 2048 - hb[1]) / (hb[3] - hb[1])], 1)

# --- eyes: only where they sit; the ball itself is made in the page ------------
ep, ef, ew, _, _ = asset('eyes', 'high-poly', v); eye = {}
for s, side in (('l', ep[:, 0] > 0), ('r', ep[:, 0] < 0)):
    p = ep[side]; lo, hi = p.min(0), p.max(0); r = float((hi - lo)[:2].mean() / 2); eye[s] = dict(at=metre([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, hi[2] - r * 1.035]).round(5).tolist(), r=round(r * scale, 5))
print('eyes', eye)

# --- hair: single hairs, each a thin tapering ribbon rooted in the skin --------
P0 = metre(face['p'][:, :3]); N0 = face['n'][0]


def root(x, y):
    d = (cx - x) ** 2 + (cy - y) ** 2; k = np.argpartition(d, 3)[:3]; w = 1 / (d[k] + .01); w /= w.sum(); n = (N0[k] * w[:, None]).sum(0); return (P0[k] * w[:, None]).sum(0), n / np.linalg.norm(n)


hairs = []  # points, width, shade
def hair_line(p, n, way, length, curl, lift, width, shade, segs, fall=0.):
    """grows from p along the skin: `way` is where it lies, `lift` how far it stands off"""
    way = way - n * (way @ n); way /= np.linalg.norm(way) + 1e-9; d = way * np.cos(lift) + n * np.sin(lift); pts = [p - n * .0004]
    for k in range(segs):
        d = d + curl * length / segs + np.array([0, -fall / segs, 0]); d /= np.linalg.norm(d); pts.append(pts[-1] + d * length / segs)
    hairs.append((np.array(pts), width, shade))


for s in (-1, 1):  # eyebrows: long, sparse, wiry
    for _ in range(330):
        q = rng.beta(1.25, 1.5); dx = 30 + 84 * q; y = 403 - 15 * np.sin(q * 2.5) + 5 * q + rng.normal(0, 3.4 * (1 - .45 * q)); p, n = root(M + s * dx, y)
        out = np.array([np.sign(p[0]) * 1., 0, -.15]); way = out * (.35 + 1.1 * q) + np.array([0, 1.15 - 1.75 * q, 0]) + rng.normal(0, .22, 3)
        hair_line(p, n, way, rng.uniform(.005, .0105) * (1 + .6 * (rng.random() < .08)), rng.normal(0, 14, 3) + np.array([0, -18, 0]), rng.uniform(.18, .55), rng.uniform(.00009, .00015), rng.uniform(.5, 1), 5)
for _ in range(5200):  # what shows of the hair under the hood: grown back and down from the brow and the temples
    side = rng.choice((-1, 1)); a = rng.uniform(0, 1)
    if a < .55: dx, y = rng.uniform(0, 112), 0; y = 286 - 14 * np.cos(dx / 30) * (dx < 60) - rng.exponential(13) + (dx / 112) ** 3 * 22
    else: q = rng.uniform(0, 1); dx, y = 118 + 14 * np.sin(q * 3) + rng.exponential(13), 296 + 128 * q
    p, n = root(M + side * dx, y); sx = np.sign(p[0]) or 1
    way = np.array([sx * (.25 + dx / 120), .55 - dx / 110, -1.1]) + rng.normal(0, .16, 3); wisp = rng.random() < .05
    hair_line(p, n, way if not wisp else np.array([sx * .9, -.7, .25]) + rng.normal(0, .3, 3), rng.uniform(.05, .10) * (.75 if wisp else 1), rng.normal(0, 6 if not wisp else 13, 3), rng.uniform(.12, .5) if not wisp else .9, rng.uniform(.00011, .00018), rng.uniform(.45, 1), 9, .35 if not wisp else 1.3)
print(len(hairs), 'hairs')
hp, hn, hcx, hfx, k = [], [], [], [], 0
for pts, width, shade in hairs:
    lim = np.interp(pts[:, 1], [1.38, 1.45, 1.50, 1.55, 1.60, 1.64], [.104, .104, .098, .084, .066, .012]) * np.interp(pts[:, 2], [-.10, -.05, .0, .13, .165, .20], [.2, .7, 1, 1, 1.25, 2.5]); pts = np.c_[np.clip(pts[:, 0], -lim, lim), np.minimum(pts[:, 1], 1.628), np.maximum(pts[:, 2], -.075)]  # under the hood
    d = np.gradient(pts, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; o = pts - metre(J['head'][0]) - [0, .06, 0]; o /= np.linalg.norm(o, axis=1, keepdims=True); side = np.cross(d, o); side /= np.linalg.norm(side, axis=1, keepdims=True) + 1e-9
    tw = rng.uniform(0, 1); side = side * np.cos(tw) + o * np.sin(tw); m = len(pts); wd = width * np.linspace(1, .25, m)[:, None]
    hp += [pts - side * wd, pts + side * wd]; hn += [d, d]; hcx += [np.full(2 * m, shade)]
    for i in range(m - 1): hfx += [[k + i, k + m + i, k + i + 1], [k + m + i, k + m + i + 1, k + i + 1]]
    k += 2 * m

# --- the whole body, coarse: what the cloth falls on, in the cloth's own making ---
keep = sorted(BODY); at = {i: j for j, i in enumerate(keep)}; bf = [[at[i] for i in q] for q in BF if all(i in at for i in q)]

# --- the robe: body and skirt, under the mantle and the sleeves ---
near = np.where(v[:, 0] > 0, 0, 1); along = np.zeros(len(v))
for i, s in enumerate('lr'): d = J[f'lowerarm_{s}'][0] - J[f'upperarm_{s}'][0]; t = ((v - J[f'upperarm_{s}'][0]) @ d) / (d @ d); along = np.where(near == i, t, along)
arms = UPPER + FORE + HAND; robe = Cloth(); waist = J['spine_01'][0][1] + .25
# it hangs from the shoulders and the chest straight down: no waist, no bust
hung = v.copy(); core = np.array([i for i in sorted(BODY) if TORSO[i] > .5 and arms[i] < .35 and v[i, 1] < J['neck_01'][0][1] - .1]); cz = J['spine_02'][0][2] + .1; px, py, pz = v[core, 0], v[core, 1], v[core, 2] - cz; an, rr = np.arctan2(px, pz), np.hypot(px, pz)
def widest(y, get): d = py - y; return (get * np.exp(-np.where(d > 0, d ** 2 / 6., d ** 2 / .2))).max()  # what is above carries what is below
for k, i in enumerate(core):
    rx, front_, back_ = widest(py[k], abs(px)), widest(py[k], pz), widest(py[k], -pz); c, s_ = np.sin(an[k]), np.cos(an[k]); rz = front_ if s_ > 0 else back_; R = 1 / ((abs(c) / rx) ** 2.3 + (abs(s_) / rz) ** 2.3) ** (1 / 2.3)
    low = np.clip((J['spine_03'][0][1] + .8 - py[k]) / 2, 0, 1); R = (R if py[k] < J['upperarm_l'][0][1] - .5 else max(rr[k], R * .9)) * (1 + low * (.034 * np.sin(an[k] * 11 + 1.5 * np.sin(py[k])) + .018 * np.sin(an[k] * 23 + py[k]))); hung[i, 0], hung[i, 2] = c * R, s_ * R + cz
worn, rf = garment(robe, hung, (TORSO + UPPER + NECK > .6) & ((arms < .5) | (along < .3)) & (v[:, 1] < J['neck_01'][0][1] + .25) & (v[:, 1] > J['thigh_l'][0][1] - .4) & (THIGH < .5), .20, '6d5f4a', 12)
skirt(robe, v, J, waist + .4, J['foot_l'][0][1] + .3, '6d5f4a', ease=.5, flare=1.4, folds=11, seg=144, rows=60, long=True)
# a dark wrap round the neck and the back of the head: nothing shows between scarf and hood
m_ = lambda p: np.asarray(p) / scale + [0, floor, 0]; seg = 48; a_ = np.linspace(0, 2 * np.pi, seg, endpoint=False); lv = [(1.27, .096, .055, -.022), (1.33, .098, .055, -.022), (1.39, .101, .055, -.022), (1.45, .107, .058, -.026), (1.51, .104, .050, -.034), (1.56, .091, .038, -.045)]
o = np.concatenate([np.c_[np.sin(a_) * rx, np.full(seg, y), zc + np.cos(a_) * rz] for y, rx, rz, zc in lv]); w_ = np.zeros((len(o), len(BONES))); up = np.repeat([0, .3, .8, 1, 1, 1], seg); w_[:, BONES.index('head')] = up; w_[:, BONES.index('neck_01')] = 1 - up; robe.add(m_(o), [q[::-1] for q in rings(len(lv), seg)], rgb('2b251f'), w_, 1)
rp, rn, rc, rw = (np.concatenate(x) for x in (robe.v, robe.n, robe.c, robe.w))

pack = Pack(); pack.meta = dict(tall=TALL, bones=BONES, parents=[RIG[b]['parent'] for b in BONES], joints={b: [metre(a).round(5).tolist(), metre(e).round(5).tolist()] for b, (a, e) in J.items()}, morphs=list(MORPHS), eyes=eye)
for name, q in (('face', face), ('hands', hands)):
    ix, w = four(q['w']); pack.add(name + '.p', metre(q['p'][:, :3]), 'q16'); pack.add(name + '.n', q['n'][0], 'n8'); pack.add(name + '.uv', q['uv'], 'q16'); pack.add(name + '.ix', ix, 'u1'); pack.add(name + '.w', w, 'u1'); pack.add(name + '.f', q['f'], '<u4')
for k, m in enumerate(MORPHS):
    d = (face['p'][:, 3 + k * 3:6 + k * 3] - face['p'][:, :3]) * scale; d[abs(d) < 1e-5] = 0; dn = face['n'][k + 1] - face['n'][0]; dn[np.linalg.norm(d, axis=1) < 1e-5] = 0; print(m, 'moves', round(np.linalg.norm(d, axis=1).max() * 1000, 1), 'mm')
    pack.add('m.' + m, np.round(d * 1e6 / 2), '<i2'); pack.add('mn.' + m, np.clip(dn, -1.99, 1.99) / 2, 'n8')
pack.add('hair.p', np.concatenate(hp), 'q16'); pack.add('hair.d', np.concatenate(hn), 'n8'); pack.add('hair.c', np.concatenate(hcx) * 255, 'u1'); pack.add('hair.f', hfx, '<u4')
ix, w = four(W[keep]); pack.add('body.p', metre(v[keep]), 'q16'); pack.add('body.ix', ix, 'u1'); pack.add('body.w', w, 'u1'); pack.add('body.f', bf, '<u2')
ix, w = four(rw); pack.add('robe.p', metre(rp), 'q16'); pack.add('robe.n', rn, 'n8'); pack.add('robe.c', np.clip(rc, 0, 1) * 255, 'u1'); pack.add('robe.ix', ix, 'u1'); pack.add('robe.w', w, 'u1'); pack.add('robe.f', robe.f, '<u4')
pack.write(f'{OUT}/elder.bin')
