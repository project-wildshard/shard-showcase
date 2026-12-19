// The eight, in hundreds of metres. Each is made facing +z with its feet at
// y = 0, its shoulders near 24 and its face at 31; index.js sets them on the
// horizon and bends them over the land.
import { Mesher } from '../../core/mesh.js';
import { noise2 } from '../../core/rng.js';

const PI = Math.PI, TAU = PI * 2;
const { sin, cos, abs, hypot, min, max } = Math;
const C = [1, 1, 1], DIM = [0.62, 0.62, 0.62], PALE = [1.7, 1.7, 1.7];
const mix = (a, b, t) => a + (b - a) * t, ease = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** a sheet of points: fn(u, v) -> [x, y, z]; `round` joins u = 1 to u = 0 */
function sheet(m, nu, nv, fn, c = C, { round = true, extra = null } = {}) {
  const id = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i < nu + (round ? 0 : 1); i++) { const u = i / nu, v = j / nv; id.push(m.v(...fn(u, v), typeof c === 'function' ? c(u, v) : c, null, extra ? extra(u, v) : 0)); }
  const w = nu + (round ? 0 : 1);
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = (i + 1) % w; m.quad(id[j * w + i], id[(j + 1) * w + i], id[(j + 1) * w + k], id[j * w + k]); }
}

/** a standing body in heavy cloth or rock: rows of [y, half width, half depth, z] joined smoothly, with folds */
function body(m, rows, { fold = 0.1, folds = 13, rough = 0.12, seed = 1, sides = 150, high = 130, c = C } = {}) {
  const at = (v) => { const y = mix(rows[0][0], rows.at(-1)[0], v); let i = 0; while (i < rows.length - 2 && y > rows[i + 1][0]) i++; const a = rows[i], b = rows[i + 1], t = ease(0, 1, (y - a[0]) / (b[0] - a[0])); return a.map((q, k) => (k ? mix(q, b[k], t) : y)); };
  sheet(m, sides, high, (u, v) => {
    const [y, w, d, z] = at(v), a = u * TAU, low = 1 - v;
    const f = 1 + fold * low ** 0.5 * (abs(sin(a * folds * 0.5 + 2.2 * noise2(y * 0.12 + seed, a) + seed)) - 0.5) * 2 + rough * noise2(cos(a) * 3.1 + seed * 5, y * 0.42 + sin(a) * 2.3) + rough * 0.5 * noise2(cos(a) * 9 + seed, y * 1.5 + sin(a) * 8);
    return [cos(a) * w * f, y, z - sin(a) * d * f];
  }, c);
}

/** an egg with a say in its outline: fn(dir) -> radius factor */
function lump(m, [x, y, z], [rx, ry, rz], fn = () => 1, c = C, n = 72, extra = null) {
  sheet(m, n, n >> 1, (u, v) => { const a = u * TAU, b = (v - 0.5) * PI * 0.998, d = [cos(a) * cos(b), sin(b), -sin(a) * cos(b)], f = fn(d); return [x + d[0] * rx * f, y + d[1] * ry * f, z + d[2] * rz * f]; }, c, { extra });
}
const craggy = (seed, much = 0.14) => (d) => 1 + much * noise2(d[0] * 2.4 + seed, d[1] * 2.4 + d[2] * 1.9) + much * 0.6 * noise2(d[0] * 6 - seed, d[1] * 6 + d[2] * 5);

/** a curve through points [x, y, z, r] cut fine, as a limb */
function limb(m, pts, { steps = 9, sides = 14, c = C, rough = 0.12, seed = 0, extra = null } = {}) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[min(pts.length - 1, i + 2)];
    for (let k = 0; k < steps; k++) { const t = k / steps, t2 = t * t, t3 = t2 * t; out.push(p1.map((_, q) => 0.5 * (2 * p1[q] + (p2[q] - p0[q]) * t + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * t2 + (3 * p1[q] - p0[q] - 3 * p2[q] + p3[q]) * t3))); } }
  out.push(pts.at(-1)); for (const p of out) p[3] = max(0.02, p[3]);
  m.tube(out, sides, c, { rough, seed, extra });
}

/** a spike: a cone from a to b, bent a little through `bow` */
const spike = (m, a, b, r, c = C, bow = [0, 0, 0], sides = 12) => limb(m, [[...a, r], [...a.map((q, i) => mix(q, b[i], 0.5) + bow[i]), r * 0.62], [...b, 0.04]], { sides, steps: 6, rough: 0.06, c });
/** a block with its corners worn round */
const block = (m, at, size, c = C, k = 5) => lump(m, at, size, (d) => 1 / (abs(d[0]) ** k + abs(d[1]) ** k + abs(d[2]) ** k) ** (1 / k), c, 56);
/** a flat plate with some thickness, from its outline in x and y: fins */
const plate = (m, rim, z, thick, c = C) => { const n = rim.length, mid = rim.reduce((q, w) => [q[0] + w[0] / n, q[1] + w[1] / n], [0, 0]); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const p = rim[i], q = rim[(i + 1) % n], t = [[...mid, z + s * thick], [...p, z], [...q, z]]; m.face(s > 0 ? t : [t[0], t[2], t[1]], c); } };

// ---------------------------------------------------------------------------
// The shapes of the eight that the film fights later (blows/). Big forms only:
// each is known by its outline, and nothing is thinner than it must be.
// each returns { eyes: [{ at, w, h, kind, roll }] }: kind 0 a small
// round pupil, 1 a slit, 2 blind light, 3 lamps behind a grille, 4 a crack in rock
const make = {
  // the stag king: one great pair of antlers over a long face, firs on its shoulders
  'pine-hollow'(m, r) {
    body(m, [[0, 10, 7, -1], [12, 9, 6, -1], [19, 9.4, 5.4, -1], [23, 7.6, 4.8, -0.8], [26, 4.2, 3.6, -0.3], [29, 2.9, 2.8, 0.2], [31, 2, 2, 0.4]], { fold: 0.08, folds: 11, seed: 3, rough: 0.12 });
    for (const [x, y, h] of [[-10.4, 18.6, 4.6], [-8, 21.6, 5.4], [-5.6, 23.2, 4.2], [5.4, 23.2, 4.4], [7.8, 21.8, 5.6], [10.3, 18.8, 4.4]]) for (let k = 0; k < 4; k++) { const t = k / 4, w = h * 0.36 * (1 - t * 0.8); m.tube([[x, y + h * (t * 0.9 - 0.05), -0.5, w], [x, y + h * (t * 0.9 + 0.34), -0.5, 0.05]], 10, DIM, { rough: 0.25, seed: r() * 50 }); }
    sheet(m, 70, 60, (u, v) => { const a = u * TAU, y = mix(25.2, 35.4, v), w = y < 28.6 ? mix(1.35, 1.6, ease(25.2, 28.6, y)) : y < 32.4 ? mix(1.6, 3.3, ease(28.6, 32.4, y)) : mix(3.3, 1.9, ease(32.8, 35.6, y)), cap = ease(0, 0.06, v) * ease(1, 0.93, v); return [cos(a) * w * cap, y, 1.4 - sin(a) * w * cap * 0.85 + (32 - y) * 0.3]; });
    for (const s of [-1, 1]) {
      limb(m, [[s * 2.5, 33.2, 1, 0.8], [s * 5, 33, 0.6, 1.15], [s * 7.6, 31.6, 0.2, 0.06]], { sides: 14 }); // ears
      limb(m, [[s * 1.5, 34.6, 0.6, 0.95], [s * 4, 37.4, 0, 0.9], [s * 7.6, 40.4, -0.4, 0.78], [s * 9.2, 44.4, -0.4, 0.6], [s * 8, 48.6, 0, 0.06]], { sides: 16, steps: 10, rough: 0.06, c: PALE });
      spike(m, [s * 2.6, 36, 0.4], [s * 1.5, 41.6, 1], 0.6, PALE, [s * 0.9, 0, 0]); spike(m, [s * 5.6, 38.8, 0], [s * 4.2, 45.4, 0.6], 0.62, PALE, [s * 0.9, 0, 0]); spike(m, [s * 8.4, 42, -0.4], [s * 12, 45.4, 0], 0.58, PALE, [s * 0.9, -0.7, 0]); spike(m, [s * 6.2, 39.2, 0], [s * 11.6, 40.6, 0.4], 0.56, PALE, [s * 0.3, -0.8, 0]);
    }
    for (const s of [-1, 1]) { limb(m, [[s * 0.5, 32.7, 4.1, 0.5], [s * 1.9, 33.5, 4, 0.62], [s * 3.5, 34.4, 2.2, 0.3]], { sides: 12 }); lump(m, [s * 2.1, 30.5, 2.6], [1, 1.5, 1.1], craggy(5 + s, 0.1), C, 30); lump(m, [s * 0.8, 26.2, 4], [0.75, 0.8, 0.8], craggy(8, 0.05), DIM, 24); } // brows, cheekbones, nostrils
    limb(m, [[0, 33.4, 3.7, 0.5], [0, 30, 4.3, 0.6], [0, 27, 4.7, 0.8]], { sides: 12 }); // the bridge of its nose
    return { eyes: [{ at: [1.9, 32.1, 3.6], w: 1.35, h: 0.86, kind: 1, roll: 0.3 }, { at: [-1.9, 32.1, 3.6], w: 1.35, h: 0.86, kind: 1, roll: -0.3 }] };
  },

  // the scrap machine: a heavy head on a piston neck, hung to one side, round pauldrons, and one claw up
  cratefall(m) {
    const B = (x, y, z, a, b, c, col = C, bevel = 0.3) => m.box(x, y, z, a, b, c, col, { bevel, shade: 0.2 });
    block(m, [0, 10, -1.4], [6.4, 8, 5], DIM); block(m, [0, 20.4, -0.6], [7.6, 5, 5]); B(0, 20.4, 4.4, 4.2, 2.6, 0.5, DIM); for (let k = -3; k <= 3; k++) B(k * 1.15, 20.4, 4.9, 0.24, 2.3, 0.3, PALE, 0.1); // chest, with a furnace door
    m.tube([[0, 24, -0.4, 2], [0, 29.4, 0, 1.7]], 20, DIM); for (const s of [-1, 1]) m.tube([[s * 3.6, 24.4, 0.4, 0.55], [s * 2.3, 29, 0.8, 0.5]], 12, PALE); // neck
    for (const s of [-1, 1]) { block(m, [s * 8.8, 23.8, -0.2], [4.2, 3.7, 4.3], C, 2.8); m.tube([[s * 8.8, 23.8, 3.4, 1.7], [s * 8.8, 23.8, 4.7, 1.5]], 20, DIM); }
    m.tube([[10, 22, 0, 2], [12, 14.6, 0.8, 1.8]], 18, DIM); block(m, [13, 14, 1], [2.5, 2.4, 2.5]); m.tube([[13, 13, 1.2, 2.2], [12.6, 5, 3, 2.9]], 20, C); // the arm that hangs
    m.tube([[-9.4, 22, 0.4, 2], [-12, 13, 2, 1.8]], 18, DIM); block(m, [-12.2, 12.6, 2.4], [2.4, 2.4, 2.4]); m.tube([[-12.2, 13.2, 2.8, 1.7], [-11.9, 17.4, 4.4, 2.1], [-11.6, 21.6, 5.8, 2.3], [-11.6, 21.8, 5.8, 1.8], [-11.5, 23, 6.2, 1.8]], 20, C); // the arm that is up
    for (const [a, b, z] of [[-3.8, -3.6, 6.2], [3.4, 3.2, 6.2], [-0.2, -0.3, 8]]) limb(m, [[-11.5 + a * 0.35, 22.8, z, 0.85], [-11.5 + a, 25.4, z + 0.4, 0.8], [-11.5 + a * 1.05, 27.4, z + 0.8, 0.6], [-11.5 + b * 0.45, 29.6, z + 1.6, 0.05]], { sides: 8, steps: 5 }); // its claw
    m.tube([[8.4, 26, -3.4, 0.9], [10.4, 31.6, -4.6, 0.9], [10.5, 31.8, -4.6, 1.25], [10.8, 32.8, -4.8, 1.25]], 16, DIM);
    block(m, [0, 32.6, 0.2], [4.5, 3.4, 3.8], C, 3.6); B(0, 34.5, 2.9, 4.5, 0.62, 1.3, DIM); for (const s of [-1, 1]) { B(s * 2.2, 33.9, 3.9, 2, 0.36, 0.6, C, 0.15); m.tube([[s * 4, 32, 0, 1.5], [s * 5.5, 32, 0, 1.2]], 18, DIM); } // head and brow
    block(m, [0, 28.7, 1.9], [3.9, 1.5, 3.3], C, 4); for (let k = -3; k <= 3; k++) { spike(m, [k * 1, 29.6, 4.6], [k * 1, 31, 4.9], 0.42, PALE, [0, 0, 0], 6); } // jaw
    return { eyes: [{ at: [2.05, 32.5, 3.9], w: 1.6, h: 0.8, kind: 3, roll: 0.2 }, { at: [-2.05, 32.5, 3.9], w: 1.6, h: 0.8, kind: 3, roll: -0.2 }] };
  },

  // the sleeper: a hill of boulders with one eye, and crystal grown out of its back
  'signal-dunes'(m) {
    const rock = (x, y, z, a, b, c, seed, col = C) => lump(m, [x, y, z], [a, b, c], (d) => { const f = 1 / (abs(d[0]) ** 3 + abs(d[1]) ** 3 + abs(d[2]) ** 3) ** (1 / 3); return f * 0.9 * craggy(seed, 0.17)(d); }, col, 80);
    rock(0, 6, -1, 11.6, 8, 7, 1); rock(0.4, 17.4, -0.8, 10.6, 6, 6, 3); rock(-9.4, 22.6, 0, 4.9, 4.8, 4.6, 12); rock(9.8, 21.8, 0, 5.2, 4.4, 4.6, 5); rock(-12, 13, 1.6, 3.4, 4.6, 3.4, 14); rock(12.4, 12.4, 1.6, 3.5, 4.6, 3.4, 17);
    rock(0, 25.6, -0.4, 4.4, 2.6, 3.6, 21, DIM); rock(0, 30.4, 0.8, 5.4, 4.9, 4.2, 7); rock(0, 34, 2, 6, 1.5, 4.2, 8); rock(0, 27.2, 2.4, 4, 1.5, 3, 23); for (const s of [-1, 1]) rock(s * 3.4, 29.6, 2.9, 1.9, 1.5, 1.7, 30 + s); // head, brow, jaw, cheeks
    const shard = (x, y, dx, h, w) => { const n = 6, ring = (t, k) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU + 0.3; return [x + dx * t + cos(a) * w * k, y + h * t, -2.6 + sin(a) * w * k * 0.8]; }), a = ring(0, 1), b = ring(0.72, 0.92), tip = [x + dx, y + h, -2.6]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; m.face([a[j], a[i], b[i], b[j]], PALE); m.face([b[j], b[i], tip], PALE); } };
    shard(-7.4, 23, -1.2, 9, 1.6); shard(-10.4, 21, -2.4, 7.6, 1.3); shard(8, 23, 1.2, 8, 1.4);
    return { eyes: [{ at: [0, 31.3, 4.3], w: 3.9, h: 1.7, kind: 4, roll: 0 }] };
  },

  // the silver serpent: a plated neck out of the cloud, a wedge of a head, and a crown of blades
  brasscap(m) {
    const way = [[15, -14, -3, 4.5], [17.6, -3, -2, 4.4], [13.6, 7, -1.6, 4.2], [4.4, 12.6, -1.4, 3.9], [-2.4, 18.6, -1.2, 3.5], [-3.6, 25.4, -0.8, 2.9], [-0.4, 30.4, -0.4, 2.4]], out = [];
    for (let i = 0; i < way.length - 1; i++) for (let k = 0; k < 12; k++) { const p = [max(0, i - 1), i, i + 1, min(way.length - 1, i + 2)].map((q) => way[q]), t = k / 12; out.push(p[1].map((_, q) => 0.5 * (2 * p[1][q] + (p[2][q] - p[0][q]) * t + (2 * p[0][q] - 5 * p[1][q] + 4 * p[2][q] - p[3][q]) * t * t + (3 * p[1][q] - p[0][q] - 3 * p[2][q] + p[3][q]) * t ** 3))); }
    m.tube(out.flatMap((p, i) => { const n = out[min(i + 1, out.length - 1)], w = [1.14, 1.02, 0.88][i % 3]; return [[p[0], p[1], p[2], p[3] * w], [mix(p[0], n[0], 0.9), mix(p[1], n[1], 0.9), mix(p[2], n[2], 0.9), p[3] * (w - 0.08)]]; }), 26, C);
    for (let i = 0; i < 7; i++) { const a = PI * (0.07 + i / 6 * 0.86), l = i % 2 ? 6.6 : 9.2; spike(m, [cos(a) * 2, 31.6 + sin(a) * 1.8, -0.8], [cos(a) * l, 31.8 + sin(a) * l, -1.6], 1.15, PALE, [0, 0, 0], 6); }
    sheet(m, 60, 50, (u, v) => { const a = u * TAU, y = mix(26, 34.6, v), w = y < 31.6 ? mix(1.1, 3.9, ease(25.4, 31.6, y)) : mix(3.9, 1.6, ease(31.6, 35, y)), cap = ease(0, 0.06, v) * ease(1, 0.92, v); return [cos(a) * w * cap, y, 1.2 - sin(a) * w * cap * 0.7 + (32 - y) * 0.42]; });
    for (const s of [-1, 1]) { spike(m, [s * 1, 27.2, 4.2], [s * 1.2, 22.8, 4.4], 0.55, PALE, [s * 0.3, 0, 0.4]); limb(m, [[s * 0.5, 32, 3.9, 0.5], [s * 2.2, 33, 3.2, 0.7], [s * 4.4, 34.2, 1.4, 0.2]], { sides: 10 }); lump(m, [s * 2.8, 29.8, 2.2], [1.1, 1.2, 1.4], craggy(3, 0.08), C, 30); }
    limb(m, [[-3.1, 28.4, 1.6, 0.5], [-2, 25.4, 3.8, 0.7], [0, 24.4, 5, 0.8], [2, 25.4, 3.8, 0.7], [3.1, 28.4, 1.6, 0.5]], { sides: 12 }); for (let k = -3; k <= 3; k++) { spike(m, [k * 0.6, 27.2, 4.7 - abs(k) * 0.35], [k * 0.62, 25.9, 4.9 - abs(k) * 0.35], 0.26, PALE, [0, 0, 0], 5); } // an open jaw
    return { eyes: [{ at: [2, 31.4, 3.3], w: 1.5, h: 0.9, kind: 1, roll: 0.4 }, { at: [-2, 31.4, 3.3], w: 1.5, h: 0.9, kind: 1, roll: -0.4 }] };
  },

  // the dragon: its length goes over the whole sky behind the others, and its head comes down out of it
  'sky-reach'(m) {
    const way = [[-76, -6, -16, 3.6], [-64, 15, -15, 4.2], [-45, 31, -13, 4.5], [-22, 39.6, -11, 4.4], [0, 42.4, -9.5, 4.1], [17.4, 39.8, -7.6, 3.9], [22.4, 32, -6, 3.7], [14.6, 26.4, -4.4, 3.5], [5.6, 28, -2.8, 3.2], [0, 31.4, -1.2, 2.9]];
    limb(m, way, { sides: 30, steps: 22, rough: 0.04 });
    for (let i = 1; i < way.length - 2; i++) for (let k = 0; k < 4; k++) { const t = k / 4, a = way[i], b = way[i + 1], p = a.map((q, e) => mix(q, b[e], t)), d = [b[0] - a[0], b[1] - a[1]], l = hypot(...d), n = [-d[1] / l, d[0] / l]; spike(m, [p[0] + n[0] * p[3] * 0.8, p[1] + n[1] * p[3] * 0.8, p[2]], [p[0] + n[0] * (p[3] + 3) - d[0] / l * 2.4, p[1] + n[1] * (p[3] + 3) - d[1] / l * 2.4, p[2]], 1.2, DIM, [0, 0, 0], 8); }
    sheet(m, 76, 64, (u, v) => { const a = u * TAU, y = mix(24.4, 35.6, v), w = y < 27 ? mix(1.9, 2.3, ease(24.4, 26, y)) : y < 32 ? mix(2, 4, ease(27.4, 32, y)) : mix(4, 2, ease(32.4, 35.8, y)), cap = ease(0, 0.08, v) * ease(1, 0.93, v); return [cos(a) * w * cap, y, 1.4 - sin(a) * w * cap * 0.8 + (32 - y) * 0.4]; });
    for (const s of [-1, 1]) {
      limb(m, [[s * 1.9, 34.2, 0.8, 1], [s * 4, 37.6, 0, 0.9], [s * 7.4, 39.6, -0.6, 0.62], [s * 11, 39.4, -0.8, 0.05]], { sides: 14, rough: 0.05, c: PALE }); // horns
      limb(m, [[s * 1.7, 26, 4.2, 0.5], [s * 5, 24.4, 4, 0.46], [s * 7.2, 25.2, 3.4, 0.34], [s * 9.4, 26.8, 3, 0.26], [s * 9.8, 29.4, 3, 0.04]], { sides: 10, rough: 0.02, c: PALE }); // whiskers
      for (const [y, x, l] of [[33, 3.4, 4.4], [31, 3.6, 5], [28.8, 2.9, 4.4]]) spike(m, [s * x, y, 0], [s * (x + l), y - 1.4, -1], 1.25, DIM, [0, 0.5, 0]); // mane
      spike(m, [s * 1.2, 25.2, 4], [s * 1.5, 23, 3.8], 0.42, PALE);
      limb(m, [[s * 0.6, 32.3, 4.3, 0.55], [s * 2.5, 33.5, 3.9, 0.75], [s * 4.6, 35.2, 1.8, 0.2]], { sides: 12 }); lump(m, [s * 2.8, 29.8, 2.4], [1.2, 1.5, 1.3], craggy(6, 0.06), C, 30); lump(m, [s * 1.15, 26, 4.8], [0.85, 0.75, 0.9], craggy(9, 0.05), C, 24);
    }
    limb(m, [[0, 33.6, 3.6, 0.5], [0, 30, 4.4, 0.6], [0, 26.8, 5, 0.6]], { sides: 12 });
    return { eyes: [{ at: [2.2, 31.8, 3.2], w: 1.55, h: 1.05, kind: 1, roll: 0.36 }, { at: [-2.2, 31.8, 3.2], w: 1.55, h: 1.05, kind: 1, roll: -0.36 }] };
  },

  // the great fish: it has come up out of the cloud on its tail, its mouth open toward the others
  driftwood(m) {
    const O = { sides: 40, steps: 14, rough: 0.05, seed: 5 };
    limb(m, [[10, -6, -1.6, 4.4], [12, 6, -1.4, 5.6], [10.4, 16, -1, 6.6], [6, 24, -0.4, 6.6], [1.4, 30.4, 0, 5.4], [-3.6, 34.4, 0.4, 3.5], [-8.4, 35.6, 0.6, 1.5], [-9.8, 35.2, 0.6, 0.3]], O); // back, brow, upper jaw
    limb(m, [[6, 20, 0, 5], [1.6, 23.4, 0.4, 3.6], [-3, 24.4, 0.6, 2.3], [-8, 26.2, 0.6, 1.3], [-9.6, 27.4, 0.6, 0.25]], O); // lower jaw
    for (let i = 0; i < 6; i++) { const t = i / 5; spike(m, [mix(-8.8, -1.8, t), mix(34.4, 30.4, t), 1], [mix(-8.9, -2.4, t), mix(31.8, 28, t), 1.2], 0.55, PALE); if (i < 5) spike(m, [mix(-8.8, -2.4, t), mix(27, 26.2, t), 1], [mix(-8.6, -2.6, t), mix(29.2, 28.2, t), 1.2], 0.5, PALE); }
    plate(m, [[2.6, 34], [7, 37.4], [12.4, 40.4], [12, 37.2], [16, 37], [14.8, 33.4], [18, 31.6], [16, 28.4], [18, 25], [15.4, 22], [10, 26]], -0.4, 0.5); // the fin down its back
    plate(m, [[4.4, 17.6], [0.4, 14.6], [-4, 9.6], [-1.4, 10], [0.4, 7.4], [2.6, 8.6], [5, 6.6], [7.6, 12]], 5.4, 0.5); // one at its side
    limb(m, [[-3.4, 33.2, 3.6, 0.3], [-0.8, 33.6, 4.6, 0.8], [2.6, 33, 4.8, 0.8], [4.8, 31, 5, 0.2]], { sides: 12 }); for (let k = 0; k < 3; k++) limb(m, [[5.6 + k * 1.7, 28.6 - k * 1.2, 5.6, 0.12], [4.4 + k * 1.7, 25 - k * 1.2, 6.5, 0.5], [5 + k * 1.7, 21.4 - k * 1.2, 5.6, 0.12]], { sides: 10 });
    return { eyes: [{ at: [0.5, 31.7, 5], w: 2.3, h: 1.5, kind: 1, roll: 0.36 }, { at: [5, 30.4, 5.6], w: 0.6, h: 0.4, kind: 2, roll: 0.5 }, { at: [6, 32.4, 4.4], w: 0.5, h: 0.34, kind: 2, roll: 0.5 }] };
  },

  // the khan: horse and rider from the side, a domed helm with a spire and a plume
  nalati(m) {
    body(m, [[0, 10, 6, -1], [8, 8, 5, -1], [14, 5.6, 4.4, -1], [20, 5.2, 4, -0.8], [24.6, 5.8, 3.4, -0.6], [26.6, 3, 2.6, -0.2], [28, 1.8, 2, 0]], { fold: 0.1, folds: 9, seed: 31, rough: 0.06 });
    const H = { sides: 30, steps: 12, rough: 0.04 };
    limb(m, [[-1, 2, 0.6, 5.6], [-3.6, 10, 1, 4.8], [-5, 18, 1.2, 3.7], [-6, 25, 1.2, 2.7], [-8, 30.6, 1.2, 2.1]], H); // the horse's neck
    limb(m, [[-7.2, 32.2, 1.2, 1.8], [-9.8, 31.6, 1.3, 2.4], [-12.4, 28.6, 1.4, 1.75], [-15, 25, 1.5, 1.35], [-16.6, 22.8, 1.5, 1.45], [-17, 21.8, 1.5, 0.9]], H); // its head
    for (const [x, z] of [[-9.4, 0.4], [-7.4, 1.9]]) spike(m, [x, 33.2, z], [x + 0.3, 37.8, z], 0.95);
    lump(m, [-8.8, 29, 2.2], [1.9, 2.3, 1.6], craggy(4, 0.05), C, 36); spike(m, [-8.6, 34, 1.8], [-12.2, 30.6, 2.8], 0.8, DIM, [-0.6, 0.6, 0]); lump(m, [-16.2, 23.4, 2.8], [0.5, 0.6, 0.4], () => 1, DIM, 20); for (let k = 0; k < 8; k++) spike(m, [-7.2 + k * 0.55, 33.6 - k * 2, 0.6], [-4.4 + k * 0.6, 31.6 - k * 2.2, 0.4], 1, DIM, [-0.5, 0.5, 0]); // jaw, forelock, nostril, mane
    limb(m, [[-7, 34.2, 0.8, 0.7], [-5, 32, 0.8, 1.1], [-3.6, 27, 0.6, 1.3], [-2, 20, 0.4, 1.7], [0, 13, 0.2, 2]], { sides: 16, rough: 0.22, c: DIM }); // mane
    lump(m, [1, 30.6, 0.6], [2.7, 3.2, 2.7], craggy(3, 0.05)); spike(m, [1, 28.4, 2], [0.8, 23.6, 2.4], 1.5, DIM); // face, beard
    lump(m, [1, 33.3, 0.3], [3.2, 0.9, 3], craggy(9, 0.1), DIM); m.tube([[1, 33.4, 0.2, 2.9], [1, 35, 0.1, 2.9], [1, 36.6, 0, 2.3], [1, 37.6, 0, 1.1], [1, 38.8, 0, 0.55], [1, 41, 0, 0.1]], 30, C); // fur, and a domed helm with a spire
    limb(m, [[1.4, 38, -0.8, 0.5], [3.6, 37.8, -1.4, 0.95], [5.6, 35, -1.8, 0.95], [6.6, 30.6, -2, 0.06]], { sides: 12, rough: 0.1 }); // its plume
    for (const s of [-1, 1]) { limb(m, [[1 + s * 1.6, 25.4, -0.4, 2], [1 + s * 5, 24, -0.6, 2.5], [1 + s * 6.8, 19.6, -0.4, 2.1], [1 + s * 6, 13, 0, 2]], H); spike(m, [1 + s * 2.4, 32.6, 0], [1 + s * 3.8, 27.4, 0.2], 1.2, DIM); } // shoulders, and flaps at the neck
    for (const s of [-1, 1]) { limb(m, [[1 + s * 0.3, 31.4, 3.2, 0.35], [1 + s * 1.4, 32, 3, 0.45], [1 + s * 2.6, 32.4, 1.8, 0.2]], { sides: 10 }); lump(m, [1 + s * 1.7, 29.7, 2.2], [0.8, 0.6, 0.8], craggy(5, 0.05), C, 24); spike(m, [1 + s * 0.3, 28.9, 3.2], [1 + s * 3, 26.6, 2.6], 0.42, DIM, [0, 0.5, 0.2]); } spike(m, [1, 31, 3.2], [1, 29.2, 4], 0.5); // brows, cheeks, moustache, nose
    return { eyes: [{ at: [2.3, 30.8, 3], w: 1.15, h: 0.62, kind: 2, roll: 0.3 }, { at: [-0.3, 30.8, 3], w: 1.15, h: 0.62, kind: 2, roll: -0.3 }, { at: [-10.4, 31.6, 3.4], w: 1, h: 0.62, kind: 2, roll: 0.75 }] };
  },

  // the witch: a hunched shawl, a brim like a roof, and a tall hat that has given way
  mossgate(m) {
    body(m, [[0, 13, 8, -1], [10, 11.4, 7, -1], [18, 9.6, 6, -1], [23, 7.4, 5, -0.6], [26.4, 4.6, 4, 0], [29, 3.4, 3.4, 0.4]], { fold: 0.14, folds: 13, seed: 41, rough: 0.08 });
    lump(m, [0, 30.4, 0.8], [3.7, 3.7, 3.5], craggy(44, 0.05)); spike(m, [0, 29.8, 4], [0.4, 26.6, 6.2], 0.85, C, [0, 0.3, 0.8]); // face and nose
    for (const s of [-1, 1]) for (const [x, l] of [[3.2, 8.6], [4.2, 6.6]]) spike(m, [s * x * 0.9, 31.6, 1], [s * (x + 1.4), 31.6 - l, 1.6], 1.15, DIM, [s * 0.9, 0, 0]); // hair
    const brim = (a, v) => { const R = mix(3.2, 9, v); return [cos(a) * R, 34 - 1.5 * v * v + 0.7 * sin(a * 2 + 0.6) * v * v + 1.1 * max(0, -sin(a)) * v, 0.4 - sin(a) * R * 0.8]; };
    sheet(m, 110, 10, (u, v) => brim(u * TAU, v), C); sheet(m, 110, 10, (u, v) => { const p = brim(u * TAU, 1 - v); p[1] -= 0.5; return p; }, DIM);
    limb(m, [[0, 32.6, 0.2, 5], [0.2, 36, 0, 3.9], [0.4, 39.6, 0, 2.8], [2.2, 43, 0.2, 1.9], [5.6, 44.4, 0.5, 1.25], [8.4, 42.4, 0.8, 0.7], [9.2, 40, 1, 0.12]], { sides: 34, steps: 10, rough: 0.08, seed: 4 });
    m.tube([[0, 33.2, 0.2, 5.1], [0.1, 34.8, 0.1, 4.7]], 40, PALE);
    for (const s of [-1, 1]) { limb(m, [[s * 0.4, 31.2, 4.1, 0.45], [s * 1.8, 32, 3.7, 0.6], [s * 3.2, 32.4, 2.2, 0.2]], { sides: 12 }); lump(m, [s * 2, 29, 3.1], [1.15, 0.85, 1], craggy(7, 0.06), C, 28); } lump(m, [0, 26.8, 2.8], [1.4, 1.2, 1.5], craggy(6, 0.08), C, 28); // brows, cheekbones, chin
    return { eyes: [{ at: [1.75, 30.6, 3.95], w: 1.45, h: 0.95, kind: 0, roll: 0.24 }, { at: [-1.75, 30.6, 3.95], w: 1.45, h: 0.95, kind: 0, roll: -0.24 }] };
  },
};

/** { mesh: Mesher, eyes } for a zone; r is a seeded random */
export function figure(zone, r) { const m = new Mesher(), { eyes, fires = [] } = make[zone](m, r); return { mesh: m, eyes, fires }; }
