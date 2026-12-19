// What the crowd wears on top: hats, hoods, capes, packs, scarves and a staff,
// and other ways to wear one's hair. Made in the body's rest pose, from the
// same cloth as its clothes; aux.y says how far a point swings behind a runner.
import * as THREE from 'three';
import { V } from './figure.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** a head by its eyes: where its middle is, and how big it is beside a grown one's */
const skull = (info) => { const { l, r } = info.eyes, k = (l.at[0] - r.at[0]) / 0.06; return { k, eye: l.at[1], c: V(0, l.at[1] + 0.032 * k, l.at[2] - 0.088 * k) }; };

/** sheets of points: each row and column is a place, with its mark, swing and distance to the hem */
class Sheet {
  constructor(heart) { this.heart = heart; this.p = []; this.x = []; this.f = []; }
  grid(nu, nv, at) {
    const o = this.p.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const { p, mark = 0.5, swing = 0, hem = 1 } = at(i / nu, j / nv); this.p.push(...p); this.x.push(mark, swing, Math.hypot(p[0] - this.heart[0], p[1] - this.heart[1], p[2] - this.heart[2]) / 1.6, clamp(hem / 0.25)); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = o + j * (nu + 1) + i, b = a + nu + 1; this.f.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  /** rings round an upright line: [radius, height, mark] */
  lathe(c, rows, n = 28, tip = 0) { this.grid(n, rows.length - 1, (u, v) => { const [r, y, mark] = rows[Math.round(v * (rows.length - 1))], a = u * 6.2832, z = Math.cos(a) * r; return { p: [c.x + Math.sin(a) * r, c.y + y * Math.cos(tip) + z * Math.sin(tip), c.z + z * Math.cos(tip) - y * Math.sin(tip)], mark }; }); }
  tube(pts, r, n = 8, o = {}) { const P = pts.map((q) => V(...q)); this.grid(n, P.length - 1, (u, v) => { const i = Math.round(v * (P.length - 1)), t = P[Math.min(i + 1, P.length - 1)].clone().sub(P[Math.max(i - 1, 0)]).normalize(), s = t.clone().cross(Math.abs(t.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0)).normalize(), b = t.clone().cross(s), a = u * 6.2832, R = r * (i === 0 || i === P.length - 1 ? 0.5 : 1); return { p: P[i].clone().addScaledVector(s, Math.cos(a) * R).addScaledVector(b, Math.sin(a) * R).toArray(), ...o }; }); }
  geometry(bone) {
    const n = this.p.length / 3, g = new THREE.BufferGeometry(), ix = new Uint8Array(n * 4), w = new Float32Array(n * 4); for (let i = 0; i < n; i++) { ix[i * 4] = bone; w[i * 4] = 1; }
    const A = (a, k) => new THREE.BufferAttribute(new Float32Array(a), k); g.setAttribute('position', A(this.p, 3)); g.setAttribute('lane', A(this.p, 3)); g.setAttribute('aux', A(this.x, 4)); g.setAttribute('skinIndex', new THREE.BufferAttribute(ix, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4)); g.setIndex(this.f); g.computeVertexNormals(); return g;
  }
}

const GEAR = {
  hat: ['head', (m, { info }) => { const { c, k } = skull(info), y = 0.034 * k; m.lathe(c, [[0.215, y - 0.014, 0.8], [0.19, y - 0.004, 0.5], [0.15, y + 0.004, 0.45], [0.108, y + 0.01, 0.1], [0.106, y + 0.034, 0.1], [0.104, y + 0.036, 0.55], [0.095, y + 0.10, 0.55], [0.075, y + 0.125, 0.7], [0.03, y + 0.118, 0.5], [0, y + 0.115, 0.5]].map(([r, h, q]) => [r * k, h, q]), 32, -0.12); }],
  cone: ['head', (m, { info }) => { const { c, k } = skull(info), y = 0.02 * k; m.lathe(c, [[0.25, y - 0.01, 0.85], [0.24, y, 0.3], [0.18, y + 0.052, 0.55], [0.12, y + 0.104, 0.4], [0.06, y + 0.155, 0.6], [0, y + 0.195, 0.6]].map(([r, h, q]) => [r * k, h, q]), 32, -0.1); }],
  cap: ['head', (m, { info }) => { const { c, k } = skull(info), y = 0.030 * k; // a tall soft point, bent over at its end, on a wide brim
    m.lathe(c, [[0.185, y - 0.020, 0.85], [0.165, y - 0.004, 0.4], [0.120, y + 0.008, 0.2], [0.112, y + 0.030, 0.75], [0.098, y + 0.085, 0.5], [0.074, y + 0.145, 0.55], [0.050, y + 0.20, 0.5], [0.030, y + 0.245, 0.55]].map(([r, h, q]) => [r * k, h * (h > 0.05 ? k : 1), q]), 30, -0.16);
    m.tube([[0, 0.235, -0.045], [0, 0.275, -0.066], [0, 0.295, -0.105], [0, 0.285, -0.145], [0, 0.26, -0.165]].map(([x, h, z]) => [c.x + x, c.y + (h + 0.03) * k, c.z + z * k]), 0.028 * k, 10, { mark: 0.6 });
  }],
  rifle: ['hand_r', (m, { J, k }) => { // carried at the trail: the hand round it where it balances, the barrel ahead
    const h = J('hand_r'), i = J('index_01_r'), p = J('pinky_01_r'), up = i.clone().sub(p).normalize(), n = i.clone().sub(h).cross(p.clone().sub(h)).normalize(), c = J('middle_01_r').clone().addScaledVector(n, 0.030 * k), d = i.clone().sub(h).normalize(), at = (y, b = 0) => c.clone().addScaledVector(up, y * k).addScaledVector(d, b * k).toArray();
    m.tube([at(-0.06), at(0.1), at(0.4), at(0.74), at(0.76)], 0.011 * k, 8, { mark: 0.9 }); m.tube([at(-0.20, 0.004), at(-0.1, 0.006), at(0.12, 0.012), at(0.34, 0.012), at(0.36, 0.012)], 0.021 * k, 9, { mark: 0.35 }); m.tube([at(-0.16, 0.006), at(-0.24, 0.022), at(-0.36, 0.040), at(-0.50, 0.052), at(-0.51, 0.052)], 0.034 * k, 10, { mark: 0.5 });
  }],
  hood: ['head', (m, { info }) => {
    const { c, k } = skull(info); m.grid(26, 14, (u, v) => { // open at the face, drawn to a soft point behind
      const open = 0.62 - 0.12 * v, a = open + u * (6.2832 - 2 * open), up = Math.cos(v * 2.05), out = Math.sin(Math.min(v * 2.05, 1.75)), back = (1 - Math.cos(a)) / 2, R = (0.112 + 0.035 * smooth(0.65, 1, v)) * out; const tip = 0.06 * back * smooth(0.75, 0.2, v) * out;
      return { p: [c.x + Math.sin(a) * R * k, c.y + (up * 0.135 - 0.05 * smooth(0.7, 1, v) + 0.02 * back) * k, c.z + (Math.cos(a) * (R + 0.018) - tip + 0.01) * k], mark: 0.5 + 0.3 * smooth(0.06, 0, Math.min(u, 1 - u)), hem: 0.03 + Math.min(u, 1 - u) * 0.6 };
    });
  }],
  scarf: ['spine_03', (m, { J, k }) => {
    const n = J('neck_01'), ring = (R, y, z) => Array.from({ length: 25 }, (_, i) => { const a = i / 24 * 6.2832; return [Math.sin(a) * R * k, n.y + (y - 0.022 * Math.cos(a)) * k, n.z + (z + Math.cos(a) * R * 1.05) * k]; }); m.tube(ring(0.078, 0.036, 0.018), 0.027 * k, 9); m.tube(ring(0.086, 0.006, 0.014), 0.026 * k, 9, { mark: 0.35 });
    for (const [x, L, q] of [[0.05, 0.62, 0.6], [0.085, 0.46, 0.4]]) m.grid(4, 14, (u, v) => ({ p: [(x + (u - 0.5) * 0.075) * k, n.y + (0.012 - v * L) * k, n.z - (0.085 + 0.03 * v + 0.01 * Math.sin(u * 6 + v * 5)) * k], mark: q, swing: 0.15 + 0.85 * v, hem: (1 - v) * L }));
  }],
  cape: ['spine_03', (m, { J, k, info }) => {
    const n = J('neck_01'), s = J('upperarm_l'), top = n.y - 0.012 * k, L = top - info.tall * 0.22; m.grid(34, 26, (u, v) => {
      const a = (u - 0.5) * 2, d = v * L, sh = smooth(0, 0.15 * k, d), wide = (0.075 * k) * (1 - sh) + (s.x + 0.062 * k) * sh + 0.10 * v * k, deep = (0.085 * k) * (1 - sh) + 0.150 * k * sh + 0.11 * v * k, th = a * (1.75 - 0.25 * v), fold = 0.016 * k * smooth(0.12, 0.6, v) * Math.sin(a * 17 + 1.3 * Math.sin(a * 5));
      return { p: [Math.sin(th) * (wide + fold), top - d + 0.0 * a, n.z - 0.012 - Math.cos(th) * (deep + fold)], mark: 0.5 + 0.22 * Math.sin(a * 17 + 1.3 * Math.sin(a * 5)) * smooth(0.12, 0.6, v), swing: smooth(0.1, 1, v), hem: (1 - v) * L };
    }); m.tube([[-0.06, 0.004, 0.075], [0, -0.012, 0.094], [0.06, 0.004, 0.075]].map(([x, y, z]) => [x * k, n.y - 0.03 * k + y, n.z + z * k]), 0.009 * k, 6, { mark: 0.9 });
  }],
  pack: ['spine_03', (m, { J, k }) => {
    const s = J('upperarm_l'), c = V(0, s.y - 0.135 * k, s.z - 0.205 * k); m.grid(28, 14, (u, v) => { // a soft box
      const a = u * 6.2832, b = (v - 0.5) * 3.1416, e = (x) => Math.sign(x) * Math.abs(x) ** 0.42; return { p: [c.x + e(Math.sin(a)) * e(Math.cos(b)) * 0.142 * k, c.y + e(Math.sin(b)) * 0.185 * k, c.z + e(Math.cos(a)) * e(Math.cos(b)) * 0.085 * k], mark: v > 0.62 ? 0.75 : v > 0.58 ? 0.1 : 0.45 };
    });
    m.tube([-0.19, -0.186, -0.1, 0, 0.1, 0.186, 0.19].map((x) => [x * k, c.y + 0.232 * k, c.z + 0.012 * k]), 0.056 * k, 14, { mark: 0.6 });
    for (const q of [-1, 1]) m.tube([[0.085, 0.07, -0.13], [0.088, 0.095, -0.05], [0.092, 0.092, 0.04], [0.098, 0.02, 0.105], [0.104, -0.08, 0.125], [0.118, -0.18, 0.10], [0.135, -0.24, 0.03], [0.12, -0.26, -0.12]].map(([x, y, z]) => [q * x * k, s.y + y * k, s.z + z * k]), 0.011 * k, 6, { mark: 0.15 });
  }],
  staff: ['hand_r', (m, { J, k }) => {
    const h = J('hand_r'), i = J('index_01_r'), p = J('pinky_01_r'), up = i.clone().sub(p).normalize(), n = i.clone().sub(h).cross(p.clone().sub(h)).normalize(), c = J('middle_01_r').clone().addScaledVector(n, 0.032 * k); // a hand's own up is toward its first finger
    m.tube([-1.16, -1.15, -0.8, -0.4, 0, 0.3, 0.46, 0.53, 0.6, 0.64, 0.62].map((y, j) => { const q = c.clone().addScaledVector(up, y * k), b = j < 6 ? 0 : [0, 0.03, 0.07, 0.06, 0.01, 0][j - 5] ?? 0; return q.addScaledVector(n, b * k).toArray(); }), 0.014 * k, 7, { mark: 0.8 });
  }],
};

const made = {};
/** one thing to wear, as cloth geometry in the rest pose of a body */
export function gear(kind, name, body, info) {
  const key = kind + name; if (made[key]) return made[key]; const [bone, fn] = GEAR[kind], m = new Sheet(info.heart); fn(m, { info, J: (b) => body.h(b), k: info.tall / 1.7 }); return (made[key] = m.geometry(body.bones.indexOf(bone)));
}

/** the strands of a head combed another way: crop, tail, bun, crest. Gives places and directions as the file would */
export function comb(hp, hs, segs, info, style) {
  const { c, k } = skull(info), rad = V(0.083, 0.112, 0.104).multiplyScalar(k), N = hs.length, p = new Float32Array(hp.length), t = new Float32Array(hp.length), K = (style === 'bun' ? V(0, 0.62, -0.78) : V(0, 0.32, -0.95)).normalize(), P = V(), R = V(), d = V(), q = V();
  for (let i = 0; i < N; i++) {
    const s = hs[i] / 255, h = (i * 0.61803) % 1, o = i * segs * 3; R.fromArray(hp, o); d.copy(R).sub(c).divide(rad).normalize(); const spin = h * 6.2832, side = Math.sqrt(s);
    for (let j = 0; j < segs; j++) {
      const u = j / (segs - 1); P.fromArray(hp, o + j * 3);
      if (style === 'crop') P.sub(R).multiplyScalar(0.34).add(R).addScaledVector(d, 0.010 * u * k);
      else if (style === 'crest') { if (Math.abs(R.x) < 0.026 * k && R.y > c.y - 0.02 * k) P.copy(R).addScaledVector(d, (0.085 + 0.05 * s) * u * k).add(q.set((h - 0.5) * 0.022 * u, 0, -0.045 * u * u).multiplyScalar(k)); else P.sub(R).multiplyScalar(0.10).add(R).addScaledVector(d, 0.004 * u); }
      else { // drawn over the skull to a knot, and what is left hangs or is wound up
        const cut = 0.57, a = clamp(u / cut), w = Math.acos(clamp(d.dot(K), -0.999, 0.999)), over = q.copy(d).multiplyScalar(Math.sin((1 - a) * w)).addScaledVector(K, Math.sin(a * w)).divideScalar(Math.sin(w)); P.copy(over).multiply(rad).multiplyScalar(1.02 + 0.05 * Math.sin(a * 3.14) * s + 0.10 * a).add(c);
        if (u > cut) { const b = (u - cut) / (1 - cut); if (style === 'bun') { const e = spin + b * 4.5, f = 0.040 * k; P.add(q.set(Math.cos(e) * Math.cos(h * 9), Math.sin(e), Math.cos(e) * Math.sin(h * 9)).multiplyScalar(f * Math.min(1, b * 3))).add(q.set(0, 0.012, -0.026).multiplyScalar(k * Math.min(1, b * 3))); } else P.add(q.set(Math.cos(spin) * side * 0.034 * Math.sin(b * 2.4), -0.27 * b * b * (0.75 + 0.5 * s) - 0.02 * b, -0.075 * Math.sin(b * 2) + Math.sin(spin) * side * 0.03 * Math.sin(b * 2.4)).multiplyScalar(k)); }
      }
      P.toArray(p, o + j * 3);
    }
    for (let j = 0; j < segs; j++) { const a = o + Math.max(0, j - 1) * 3, b = o + Math.min(segs - 1, j + 1) * 3; q.set(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]); if (q.lengthSq() < 1e-12) q.copy(d); q.normalize().toArray(t, o + j * 3); }
  }
  return [p, t];
}
