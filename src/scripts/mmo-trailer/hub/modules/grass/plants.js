// Plants drawn by the million: each is a stem curve with parts hung on it.
// A vertex is (side metres, place along the stem 0..1, front metres), plus a
// rise in metres and a colour.
import * as THREE from 'three';

class Plant {
  constructor() { this.p = []; this.rise = []; this.c = []; this.n = []; this.i = []; }
  v(x, t, z, rise, color, nx = 0, ny = 0.4, nz = 1) { this.p.push(x, t, z); this.rise.push(rise); this.c.push(...color); this.n.push(nx, ny, nz); return this.rise.length - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }

  /** a flat ribbon up the stem, narrowing to a point */
  blade(width, segments, { from = 0, to = 1, root = [0.55, 0.55, 0.55], tip = [1.25, 1.2, 1.0], twist = 0, belly = 0.3 } = {}) {
    let a, b;
    for (let k = 0; k <= segments; k++) {
      const s = k / segments, t = from + (to - from) * s, w = width * (k === segments ? 0 : Math.min(1, (1 - s) * 1.6) * (0.75 + belly * Math.sin(s * 3)));
      const c = root.map((x, j) => x + (tip[j] - x) * t), q = twist * s, cx = Math.cos(q), sx = Math.sin(q);
      if (k === segments) { const e = this.v(0, t, 0, 0, c); this.tri(a, b, e); break; }
      const l = this.v(-w * cx, t, -w * sx, 0, c, -0.5), r = this.v(w * cx, t, w * sx, 0, c, 0.5);
      if (k) { this.quad(a, b, r, l); }
      a = l; b = r;
    }
    return this;
  }

  /** a spindle about the stem: ears of corn, seed heads, buds */
  spindle(t, rise, height, radius, sides, color, tip = color) {
    const ring = (y, r, c) => { const o = []; for (let k = 0; k < sides; k++) { const a = k / sides * 6.283; o.push(this.v(Math.cos(a) * r, t, Math.sin(a) * r, rise + y, c, Math.cos(a), 0.3, Math.sin(a))); } return o; };
    const lo = ring(height * 0.22, radius, color), hi = ring(height * 0.68, radius * 0.85, tip), a = this.v(0, t, 0, rise, color), b = this.v(0, t, 0, rise + height, tip, 0, 1, 0);
    for (let k = 0; k < sides; k++) { const m = (k + 1) % sides; this.tri(a, lo[m], lo[k]); this.quad(lo[k], lo[m], hi[m], hi[k]); this.tri(hi[k], hi[m], b); }
    return this;
  }

  /** a thin leaf or petal out from the stem: turn, length, width, how far it rises */
  petal(t, rise, turn, length, width, up, color, tip = color, droop = 0) {
    const c = Math.cos(turn), s = Math.sin(turn);
    const at = (l, w, y, q) => this.v(c * l - s * w, t, s * l + c * w, rise + y, q, c * 0.3, 1, s * 0.3);
    const a = at(0, 0, 0, color), l = at(length * 0.55, width, up * 0.65, color), r = at(length * 0.55, -width, up * 0.65, color), e = at(length, 0, up - droop, tip);
    this.tri(a, l, r); this.tri(l, e, r);
    return this;
  }

  /** many copies in one tile; count is how many of `attrs` to draw */
  geometry(attrs, count, size, fat = 1) {
    const g = new THREE.InstancedBufferGeometry(), p = this.p.map((x, k) => (k % 3 === 1 ? x : x * fat));
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('rise', new THREE.Float32BufferAttribute(this.rise, 1)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i); g.setAttribute('aRoot', attrs.root); g.setAttribute('aDice', attrs.dice); g.instanceCount = count;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(size / 2, 0.4, size / 2), size * 0.78 + 1.6);
    g.userData.triangles = this.i.length / 3;
    return g;
  }
}
export const plant = () => new Plant();

const GREEN = [0.1, 0.17, 0.035], STRAW = [0.5, 0.36, 0.13], EAR = [0.62, 0.43, 0.15];

export const SHAPES = {
  grass: [
    plant().blade(0.0032, 5, { twist: 0.9 }), plant().blade(0.0058, 3, { twist: 0.7 }), plant().blade(0.019, 2), plant().blade(0.07, 1),
  ],
  // a tall seeding stalk: the one that stands up against the sun
  seed: [
    (() => { const p = plant().blade(0.0011, 6, { root: GREEN, tip: STRAW }); for (let k = 0; k < 13; k++) { const t = 0.72 + k * 0.0215; p.petal(Math.min(t, 1), 0, k * 2.4, 0.02 - k * 0.0007, 0.0032, 0.016, STRAW, [0.72, 0.55, 0.26]); } return p.blade(0.0025, 3, { to: 0.5, root: GREEN, tip: GREEN, twist: 2 }); })(),
    plant().blade(0.002, 3, { root: GREEN, tip: STRAW }).spindle(0.78, 0, 0.11, 0.007, 3, STRAW, [0.7, 0.55, 0.28]),
    plant().blade(0.006, 2, { root: GREEN, tip: STRAW }).spindle(0.8, 0, 0.1, 0.014, 3, STRAW),
  ],
  // feather grass: a long soft head that catches the light from behind
  plume: [
    (() => { const p = plant().blade(0.0012, 7, { root: GREEN, tip: STRAW }); for (let k = 0; k < 46; k++) { const t = 0.6 + 0.4 * k / 46, w = Math.sin(3.1 * (k + 4) / 52); p.petal(t, 0, k * 2.4, 0.016 + 0.018 * w, 0.0016, 0.034 + 0.016 * w, [0.42, 0.34, 0.19], [0.8, 0.7, 0.5]); } return p.blade(0.0024, 3, { to: 0.45, root: GREEN, tip: GREEN, twist: 2 }); })(),
    plant().blade(0.002, 4, { root: GREEN, tip: STRAW }).spindle(0.68, 0, 0.1, 0.011, 3, [0.42, 0.34, 0.19], [0.74, 0.64, 0.44]).spindle(0.84, 0, 0.12, 0.011, 3, [0.45, 0.36, 0.2], [0.8, 0.7, 0.5]),
  ],
  wheat: [
    (() => { const p = plant().blade(0.0022, 4, { root: [0.3, 0.24, 0.08], tip: STRAW }); p.spindle(1, -0.005, 0.095, 0.0085, 5, EAR, [0.72, 0.52, 0.2]);
      for (let k = 0; k < 9; k++) p.petal(1, 0.02 + k * 0.008, k * 2.4, 0.026, 0.0011, 0.1, [0.74, 0.56, 0.24], [0.9, 0.72, 0.38]);
      p.petal(0.45, 0, 1, 0.16, 0.006, 0.07, STRAW, [0.6, 0.46, 0.18], 0.07); p.petal(0.62, 0, 4, 0.14, 0.005, 0.08, STRAW, [0.6, 0.46, 0.18], 0.06); return p; })(),
    plant().blade(0.004, 2, { root: [0.3, 0.24, 0.08], tip: STRAW }).spindle(1, -0.02, 0.13, 0.014, 3, EAR, [0.8, 0.6, 0.26]).petal(0.55, 0, 1, 0.16, 0.009, 0.06, STRAW),
    plant().blade(0.02, 1, { root: [0.34, 0.26, 0.09], tip: STRAW }).spindle(0.96, -0.04, 0.16, 0.034, 3, EAR, [0.8, 0.6, 0.26]),
    plant().blade(0.12, 1, { root: [0.42, 0.31, 0.11], tip: EAR }),
  ],
  ...Object.fromEntries([
    ['poppy', [0.75, 0.06, 0.02], [0.95, 0.16, 0.05], [0.03, 0.02, 0.03], 5, 0.026, 0.02],
    ['daisy', [0.82, 0.82, 0.78], [0.95, 0.95, 0.92], [0.75, 0.45, 0.04], 11, 0.018, 0.004],
    ['blue', [0.1, 0.16, 0.62], [0.22, 0.32, 0.9], [0.16, 0.1, 0.4], 8, 0.016, 0.008],
    ['butter', [0.85, 0.55, 0.02], [0.98, 0.78, 0.08], [0.6, 0.36, 0.02], 5, 0.012, 0.007],
    ['flax', [0.16, 0.24, 0.7], [0.34, 0.45, 0.95], [0.6, 0.6, 0.3], 5, 0.014, 0.006],
  ].map(([name, c, tip, eye, n, r, up]) => [name, [
    (() => { const p = plant().blade(0.0012, 4, { root: GREEN, tip: GREEN }); for (let k = 0; k < n; k++) p.petal(1, 0, k / n * 6.283, r, r * (n > 7 ? 0.22 : 0.62), up, c, tip);
      p.spindle(1, 0, r * 0.35, r * 0.28, 5, eye); for (let k = 0; k < 4; k++) p.petal(0.2 + k * 0.17, 0, k * 2.4, 0.05, 0.005, 0.03, GREEN); return p; })(),
    (() => { const p = plant().blade(0.0025, 1, { root: GREEN, tip: GREEN }); for (let k = 0; k < 3; k++) p.petal(1, 0, k * 2.094, r * 1.25, r * 1.0, up, c, tip); return p; })(),
    (() => { const p = plant(); for (let k = 0; k < 2; k++) p.petal(1, 0, k * 3.14, r * 2.2, r * 1.5, up + 0.02, c, tip); return p; })(),
  ]])),
};
