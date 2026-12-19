// The eight, in hundreds of metres. Each is made facing +z with its feet at
// y = 0, its shoulders near 24 and its face at 31; index.js sets them on the
// horizon and bends them over the land. `extra` on a point is light in it.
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

/** arm and hand: shoulder, elbow, wrist, the way the fingers go, size */
function arm(m, a, b, w, dir, s = 1, { r = 1.5, seed = 0, fingers = 5, long = 1, c = C } = {}) {
  limb(m, [[...a, r * 1.25 * s], [mix(a[0], b[0], 0.55), mix(a[1], b[1], 0.55), mix(a[2], b[2], 0.55), r * 1.05 * s], [...b, r * 0.8 * s], [mix(b[0], w[0], 0.5), mix(b[1], w[1], 0.5), mix(b[2], w[2], 0.5), r * 0.75 * s], [...w, r * 0.5 * s]], { seed, sides: 20, rough: 0.22, c });
  const L = hypot(...dir), d = dir.map((q) => q / L), side = [-d[1], d[0], 0], n = hypot(...side) || 1;
  lump(m, [w[0] + d[0] * 0.9 * s, w[1] + d[1] * 0.9 * s, w[2] + d[2] * 0.9 * s], [1.15 * s, 1.15 * s, 0.65 * s], craggy(seed + 4), c, 30);
  for (let k = 0; k < fingers; k++) { const t = (k / (fingers - 1) - 0.5) * 2, sx = side.map((q) => q / n * t), l = (2.9 - 0.9 * t * t) * s * long, p = (q, out, dz) => [w[0] + d[0] * (1.3 * s + q) + sx[0] * out, w[1] + d[1] * (1.3 * s + q) + sx[1] * out, w[2] + d[2] * (1.3 * s + q) + dz];
    limb(m, [[...p(0, 0.9 * s, 0), 0.36 * s], [...p(l * 0.45, 1.5 * s, 0.5 * s), 0.33 * s], [...p(l * 0.8, 1.7 * s, 0.35 * s), 0.25 * s], [...p(l, 1.65 * s, -0.1 * s), 0.1 * s]], { sides: 9, steps: 5, seed: seed + k, c }); }
}

/** latticework between two points: a crane's mast or jib */
function lattice(m, a, b, w, c = C, bays = 8, taper = 1) {
  const d = b.map((q, i) => q - a[i]), L = hypot(...d), u = d.map((q) => q / L), s = abs(u[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0];
  let x = [u[1] * s[2] - u[2] * s[1], u[2] * s[0] - u[0] * s[2], u[0] * s[1] - u[1] * s[0]]; const n = hypot(...x); x = x.map((q) => q / n); const y = [u[1] * x[2] - u[2] * x[1], u[2] * x[0] - u[0] * x[2], u[0] * x[1] - u[1] * x[0]];
  const at = (t, i, j) => { const k = w * mix(1, taper, t) / 2; return a.map((q, e) => q + d[e] * t + x[e] * i * k + y[e] * j * k); }, T = w * 0.13;
  for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.beam(at(0, i, j), at(1, i, j), T, T, c, { bevel: 0.01 });
  for (let k = 0; k < bays; k++) { const t0 = k / bays, t1 = (k + 1) / bays, f = k % 2 ? 1 : -1; for (const [p, q] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) { const [g, h] = f > 0 ? [p, q] : [q, p]; m.beam(at(t0, ...g), at(t1, ...h), T * 0.7, T * 0.7, c, { bevel: 0.01 }); } }
}
/** a ring in the plane facing us, from angle a to b, with a flat band */
function arc(m, [x, y, z], R, a, b, wide, deep, c = C, extra = 0, tilt = 0) {
  const n = max(6, Math.ceil(abs(b - a) * R * 1.2)); for (let i = 0; i < n; i++) { const p = mix(a, b, i / n), q = mix(a, b, (i + 1) / n), P = (g) => [x + cos(g) * R, y + sin(g) * R, z + sin(g) * tilt]; m.beam(P(p), P(q + 0.004), deep, wide, c, { bevel: 0.02, extra }); }
}

// ---------------------------------------------------------------------------
// each returns { eyes: [{ at, w, h, kind, roll }] }: kind 0 round, 1 slit, 2 a bar, 3 a square; fires: [x, y, z, half width, height]
const make = {
  // antlers past counting on a long wooden face, and a wood growing out of its shoulders
  'pine-hollow'(m, r) {
    body(m, [[0, 8, 6, -1], [12, 7.4, 5.4, -1], [20, 8.6, 5, -1], [23.5, 9.2, 4.6, -1], [26, 5, 3.6, -0.5], [28.5, 2.6, 2.4, 0.4], [30, 1.6, 1.6, 0.6]], { fold: 0.12, folds: 17, seed: 3, rough: 0.16 });
    const fir = (x, y, z, h, lean) => { const n = 7; for (let k = 0; k < n; k++) { const t = k / n, w = h * 0.3 * (1 - t) * (1 + 0.2 * r()); m.tube([[x + lean * t * h, y + h * (t * 0.9 - 0.05), z, w], [x + lean * (t + 0.22) * h, y + h * (t * 0.9 + 0.24), z, 0.03]], 9, DIM, { rough: 0.5, seed: r() * 50 }); } };
    for (let i = 0; i < 46; i++) { const s = r.sign(), t = r(), x = s * mix(2.6, 10.2, t), y = 26.6 - t * t * 6.5 - (t > 0.8 ? 2 * r() : 0), h = r.range(1.6, 4.6) * (1 - 0.25 * t); fir(x, y - 0.8, r.range(-2.5, 2), h, s * 0.12 * t); }
    // moss and roots for a beard
    for (let i = 0; i < 26; i++) { const x = r.range(-1.6, 1.6), l = r.range(2, 6.2) * (1 - abs(x) * 0.25); limb(m, [[x, 28.2, 2.4, 0.22], [x * 1.3, 28.2 - l * 0.5, 3.1 + r() * 0.5, 0.18], [x * 1.5 + r.range(-0.5, 0.5), 28.2 - l, 2.6, 0.03]], { sides: 6, steps: 4, c: DIM }); }
    // the face: brow, cheeks, and a long muzzle of split wood
    sheet(m, 70, 60, (u, v) => { const a = u * TAU, y = mix(26.2, 34.6, v), w = y < 29 ? mix(0.95, 1.5, ease(26.2, 29, y)) : y < 32 ? mix(1.5, 3.1, ease(29, 32, y)) : mix(3.1, 1.5, ease(32.6, 34.8, y)), g = 1 + 0.1 * noise2(a * 5, y * 0.25) + 0.07 * noise2(a * 13, y * 0.5), cap = ease(0, 0.05, v) * ease(1, 0.93, v); return [cos(a) * w * g * cap, y, 1.2 - sin(a) * w * g * cap * 0.85 + (32 - y) * 0.28]; });
    for (const s of [-1, 1]) { limb(m, [[s * 2.6, 33.1, 1.8, 0.75], [s * 5.2, 32.6, 1.2, 0.8], [s * 7, 31.4, 0.6, 0.05]], { sides: 12 }); limb(m, [[s * 0.2, 32.6, 4.1, 0.5], [s * 1.9, 33.5, 3.6, 0.55], [s * 3.3, 34, 2.2, 0.2]], { sides: 10, rough: 0.3 }); } // ears and brows
    const tine = (p, d, l, w, deep, side) => { // a branch that forks outward and up
      const bend = [d[0] + side * 0.12, d[1] + 0.34, d[2]], n = hypot(...bend), e = bend.map((q) => q / n), mid = p.map((q, i) => q + d[i] * l * 0.5), end = mid.map((q, i) => q + e[i] * l * 0.5);
      limb(m, [[...p, w], [...mid, w * 0.8], [...end, deep ? w * 0.58 : 0.03]], { sides: deep > 1 ? 14 : 8, steps: 5, rough: 0.2, seed: r() * 99, c: PALE, extra: deep ? null : (t) => t * t * 0.35 });
      if (!deep) return; const k = deep > 2 ? 3 : 2;
      for (let i = 0; i < k; i++) { const a = (i / (k - 1) - 0.5) * 1.5 + r.range(-0.2, 0.2), q = [e[0] * cos(a) - e[1] * sin(a), e[0] * sin(a) + e[1] * cos(a), e[2] + r.range(-0.25, 0.25)]; tine(end, q, l * r.range(0.62, 0.86), w * 0.55, deep - 1, side); }
      const a = -side * r.range(0.7, 1.2), q = [d[0] * cos(a) - d[1] * sin(a), d[0] * sin(a) + d[1] * cos(a), 0.2]; tine(mid, q, l * 0.5, w * 0.42, 0, side);
    };
    tine([1.6, 34, 0.8], [0.72, 0.68, -0.1], 5.4, 0.62, 3, 1); tine([-1.6, 34, 0.8], [-0.85, 0.5, -0.1], 5.8, 0.66, 3, -1);
    tine([0.5, 34.4, 0.6], [0.16, 0.98, 0], 4.2, 0.4, 2, 1); tine([-2.6, 32.4, 1], [-0.95, 0.1, 0.1], 4.4, 0.36, 2, -1); // the ones that should not be there
    arm(m, [9, 22.5, 0], [14.5, 16, 3], [12, 22, 6.4], [-0.2, 1, 0.1], 1.05, { r: 0.95, seed: 8, long: 1.75 });
    return { eyes: [{ at: [1.72, 32.1, 3.55], w: 1.05, h: 0.62, kind: 1, roll: 0.34 }, { at: [-1.72, 32.1, 3.55], w: 1.05, h: 0.62, kind: 1, roll: -0.34 }] };
  },

  // a man of stacked crates with too many arms, all of them cranes
  cratefall(m, r) {
    for (let i = 0; i < 210; i++) { const t = r(), y = t * 24, w = mix(6.2, 9, ease(6, 22, y)), x = r.range(-w, w), s = r.range(1.1, 2.7); m.tilt([0, 0, 0], () => m.box(x, y, r.range(-3.5, 2.6) * (1 - 0.3 * abs(x) / w), s, s * r.range(0.5, 1), s * r.range(0.8, 1.2), r() < 0.3 ? DIM : C, { bevel: 0.12, shade: 0.2 })); }
    for (const s of [-1, 1]) { m.tilt([0, 0, s * -0.07], () => { m.box(s * 9, 23.6, 0, 4.3, 2.6, 3.8, C, { bevel: 0.25 }); for (let k = -4; k <= 4; k++) m.box(s * 9 + k * 0.92, 23.6, 3.9, 0.14, 2.4, 0.16, DIM); }); m.box(s * 10.4, 26.9, -0.4, 2.4, 1.1, 2.4, DIM, { bevel: 0.15 }); m.box(s * 8, 27.1, 0.6, 1.2, 1.4, 1.2, C, { bevel: 0.12 }); }
    m.box(0, 26, 0, 3, 2, 2.6, DIM, { bevel: 0.2 });
    // head: one container, split, its halves out of true; a heavy visor and a jaw
    m.tilt([0, 0, 0.05], () => { m.box(1.95 - 1.5, 32.4, 0.4, 2.2, 3.3, 3, C, { bevel: 0.22 }); }); m.box(-2.4 + 0.0, 32, 0.3, 1.85, 3.2, 2.9, C, { bevel: 0.22 }); m.box(2.9, 31.7, 0.2, 1.5, 2.6, 2.6, C, { bevel: 0.22 });
    m.box(0.2, 34.2, 2.9, 4.5, 0.75, 0.9, DIM, { bevel: 0.14 }); m.box(0.3, 28.7, 2.1, 3.2, 1.35, 1.9, C, { bevel: 0.2 }); for (let k = -3; k <= 3; k++) m.box(0.3 + k * 0.85, 29.2, 4.1, 0.16, 0.7, 0.14, DIM);
    for (const s of [-1, 1]) m.box(s * 4.6, 31.5, 0.2, 0.7, 1.5, 1.5, DIM, { bevel: 0.15 });
    // the crown: tower cranes, one of them snapped
    const crane = (x, z, h, jib, dir, broken) => { const y0 = 35, top = [x + dir * 0.25, y0 + h, z]; lattice(m, [x, y0 - 0.6, z], top, 0.72, C, Math.round(h * 1.3)); if (broken) { lattice(m, top, [top[0] + dir * 2, top[1] - 2.2, z + 0.4], 0.6, C, 4, 0.4); return; }
      const t = [top[0], top[1] + 1.5, z], e = [top[0] + dir * jib, top[1] + 0.5, z], k = [top[0] - dir * jib * 0.38, top[1] + 0.1, z]; lattice(m, top, e, 0.55, C, Math.round(jib * 1.4), 0.5); lattice(m, top, k, 0.55, C, 4); m.beam(top, t, 0.3, 0.3, C); m.beam(t, e, 0.1, 0.1, C); m.beam(t, k, 0.1, 0.1, C); m.box(k[0], k[1] - 0.5, z, 0.6, 0.65, 0.5, C);
      const hx = top[0] + dir * jib * 0.8, l = 1.2 + h * 0.28; m.beam([hx, top[1] + 0.3, z], [hx, top[1] - l, z], 0.09, 0.09, C); m.box(hx, top[1] - l - 0.45, z, 0.55, 0.45, 0.5, C, { bevel: 0.05 }); m.box(top[0], top[1] + 1.7, z, 0.1, 0.1, 0.1, C, { extra: 0.9 }); };
    crane(-3.4, 0, 4.4, 5.6, -1); crane(-1.1, -0.8, 7.6, 5, -1); crane(1.5, 0.2, 5.8, 6.4, 1); crane(3.6, -0.4, 3.2, 4.6, 1, true); crane(3.9, 0.8, 2.4, 5, 1);
    // arms: booms, jointed, ending in hooks and claws, two a side and one from the back
    const boom = (a, b, c, hook) => { m.box(...a, 1.3, 1.3, 1.3, DIM, { bevel: 0.2 }); lattice(m, a, b, 1.5, C, 7); m.box(...b, 1, 1, 1, DIM, { bevel: 0.2 }); lattice(m, b, c, 1.15, C, 7, 0.6); m.box(...c, 0.6, 0.6, 0.6, C); if (hook) { const y = c[1] - hook; m.beam(c, [c[0], y, c[2]], 0.14, 0.14, C); m.box(c[0], y - 1.2, c[2], 1.5, 1.1, 1.2, C, { bevel: 0.1 }); } else for (const s of [-1, 0, 1]) limb(m, [[c[0] + s * 0.4, c[1], c[2], 0.28], [c[0] + s * 1.5, c[1] - 1.1, c[2] + 0.4, 0.26], [c[0] + s * 0.9, c[1] - 2.6, c[2] + 0.5, 0.05]], { sides: 6, steps: 4 }); };
    boom([12.5, 23, 0], [17.4, 30, 1], [13.6, 37, 4], 4.2); boom([-12, 22, 0], [-14.8, 15.5, 2], [-11.6, 22.5, 6]); boom([-10.4, 24, -2], [-13.6, 27, 0], [-9.6, 18.5, 5]); boom([11.5, 19, 1], [17, 14.5, 3], [13.5, 21.5, 7]);
    for (let i = 0; i < 12; i++) m.box(r.range(-8, 8), r.range(14, 24), 4.2, 0.12, 0.07, 0.2, C, { extra: 0.6 });
    return { eyes: [{ at: [1.9, 32.1, 3.75], w: 1.4, h: 0.82, kind: 3, roll: 0.16 }, { at: [-1.95, 31.6, 3.75], w: 1.25, h: 0.78, kind: 3, roll: -0.16 }] };
  },

  // stones balanced on stones, not touching, with the signal fire on top: one eye
  'signal-dunes'(m, r) {
    const rock = (x, y, z, a, b, c, seed, col = C) => lump(m, [x, y, z], [a, b, c], (d) => { const f = 1 / (abs(d[0]) ** 3.2 + abs(d[1]) ** 3.2 + abs(d[2]) ** 3.2) ** (1 / 3.2); return f * 0.88 * craggy(seed, 0.13)(d) * (1 + 0.012 * sin(d[1] * 11 + 3 * noise2(d[0] * 2, seed))); }, col, 80);
    rock(0.5, 2.4, -1, 8.6, 4, 7, 1); rock(-0.9, 10.2, -1, 6.6, 3, 6, 2); rock(0.9, 16.2, -0.6, 7.6, 2.5, 5.6, 3); rock(-0.2, 22.9, -0.2, 9.2, 3.3, 5, 5); // body
    m.stone(0.3, 27.1, 0.4, 3, 0.7, 2.6, C, { seed: 6, detail: 3, sharp: 0.7 }); rock(0, 31, 0.6, 4.7, 2.9, 3.6, 7); m.stone(-0.5, 34.8, 0.4, 6.8, 1, 4.8, C, { seed: 8, detail: 3, sharp: 0.7 }); m.stone(0.4, 36.5, 0, 3.8, 0.75, 3.2, C, { seed: 9, detail: 3, sharp: 0.7 }); // neck, face, brow, cap
    for (const s of [-1, 1]) { rock(s * 11.8, 21.4, 0.5, 2, 2.5, 2, 11 + s); rock(s * 13, 15.8, 2, 1.8, 2.4, 1.8, 14 + s); rock(s * 12, 10.6, 4.4, 2.1, 1.9, 1.8, 17 + s); for (let k = 0; k < 4; k++) rock(s * (10.2 + k * 1.15), 7.2 - 0.5 * abs(k - 1.5), 5.4, 0.46, 1.1, 0.5, 20 + k * 3 + s); }
    // the fire: a bowl, and tongues of flame
    m.tube([[0.4, 37.1, 0, 1.2], [0.4, 38, 0, 2.3], [0.4, 38.15, 0, 2]], 22, DIM);
    // what its halo was: slabs, in a broken round, tumbling
    for (let i = 0; i < 46; i++) { const a = i / 46 * TAU + r.range(-0.05, 0.05); if (a > 4 && a < 5.5) continue; const R = 10.6 + r.range(-0.8, 0.9) + (i % 7 === 0 ? 1.6 : 0), s = r.range(0.35, 1.05); m.stone(cos(a) * R, 33 + sin(a) * R * 0.92, -2.5 + r.range(-1, 1), s * 1.2, s * 0.8, s, C, { seed: i * 2.1, detail: 2, sharp: 1.1 }); }
    return { eyes: [{ at: [0, 31, 4.15], w: 2, h: 1.25, kind: 0, roll: 0 }], fires: [[0.4, 37.4, 0.5, 1.7, 5.4]] };
  },

  // the brim of a hat as wide as a town, cracked, and a railway that goes nowhere round it
  brasscap(m, r) {
    body(m, [[0, 10.5, 7.5, -1], [10, 8, 6, -1], [18, 8.4, 5, -1], [23.4, 10.6, 4.4, -0.6], [25.6, 6.4, 3.8, -0.4], [27, 3.2, 2.8, 0]], { fold: 0.16, folds: 11, seed: 7 });
    for (const s of [-1, 1]) sheet(m, 2, 24, (u, v) => [s * (mix(1.2, 7.2, v ** 0.8) + (u - 0.5) * 0.3), mix(18.5, 30, v) + sin(v * 5) * 0.2, mix(4.6, 0.6, v) + (u - 0.5) * 0.4], DIM, { round: true }); // collar
    for (const s of [-1, 1]) m.face(s > 0 ? [[1, 17, 5], [5.4, 21.5, 4.2], [7.6, 29.4, 0.8], [2.6, 25.4, 3]] : [[-2.6, 25.4, 3], [-7.6, 29.4, 0.8], [-5.4, 21.5, 4.2], [-1, 17, 5]], C);
    lump(m, [0, 30.4, 0.4], [3.1, 4.2, 2.9], craggy(3, 0.1), DIM);
    sheet(m, 44, 12, (u, v) => { const a = u * PI; return [cos(a) * mix(3.5, 1.1, v ** 2), mix(30.2, 25.4, v) + 0.25 * sin(u * 25), 0.6 + sin(a) * mix(3.4, 3, v) + 0.12 * sin(u * 40 + v * 4)]; }, C, { round: false }); // a cloth over the mouth
    // hat: brim, dented crown like a mesa, a piece gone out of it
    const edge = (a) => 1 + 0.035 * noise2(cos(a) * 3, sin(a) * 3) - 0.34 * Math.exp(-(((a - 5.35 + TAU) % TAU) ** 2) / 0.012);
    for (const [dy, c] of [[0, C], [-0.35, DIM]]) sheet(m, 170, 14, (u, v) => { const a = u * TAU, R = mix(2.6, 11.6, v) * (v > 0.5 ? mix(1, edge(a), (v - 0.5) * 2) : 1), x = cos(a) * R, z = -sin(a) * R * 0.66; return [x, 33.6 + dy + 0.035 * max(0, abs(x) - 3) ** 2 * (0.8 + 0.2 * sin(a)) + 0.36 * z, z + 0.4]; }, c);
    sheet(m, 90, 34, (u, v) => { const a = u * TAU, y = mix(33, 40.6, v), w = mix(4.3, 3.1, v) * (1 + 0.05 * noise2(cos(a) * 4, v * 7)) * (v > 0.93 ? mix(1, 0, (v - 0.93) / 0.07) : 1) * (1 + 0.03 * sin(v * 40)), x = cos(a) * w; return [x, y - 1.5 * ease(0.55, 1, v) * Math.exp(-x * x * 0.8) + 0.3 * noise2(x, a), 0.3 - sin(a) * w * 0.8]; }, C);
    m.tube([[0, 33.7, 0.3, 4.45], [0, 34.7, 0.3, 4.3]], 40, PALE);
    // the line: out of the coat, round the head, over the top, and off into nothing
    const way = (t) => { const a = -2.5 + t * 7.6, R = 12.8 + 1.7 * sin(t * 9) + t * 2.4; return [cos(a) * R, 31 + sin(a) * R * 0.62 + t * 4.5, -3.4 + 5.6 * sin(a * 0.5 + 0.4)]; }, n = 190;
    for (let i = 0; i < n; i++) { const p = way(i / n), q = way((i + 1.06) / n), d = hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / d, ny = (q[0] - p[0]) / d; for (const s of [-0.48, 0.48]) m.beam([p[0] + nx * s, p[1] + ny * s, p[2]], [q[0] + nx * s, q[1] + ny * s, q[2]], 0.17, 0.2, C); if (i % 2 === 0) m.beam([p[0] - nx * 0.8, p[1] - ny * 0.8, p[2]], [p[0] + nx * 0.8, p[1] + ny * 0.8, p[2]], 0.2, 0.16, DIM); if (i % 9 === 4) lattice(m, p, [p[0] * 0.8, p[1] - 4 - 2 * r(), p[2] - 1], 0.6, DIM, 5, 0.6); }
    for (let k = 0; k < 9; k++) { const p = way(0.6 + k * 0.0165), q = way(0.6 + (k + 0.86) * 0.0165); m.beam(p, q, 1.15, 1.3, k ? C : DIM, { bevel: 0.12 }); if (k < 8) m.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, p[2] + 0.7, 0.16, 0.12, 0.06, C, { extra: 0.6 }); }
    arm(m, [-10, 22.4, 0], [-15.4, 17, 2.4], [-13, 24, 6], [0.5, 1, 0.2], 1.1, { r: 1.25, seed: 5 });
    return { eyes: [{ at: [1.45, 31.5, 3.3], w: 1.15, h: 0.46, kind: 1, roll: -0.24 }, { at: [-1.45, 31.5, 3.3], w: 1.15, h: 0.46, kind: 1, roll: 0.24 }] };
  },

  // six wings, a mask with a beak, and a brass ring that has come apart
  'sky-reach'(m, r) {
    body(m, [[2, 2.2, 2, -1], [10, 3.2, 2.6, -1], [18, 4.8, 3, -1], [23.5, 6.4, 3.2, -0.6], [26, 3.4, 2.4, 0], [28.4, 1.5, 1.6, 0.2]], { fold: 0.16, folds: 15, seed: 11 });
    const wing = (s, root, lift, span, n, seed, fan) => { // a bent arm of feathers; the longest fan out past the wrist
      const at = (t) => [root[0] + s * span * (0.95 * t - 0.2 * t * t), root[1] + span * (lift * t + 0.3 * sin(t * PI * 0.8)), root[2] - 1.6 * sin(t * 2.2)];
      limb(m, [0, 0.25, 0.5, 0.75, 1].map((t) => [...at(t), 0.8 * (1 - t * 0.75)]), { sides: 12, seed });
      for (const [row, len, w, back] of [[0, 0.56, 0.5, 0], [1, 0.27, 0.55, 0.35]]) for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, p = at(t), a = mix(-1.8, fan, t ** 1.7) + r.range(-0.04, 0.04), gone = row === 0 && r() < 0.08, l = span * len * (0.5 + 0.85 * t) * (gone ? 0.4 : 1) * r.range(0.93, 1.05), dx = s * cos(a), dy = sin(a), nx = -dy, ny = dx;
        sheet(m, 4, 12, (u, v) => { const q = w * (1 - v ** 4) * (0.55 + 0.45 * ease(0, 0.3, v)) * (u - 0.5) * 2 * (0.6 + 0.5 * t), sag = -0.1 * v * v * l; return [p[0] + dx * l * v + nx * (q + sag * s * 0.6), p[1] + dy * l * v + ny * (q + sag * s * 0.6), p[2] + back + 0.14 * (i % 2) - abs(u - 0.5) * 0.4]; }, row === 1 ? DIM : C, { round: false }); } };
    for (const s of [-1, 1]) { wing(s, [s * 3, 25, -1.6], 0.5, 17, 24, 2, 1.15); wing(s, [s * 4.4, 22.4, -1], 0.02, 19, 26, 3, 0.45); wing(s, [s * 3.4, 18, -0.4], -0.55, 14, 19, 4, -0.5); }
    sheet(m, 70, 54, (u, v) => { const a = u * TAU, y = mix(26.8, 35.4, v), w = 2.7 * Math.sqrt(max(0, 1 - ((y - 31.8) / (y < 31.8 ? 5.2 : 3.7)) ** 2)), f = -sin(a); return [cos(a) * w, y, 0.6 + f * w * 0.9 + (f > 0 ? 1.7 * Math.exp(-((cos(a) * 2.6) ** 2) - ((y - 29.6) / 1.6) ** 2) : 0)]; }); // a smooth mask
    sheet(m, 26, 22, (u, v) => { const a = PI * (0.5 + (u - 0.5) * 0.34), l = mix(3.1, 8.6 - 9 * (u - 0.5) ** 2 - (0.9 * abs(sin(u * PI * 5))), v); return [cos(a) * l, 32 + sin(a) * l, 1.2 - v * 1.4 + 0.2 * sin(u * 31)]; }, PALE, { round: false }); // a fan of a crest
    for (const s of [-1, 1]) { m.tube([[s * 0.35, 33.5, 3.1, 0.3], [s * 1.9, 33.9, 2.7, 0.42], [s * 3.6, 35.6, 1, 0.34], [s * 5.4, 38.4, -0.6, 0.04]], 10, PALE); }
    const cut = [[0.25, 1.5], [1.75, 2.5], [2.8, 4.05], [4.35, 5.3], [5.5, 6.2]]; cut.forEach(([a, b], k) => { const x = k % 2 ? 0.8 : -0.4, y = 32.2 + (k === 1 ? 1.5 : k === 3 ? -1.2 : 0.2); arc(m, [x, y, -2.4], 7.6, a, b, 0.85, 0.5, PALE); arc(m, [x, y, -2.7], 8.7, a + 0.06, b - 0.1, 0.22, 0.3, PALE, 0.35); for (let i = 0; i < (b - a) * 5.5; i++) { const q = a + 0.1 + i / 5.5; m.tilt([0, 0, 0], () => m.beam([x + cos(q) * 8, y + sin(q) * 8, -2.4], [x + cos(q) * 9.7, y + sin(q) * 9.7, -2.4], 0.34, 0.3, PALE)); } });
    return { eyes: [{ at: [1.36, 31.9, 2.95], w: 1.25, h: 0.85, kind: 0, roll: -0.34 }, { at: [-1.36, 31.9, 2.95], w: 1.25, h: 0.85, kind: 0, roll: 0.34 }] };
  },

  // a shell for a skull, arms for a beard, and more eyes than it needs
  driftwood(m, r) {
    body(m, [[0, 11, 8, -1], [12, 9.4, 6.6, -1], [20, 10.4, 5.4, -1], [24, 10, 4.6, -0.8], [27, 5.6, 4, 0], [29, 3, 3, 0.4]], { fold: 0.08, folds: 9, seed: 21, rough: 0.2 });
    for (let i = 0; i < 80; i++) { const s = r.sign(), t = r(); m.tube([[s * mix(3, 11, t), 25.6 - t * 4, r.range(-2, 3), r.range(0.4, 0.9)], [s * mix(3.2, 11.6, t), 26.6 - t * 3.6 + r(), r.range(-2, 3), 0.25]], 8, DIM, { rough: 0.3, seed: i }); } // barnacles
    lump(m, [0, 31, 0.4], [4.2, 3.7, 3.5], (d) => 1 + 0.08 * noise2(d[0] * 3, d[1] * 3) - 0.12 * max(0, -d[1]));
    // the shell: a coil that grows out from its eye, ribbed, over the brow and off to one side
    const coil = []; for (let i = 0; i <= 170; i++) { const t = i / 170, a = -0.5 + t * 15.2, g = Math.exp(0.158 * (a - 14.7)), R = 5.6 * g; coil.push([1.4 + cos(a) * R, 37.6 + sin(a) * R, -0.4 + (1 - g) * 2.7, 2.75 * g * (1 + 0.06 * sin(a * 11))]); } m.tube(coil, 26, PALE, { rough: 0.05 });
    for (let k = 0; k < 7; k++) { const a = -0.7 - k * 0.0 + (k - 3) * 0.36 + PI / 2 + 0.35, g = 8.2; m.tube([[1.4 + cos(a) * 7.2, 37.6 + sin(a) * 7.2, -0.5, 0.65], [1.4 + cos(a) * (g + 2.6), 37.6 + sin(a) * (g + 2.6), -0.7, 0.05]], 9, PALE); } // spines
    const coral = (p, a, l, w, deep) => { const q = [p[0] + cos(a) * l, p[1] + sin(a) * l, p[2] + r.range(-0.3, 0.3)]; limb(m, [[...p, w], [(p[0] + q[0]) / 2 + r.range(-0.15, 0.15), (p[1] + q[1]) / 2, p[2], w * 0.9], [...q, w * 0.72]], { sides: 8, steps: 4, c: C }); if (deep) for (const s of [-1, 1]) coral(q, a + s * r.range(0.28, 0.6), l * 0.76, w * 0.72, deep - 1); };
    coral([-3.2, 32.8, 0], 2.35, 3, 0.5, 4); coral([-8.6, 24.6, -1], 2, 2.6, 0.5, 4); coral([8.8, 24.6, -1], 1.1, 2.8, 0.5, 4); coral([4.4, 31.6, -0.4], 0.35, 2.2, 0.4, 3);
    for (let i = 0; i < 17; i++) { const t = (i / 16 - 0.5) * 2, l = r.range(5, 11) * (1 - 0.3 * abs(t)), k = r.range(-2, 2), x = t * 3.3; limb(m, [[x, 29.3 + 0.5 * abs(t), 2.8 - abs(t) * 1.2, 0.72], [x * 1.4 + k * 0.3, 29.2 - l * 0.35, 4.2, 0.62], [x * 1.9 + k, 29.2 - l * 0.72, 4.6, 0.42], [x * 2 + k * 2, 29.2 - l, 5, 0.26], [x * 2 + k * 2.6 + 0.7, 29.2 - l + 1.1, 5.5, 0.04]], { sides: 11, steps: 7, seed: i }); }
    for (const s of [-1, 1]) for (const [dy, l, up] of [[0, 1, 1], [-4.5, 0.85, -0.3]]) limb(m, [[s * 9, 23 + dy, 0, 1.7], [s * 13.5, 20 + dy, 2, 1.35], [s * 17 * l, 23.5 + dy * 0.8 + up * 2, 3.6, 1], [s * 15.6 * l, 28.4 + dy + up * 1.5, 5, 0.66], [s * 12.4 * l, 28 + dy + up * 1.5, 6, 0.36], [s * 12.6 * l, 25.8 + dy + up * 1.5, 6.4, 0.05]], { sides: 16, steps: 12, seed: 3 + dy });
    return { eyes: [{ at: [1.75, 31.4, 3.75], w: 1.2, h: 0.92, kind: 2, roll: 0.15 }, { at: [-1.75, 31.4, 3.75], w: 1.2, h: 0.92, kind: 2, roll: -0.15 }, { at: [3.35, 32.6, 2.75], w: 0.58, h: 0.46, kind: 2, roll: 0.5 }, { at: [-3.3, 32.7, 2.75], w: 0.58, h: 0.46, kind: 2, roll: -0.5 }, { at: [-2.95, 29.9, 2.95], w: 0.46, h: 0.38, kind: 2, roll: -0.1 }] };
  },

  // mountains for shoulders, and three horses' heads on one neck, the outer two straining away
  nalati(m, r) {
    body(m, [[0, 13, 8, -1], [10, 10.6, 6.5, -1], [19, 10.4, 5.4, -1], [23, 9, 4.6, -1], [25.5, 4.6, 3.6, -0.4], [28, 2.9, 3, 0]], { fold: 0.1, folds: 9, seed: 31, rough: 0.24 });
    const peak = (x, y, z, h, w, seed) => sheet(m, 46, 24, (u, v) => { const a = u * TAU, R = w * (1 - v) * (1 + 0.34 * noise2(cos(a) * 2 + seed, sin(a) * 2) + 0.2 * noise2(cos(a) * 5 + seed, v * 6 + sin(a) * 5)); return [x + cos(a) * R + 0.2 * h * 0.2 * noise2(v * 3, seed), y + h * v, z - sin(a) * R * 0.8]; }, (u, v) => (v > 0.62 + 0.14 * noise2(u * 23, seed) ? [3.6, 3.7, 3.9] : C));
    for (const [x, y, h, w] of [[8.2, 20.4, 10.8, 4.6], [12, 17.5, 8.4, 4], [5.2, 22.6, 5.8, 2.8], [14.8, 14.5, 6, 3.2], [-7.8, 20.4, 9.4, 4.4], [-11.6, 17.6, 10.8, 4.2], [-14.9, 14.5, 6.6, 3.2], [-4.9, 22.8, 5, 2.6]]) peak(x, y, -1.6, h, w, x);
    const horse = (turnY, at, s, tilt) => { // long face, ears, and a mane that blows
      const cy = cos(turnY), sy = sin(turnY), P = (x, y, z) => { const c = cos(tilt), q = sin(tilt), X = x * cy + z * sy, Z = -x * sy + z * cy; return [at[0] + s * (X * c - y * q), at[1] + s * (X * q + y * c), at[2] + s * Z]; };
      sheet(m, 64, 64, (u, v) => { const a = u * TAU, y = mix(-5.2, 3.9, v), w = y < -3.4 ? mix(1.15, 1.35, ease(-5.2, -4, y)) : y < 1 ? mix(1.25, 2.35, ease(-3.2, 0.8, y)) : mix(2.35, 1.1, ease(1.6, 4, y)), f = -sin(a), cap = ease(-0.02, 0.06, v) * ease(1.02, 0.92, v); return P(cos(a) * w * cap * (1 + 0.05 * noise2(y, a)), y, (f * w * 1.05 + 0.5 * max(0, f) * Math.exp(-((cos(a) * 3) ** 2))) * cap + 1.5 - y * 0.42); });
      for (const e of [-1, 1]) { const b = P(e * 1.2, 3.3, 0.2), t = P(e * 1.95, 6.5, 0.2), g = P(e * 1.75, 4.6, 0.7); m.tube([[...b, 0.6 * s], [...g, 0.72 * s], [...t, 0.04]], 12, C); const n0 = P(e * 0.62, -4.5, 4.5); m.stone(...n0, 0.3 * s, 0.4 * s, 0.2 * s, DIM, { detail: 2 }); }
      for (let i = 0; i < 46; i++) { const t = r(), e = r.sign(), b = P(e * r.range(0.2, 1.6), mix(4.2, -1, t), -1.4), l = r.range(3.5, 9) * s, wx = 0.85 * (at[0] ? Math.sign(at[0]) : e) , j = r.range(-0.6, 1.1); limb(m, [[...b, 0.42 * s], [b[0] + wx * l * 0.35, b[1] + l * (0.3 + 0.2 * j), b[2] - 0.8, 0.4 * s], [b[0] + wx * l * 0.75, b[1] + l * 0.42 * j, b[2] - 1.2, 0.26 * s], [b[0] + wx * l, b[1] + l * (0.4 * j - 0.16), b[2] - 1.5, 0.03]], { sides: 7, steps: 5, seed: i, c: DIM }); }
    };
    for (const s of [-1, 1]) limb(m, [[s * 1.6, 25, -0.6, 2], [s * 4.6, 28.4, -1, 1.8], [s * 7.2, 31.6, -1, 1.5]], { sides: 18 });
    horse(0, [0, 31.4, 0], 1.08, 0); horse(0.95, [8.2, 33.2, -0.6], 0.72, -0.42); horse(-0.95, [-8.2, 33.2, -0.6], 0.72, 0.42);
    // standards of the steppe: poles, hoops and tails of hair
    for (const [x, h, l] of [[-3.1, 43, -0.1], [3.4, 44.5, 0.1], [-13.4, 36, -0.22], [13.2, 37.5, 0.2]]) { const top = [x + l * 12, h, -3]; m.beam([x, 22, -3], top, 0.28, 0.28, C); arc(m, [top[0], h - 0.9, -3], 1, 0, TAU, 0.2, 0.2, C); m.tube([[top[0], h, -3, 0.3], [top[0], h + 1.9, -3, 0.03]], 8, C); for (let k = 0; k < 9; k++) { const j = r.range(-0.4, 0.4); limb(m, [[top[0], h - 2, -3, 0.24], [top[0] + 1.3 + j, h - 3.1 + j, -3, 0.24], [top[0] + 3 + j, h - 3.8 + j * 2, -3, 0.03]], { sides: 6, steps: 4, c: DIM }); } }
    return { eyes: [{ at: [1.72, 32.4, 2.7], w: 0.98, h: 0.7, kind: 2, roll: 0.4 }, { at: [-1.72, 32.4, 2.7], w: 0.98, h: 0.7, kind: 2, roll: -0.4 }, { at: [8.3, 34.2, 1.4], w: 0.72, h: 0.5, kind: 2, roll: -0.2 }, { at: [-8.3, 34.2, 1.4], w: 0.72, h: 0.5, kind: 2, roll: 0.2 }] };
  },

  // a hill in a crooked hat, its head hung over too far, a lamp burning at the tip
  mossgate(m, r) {
    lump(m, [0, 12, -1], [12.4, 15.2, 8], craggy(41, 0.08)); lump(m, [7.8, 21, -0.5], [4.6, 4, 4], craggy(42, 0.1)); lump(m, [-7.8, 20.6, -0.5], [4.8, 4.2, 4], craggy(43, 0.1));
    for (let i = 0; i < 40; i++) { const s = r.sign(), t = r(), x = s * mix(4.4, 12, t), y = 26 - t * t * 8, q = r.range(0.6, 1.5); m.tube([[x, y - 1, r.range(-1.5, 2), 0.18], [x, y + q, 0, 0.16]], 6, DIM); lump(m, [x, y + q * 1.5, r.range(-1.5, 2)], [q, q * 0.86, q], craggy(i, 0.2), C, 18); } // round trees
    // the head is made upright; index.js hangs it by `roll`
    lump(m, [0, 30.6, 0.6], [4.5, 3.9, 3.7], craggy(44, 0.06)); lump(m, [0, 29.7, 4.1], [0.85, 1, 0.9], craggy(45, 0.1), C, 30);
    for (const s of [-1, 1]) m.tube([[s * 3.6, 30.6, 0.2, 0.9], [s * 5.6, 31.6, -0.2, 1.1], [s * 7, 32.9, -0.4, 0.08]], 12, C); // ears
    for (let i = 0; i < 40; i++) { const t = r.range(-1, 1), l = r.range(3, 7.5) * (1 - 0.45 * abs(t)); limb(m, [[t * 3.4, 28.6 + 0.9 * t * t, 3 - abs(t) * 1.6, 0.4], [t * 3.8, 28.4 - l * 0.5, 4.1 - abs(t), 0.42], [t * 2.6 + r.range(-0.7, 0.7), 28.4 - l, 3.8, 0.04]], { sides: 7, steps: 4, c: PALE }); } // beard
    sheet(m, 110, 8, (u, v) => { const a = u * TAU, R = mix(3.6, 7.1, v), w = 0.5 * sin(a * 3 + 1) * v * v; return [cos(a) * R, 33.6 - 1.15 * v * v + w - 0.25 * max(0, -sin(a)) * v, 0.4 - sin(a) * R * 0.86]; }, C); sheet(m, 110, 8, (u, v) => { const a = u * TAU, R = mix(3.6, 7.1, 1 - v), w = 0.5 * sin(a * 3 + 1) * (1 - v) ** 2; return [cos(a) * R, 33.3 - 1.15 * (1 - v) ** 2 + w - 0.25 * max(0, -sin(a)) * (1 - v), 0.4 - sin(a) * R * 0.86]; }, DIM);
    const hat = [[0, 33, 0.2, 4.5], [0.1, 35.4, 0, 3.5], [-0.5, 38, 0, 2.7], [-2.3, 40.4, 0.2, 1.95], [-5, 41.6, 0.5, 1.3], [-7.4, 40.6, 0.8, 0.8], [-8.3, 38.9, 1, 0.35]]; limb(m, hat, { sides: 34, steps: 10, rough: 0.16, seed: 4 });
    m.tube([[0, 33.7, 0.2, 4.7], [0.05, 34.6, 0.15, 4.35]], 40, PALE);
    const lamp = (x, y, z, s) => { m.beam([x, y + 2.6 * s, z], [x, y + 1.3 * s, z], 0.14 * s, 0.14 * s, DIM); m.tube([[x, y + 1.5 * s, z, 0.2 * s], [x, y + 0.95 * s, z, 1.05 * s], [x, y + 0.8 * s, z, 1.05 * s]], 8, DIM); m.tube([[x, y - 1.15 * s, z, 0.95 * s], [x, y - 0.9 * s, z, 0.95 * s]], 8, DIM); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; m.beam([x + cos(a) * 0.86 * s, y - 1 * s, z + sin(a) * 0.86 * s], [x + cos(a) * 0.86 * s, y + 0.9 * s, z + sin(a) * 0.86 * s], 0.12 * s, 0.12 * s, DIM); } };
    lamp(-8.4, 35.9, 1.1, 1.15);
    const crook = m; crook.userStaff = true; limb(m, [[12.6, 4, 3, 0.5], [13.2, 20, 3, 0.48], [13, 33, 3, 0.45], [14, 37.4, 3, 0.42], [16.8, 38.4, 3, 0.36], [18.4, 35.8, 3, 0.3], [17.2, 34.4, 3, 0.12]], { sides: 10, seed: 8 }); lamp(18.2, 31.6, 3, 1.35);
    arm(m, [10.4, 21, 1], [14.8, 15, 3], [13.4, 22.4, 4.4], [-0.1, 1, 0], 0.95, { r: 1.2, seed: 6 });
    return { eyes: [{ at: [1.75, 31, 3.95], w: 1.25, h: 1.12, kind: 0, roll: 0 }, { at: [-1.8, 31.2, 3.95], w: 0.86, h: 0.78, kind: 0, roll: 0 }], fires: [[-8.4, 34.7, 1.3, 1, 2.4], [18.2, 30.1, 3.2, 1.2, 3]] };
  },
};

/** { mesh: Mesher, eyes } for a zone; r is a seeded random */
export function figure(zone, r) { const m = new Mesher(), { eyes, fires = [] } = make[zone](m, r); return { mesh: m, eyes, fires }; }
