"""Dresses the elder: hood and cape in one piece, a scarf, two wide sleeves.

    node moves.mjs /tmp/moves.json
    blender -b --factory-startup -P cloth.py -- /tmp/moves.json ../elder-cloth.bin

Blender's cloth falls on the body while it does its 126 frames, so every fold
comes from the movement under it. The result is kept as a mean shape and the
few dozen ways it moves.
"""
import bpy, gzip, json, os, struct, sys, tempfile, time
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
MOVES, OUT = sys.argv[sys.argv.index('--') + 1:][:2]
TMP = tempfile.mkdtemp(prefix='elder-cloth-')

raw = gzip.open(f'{HERE}/../elder.bin').read(); n = struct.unpack('<I', raw[:4])[0]; head = json.loads(raw[4:4 + n])
def get(k):
    r = head['at'][k]; a = np.frombuffer(raw, {'u2': '<u2', 'u4': '<u4', 'u1': 'u1', 'i1': 'i1', 'i2': '<i2'}[r['t']], r['n'], 4 + n + r['off'])
    return r['lo'] + a / 65535 * (r['hi'] - r['lo']) if r['q'] == 'q16' else a.astype(float) / 127 if r['q'] == 'n8' else a
mv = json.load(open(MOVES)); BONES, FIRST = mv['bones'], mv['first']
MAT = np.array(mv['frames']).reshape(len(mv['frames']), len(BONES), 4, 4)  # column-major: rows here are columns there
J = {k: np.array(v) for k, v in head['meta']['joints'].items()}
TOTAL = len(MAT)


def carried(v, w):
    """v moved by the bones through every frame: (frames, n, 3)"""
    h = np.c_[v, np.ones(len(v))]; out = np.empty((TOTAL, len(v), 3), np.float32)
    for f in range(TOTAL): out[f] = np.einsum('nb,nbi->ni', w, np.einsum('ni,bij->nbj', h, MAT[f]))[:, :3]
    return out


def mesh(name, v, faces, w=None, moved=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in v], [], [tuple(int(i) for i in q) for q in faces]); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    path = f'{TMP}/{name}.pc2'; mvd = carried(v, w) if moved is None else moved
    with open(path, 'wb') as f: f.write(b'POINTCACHE2\0' + struct.pack('<iiffi', 1, len(v), 1.0, 1.0, TOTAL) + mvd.astype('<f4').tobytes())
    m = ob.modifiers.new('moves', 'MESH_CACHE'); m.cache_format = 'PC2'; m.filepath = path; m.frame_start = 1
    return ob


SOLID = bpy.data.collections.new('solid'); bpy.context.scene.collection.children.link(SOLID)
def collide(ob, thick=.004, friction=12):
    SOLID.objects.link(ob)
    ob.modifiers.new('hit', 'COLLISION'); c = ob.collision; c.thickness_outer = thick; c.thickness_inner = .02; c.cloth_friction = friction; c.damping = .4; c.use_culling = False


def cloth(ob, pins, mass=.25, stiff=18, bend=.6, gap=.004, selfgap=.004, quality=6, shear=6):
    g = ob.vertex_groups.new(name='pin')
    for i, w in enumerate(pins):
        if w > 0: g.add([i], float(w), 'REPLACE')
    m = ob.modifiers.new('cloth', 'CLOTH'); s = m.settings; s.quality = quality; s.mass = mass; s.tension_stiffness = s.compression_stiffness = stiff; s.shear_stiffness = shear; s.bending_stiffness = bend
    s.tension_damping = s.compression_damping = 8; s.shear_damping = 6; s.bending_damping = .8; s.air_damping = 1.2; s.vertex_group_mass = 'pin'; s.pin_stiffness = 1.0
    c = m.collision_settings; c.collision_quality = 2; c.distance_min = gap; c.use_self_collision = True; c.self_distance_min = selfgap; c.self_friction = 6; c.collection = SOLID
    m.point_cache.frame_start = 1; m.point_cache.frame_end = TOTAL + 1


def bone(v, name): w = np.zeros((len(v), len(BONES))); w[:, BONES.index(name)] = 1; return w


def spline(P, t):
    """Catmull-Rom through P (k, ...) at t in 0..1"""
    k = len(P) - 1; x = np.clip(t, 0, 1) * k; i = np.minimum(x.astype(int), k - 1); u = (x - i).reshape(-1, *[1] * (P.ndim - 1)); g = lambda j: P[np.clip(j, 0, k)]
    a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3)


def ring(P, t):
    """the same round a closed loop"""
    k = len(P); x = (t % 1) * k; i = x.astype(int) % k; u = (x - np.floor(x)).reshape(-1, *[1] * (P.ndim - 1)); g = lambda j: P[j % k]
    a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3)


def tube(rows, seg, flip=False):
    q = [[r * seg + i, r * seg + (i + 1) % seg, (r + 1) * seg + (i + 1) % seg, (r + 1) * seg + i] for r in range(rows - 1) for i in range(seg)]
    return [x[::-1] for x in q] if flip else q


scene = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
scene.gravity = (0, -9.81, 0); scene.render.fps = 30; scene.frame_start = 1; scene.frame_end = TOTAL + 1
parts = {}

# --- the body under it ---------------------------------------------------------
bp = get('body.p').reshape(-1, 3); bf = get('body.f').reshape(-1, 4); bw = np.zeros((len(bp), len(BONES)))
ix, ww = get('body.ix').reshape(-1, 4), get('body.w').reshape(-1, 4) / 255
for k in range(4): np.add.at(bw, (np.arange(len(bp)), ix[:, k]), ww[:, k])
fingers = [i for i, b in enumerate(BONES) if b.split('_')[0] in ('thumb', 'index', 'middle', 'ring', 'pinky')]
keep = (bw[:, fingers].sum(1) < .3) & (bp[:, 1] > .3); idx = np.cumsum(keep) - 1; faces = [[idx[i] for i in q] for q in bf if keep[q].all()]
collide(mesh('body', bp[keep], faces, bw[keep]))
rp = get('robe.p').reshape(-1, 3); rw = np.zeros((len(rp), len(BONES))); ix, ww = get('robe.ix').reshape(-1, 4), get('robe.w').reshape(-1, 4) / 255
for k in range(4): np.add.at(rw, (np.arange(len(rp)), ix[:, k]), ww[:, k])
collide(mesh('robe', rp, get('robe.f').reshape(-1, 3), rw), .005)
a = np.linspace(0, 2 * np.pi, 64, endpoint=False); disc = np.array([[np.cos(t) * .95, y, 1.3 + np.sin(t) * .95] for y in (.78, .60) for t in a] + [[0, .78, 1.3]])
w0 = np.zeros((len(disc), len(BONES))); w0[:, BONES.index('Root')] = 1
collide(mesh('table', disc, tube(2, 64) + [[128, (i + 1) % 64, i] for i in range(64)], w0), friction=20)

# --- the scarf: a long loop of linen, gathered round the neck and over the mouth ---
SEG, ROWS = 120, 46
t = np.arange(SEG) / SEG; sv = []
front = lambda th: np.clip(np.cos(th), 0, 1)  # 1 at the front
for r in range(ROWS):
    q = r / (ROWS - 1); th = t * 2 * np.pi; F = (np.cos(th) + 1) / 2; y = (1.402 + .046 * F ** 1.3 + .003 * np.sin(th * 3 + .6) + .002 * np.sin(th * 7)) * (1 - q) + (1.318 - .022 * F) * q
    z0, z1 = -.052, .168 - .02 * q; rx = .082 + .016 * q; zz = (np.sin(r * 1.02) * .010 + .004 * np.sin(r * .47 + th * 3)) * min(1, r / 5)
    cz, rz = (z0 + z1) / 2, (z1 - z0) / 2; rr = 1 + zz / .08
    sv.append(np.stack([np.sin(th) * rx * rr * (1 - .12 * F ** 4), y, cz + np.cos(th) * rz * rr], 1))
sv = np.concatenate(sv); sw = bone(sv, 'head'); rows = np.arange(ROWS).repeat(SEG); th = np.tile(t * 2 * np.pi, ROWS); F = (np.cos(th) + 1) / 2
low = np.clip((rows - 14) / 22, 0, 1)[:, None]; sw = sw * (1 - low) + (bone(sv, 'neck_01') * .5 + bone(sv, 'spine_03') * .5) * low
pin = np.where(rows == 0, .55 + .4 * F, np.where(rows == 1, .4 * F, 0)); pin[(rows == ROWS - 1)] = .25
ob = mesh('scarf', sv, tube(ROWS, SEG), sw); cloth(ob, pin, mass=.12, stiff=12, bend=.9, gap=.003, selfgap=.0035, shear=4); parts['scarf'] = (ob, SEG, ROWS, True)

# --- sleeves ---------------------------------------------------------------------
for s in 'lr':
    S, E, H = (J[f'{b}_{s}'][0] for b in ('upperarm', 'lowerarm', 'hand')); SEG, ROWS = 64, 58; L1, L2 = np.linalg.norm(E - S), np.linalg.norm(H - E); sv, pin, sw = [], [], []
    for r in range(ROWS):
        d = (r / (ROWS - 1)) * (L1 + L2 + .016) - .028; c = S + (E - S) * d / L1 if d < L1 else E + (H - E) * (d - L1) / L2
        ax = (E - S) / L1 * np.clip((L1 + .05 - d) / .1, 0, 1) + (H - E) / L2 * np.clip((d - L1 + .05) / .1, 0, 1); ax /= np.linalg.norm(ax)
        x = np.cross(ax, [0, 0, 1.]); x /= np.linalg.norm(x); y = np.cross(ax, x); q = d / (L1 + L2); rad = .068 - .004 * np.sin(q * 3) + .034 * max(0, q - .55) / .45 + .004 * np.sin(r * .9); rad *= .62 + .38 * min(1, r / 7)  # its top is sewn inside the robe's shoulder
        for t in np.linspace(0, 2 * np.pi, SEG, endpoint=False): sv.append(c + (x * np.cos(t) + y * np.sin(t)) * rad - np.array([0, .012, 0]))
        pin += [1 if r < 5 else .5 if r < 7 else 0] * SEG; k = np.clip((d - L1 + .03) / .06, 0, 1); w = np.zeros(len(BONES)); w[BONES.index('upperarm_' + s)] = 1 - k; w[BONES.index('lowerarm_' + s)] = k; sw += [w] * SEG
    ob = mesh('sleeve_' + s, np.array(sv), tube(ROWS, SEG, s == 'l'), np.array(sw)); cloth(ob, pin, mass=.2, stiff=15, bend=2.5, gap=.003, selfgap=.004); parts['sleeve_' + s] = (ob, SEG, ROWS, True)

# --- let it fall ---------------------------------------------------------------------
got = {}


def fall(names):
    """runs these sheets through every frame, then leaves them behind as solid moving shapes for the next"""
    t0 = time.time(); run = {k: [] for k in names}
    for f in range(1, TOTAL + 1):
        scene.frame_set(f); dg = bpy.context.evaluated_depsgraph_get()
        for k in names:
            e = parts[k][0].evaluated_get(dg); me = e.to_mesh(); a = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', a); e.to_mesh_clear(); run[k].append(a.reshape(-1, 3))
        if f % 10 == 0: print('frame', f + FIRST - 1, round(time.time() - t0), 's', [round(float(np.abs(run[k][-1]).max()), 2) for k in names], flush=True)
    for k in names:
        A = np.stack(run[k]); got[k] = A[-FIRST - 1:]; ob = parts[k][0]; base = np.array([v.co[:] for v in ob.data.vertices]); faces = [list(q.vertices) for q in ob.data.polygons]
        parts[k] = (base, *parts[k][1:]); bpy.data.objects.remove(ob); solid = mesh(k + '-solid', base, faces, moved=A); collide(solid, .003)
    scene.frame_set(1)


fall(['scarf', 'sleeve_l', 'sleeve_r'])

# --- hood and mantle: one sheet from the edge round the face to a hem below the shoulders -------------
NET = {  # places on the sheet, rest pose, metres: from the face outward, for half of it
    0: [(0, 1.604, .146), (0, 1.638, .09), (0, 1.645, 0), (0, 1.575, -.088), (0, 1.46, -.105), (0, 1.37, -.125), (0, 1.28, -.155), (0, 1.19, -.175)],
    45: [(.068, 1.580, .143), (.085, 1.606, .085), (.088, 1.60, 0), (.088, 1.53, -.078), (.092, 1.43, -.09), (.145, 1.37, -.11), (.205, 1.29, -.14), (.255, 1.19, -.155)],
    90: [(.098, 1.492, .128), (.110, 1.498, .08), (.114, 1.475, .035), (.117, 1.43, .01), (.132, 1.395, .0), (.180, 1.378, .0), (.245, 1.335, .005), (.305, 1.255, .02)],
    135: [(.080, 1.392, .155), (.096, 1.380, .145), (.110, 1.368, .135), (.127, 1.355, .128), (.150, 1.335, .125), (.190, 1.30, .14), (.235, 1.235, .16), (.272, 1.15, .175)],
    180: [(0, 1.338, .182), (0, 1.326, .186), (0, 1.312, .190), (0, 1.296, .194), (0, 1.272, .199), (0, 1.23, .208), (0, 1.17, .217), (0, 1.095, .225)],
}
P = np.array([NET[k] for k in (0, 45, 90, 135, 180)] + [[(-x, y, z) for x, y, z in NET[k]] for k in (135, 90, 45)])  # 8 spokes, 8 places
SEG, ROWS = 168, 76; loop = ring(P, np.arange(SEG) / SEG)  # (SEG, 8, 3)
v = spline(loop.transpose(1, 0, 2), np.linspace(0, 1, ROWS) ** .92).reshape(-1, 3)
rows, col = np.arange(ROWS).repeat(SEG), np.tile(np.arange(SEG), ROWS)
hi = np.clip((v[:, 1] - 1.40) / .05, 0, 1)[:, None]; w = bone(v, 'head') * hi + (1 - hi) * (bone(v, 'spine_03') * .8 + bone(v, 'neck_01') * .2)
crown = np.clip((v[:, 1] - 1.50) / .07, 0, 1); edge = np.clip(1 - rows / 5, 0, 1)
pin = np.maximum(.92 * crown, 0); side = (rows == 0) & (v[:, 1] > 1.42); pin = np.where(side, np.maximum(pin, .35), pin)
hold = (rows < 12) & (v[:, 1] < 1.36); pin = np.where(hold, .6, pin)  # sewn to the robe under the scarf
yoke = (abs(v[:, 1] - 1.37) < .02) & (v[:, 2] < .08); pin = np.where(yoke, np.maximum(pin, .45), pin)  # and it sits on the shoulders
ob = mesh('cape', v, tube(ROWS, SEG), w); cloth(ob, pin, mass=.3, stiff=22, bend=4, gap=.004, selfgap=.005, quality=7); parts['cape'] = (ob, SEG, ROWS, True)

fall(['cape'])

if os.environ.get('RAW'): np.savez(os.environ['RAW'], **{k: got[k] for k in got}, **{k + '-base': parts[k][0] for k in parts})


def iron(A, seg, rows, n=5):
    """takes out the buckles one thread wide that a solver leaves, and keeps the folds"""
    G = A.reshape(len(A), rows, seg, 3)
    for k in (.5, -.52) * n:
        up, dn = np.concatenate([G[:, :1], G[:, :-1]], 1), np.concatenate([G[:, 1:], G[:, -1:]], 1); L = (np.roll(G, 1, 2) + np.roll(G, -1, 2)) / 2 - G; L[:, 1:-1] = (L[:, 1:-1] + (up + dn)[:, 1:-1] / 2 - G[:, 1:-1]) / 2; G = G + k * L
    return G.reshape(A.shape)


from pack import Pack  # noqa: E402
pack = Pack(); pack.meta = dict(first=-1, parts={})
for k, (ob, seg, rows, closed) in parts.items():
    A = iron(got[k].astype(np.float64), seg, rows); mean = A.mean(0); D = (A - mean).reshape(len(A), -1); U, Sv, Vt = np.linalg.svd(D, full_matrices=False)
    for m in range(4, len(Sv)):
        err = np.abs(D - (U[:, :m] * Sv[:m]) @ Vt[:m]).max()
        if err < .0006 or m >= 32: break
    base = ob; g = base.reshape(rows, seg, 3)
    # cloth's own measure, for its weave: metres along the sheet both ways
    u = np.concatenate([np.zeros((rows, 1)), np.cumsum(np.linalg.norm(np.diff(np.concatenate([g, g[:, :1]], 1), axis=1), axis=2), 1)], 1).mean(0)[:seg]; vv = np.concatenate([np.zeros((1, seg)), np.cumsum(np.linalg.norm(np.diff(g, axis=0), axis=2), 0)], 0)
    pack.meta['parts'][k] = dict(seg=seg, rows=rows, modes=m, gain=[float(x) for x in Sv[:m]], round=float(u[-1] + u[1]))
    pack.add(k + '.mean', mean, 'q16'); pack.add(k + '.modes', Vt[:m], 'q16'); pack.add(k + '.time', U[:, :m], '<f4'); pack.add(k + '.v', vv, 'q16')
    print(k, len(mean), 'points', m, 'ways of moving, off by', round(err * 1000, 2), 'mm at worst')
pack.write(OUT)
