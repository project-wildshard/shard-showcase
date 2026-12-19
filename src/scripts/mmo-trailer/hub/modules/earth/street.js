// The street itself: house fronts, shops, signs, lamps, signals, cars, a bus.
// x is across it, the traffic waits at z = -13 facing us, y = 0 is the road.
import * as THREE from 'three';
import { FRONT_FRAG, FRONT_VERT, SIGN_FRAG, SIGN_VERT, SOLID_FRAG, SOLID_VERT } from './glsl.js';

export const ROAD = 7.6, WALL = 12; // half the road, and how far out the houses stand

/** a pile of shapes in one mesh, each vertex with its paint (rgb + roughness) and its glow */
export class Pile {
  constructor() { this.p = []; this.n = []; this.c = []; this.g = []; this.i = []; }
  add(geo, paint, glow = [0, 0, 0], m) {
    const g = m ? geo.clone().applyMatrix4(m) : geo, base = this.p.length / 3, a = g.attributes;
    for (let k = 0; k < a.position.count; k++) {
      this.p.push(a.position.getX(k), a.position.getY(k), a.position.getZ(k)); this.n.push(a.normal.getX(k), a.normal.getY(k), a.normal.getZ(k));
      this.c.push(...paint); this.g.push(...glow);
    }
    const ix = g.index ? g.index.array : [...Array(a.position.count).keys()];
    for (const k of ix) this.i.push(base + k);
    return this;
  }
  box(w, h, d, x, y, z, paint, glow, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d), paint, glow, new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)); }
  tube(r, a, b, paint, glow, seg = 12, r2 = r) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const m = new THREE.Matrix4().compose(A.clone().lerp(B, 0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(L)), new THREE.Vector3(1, 1, 1));
    return this.add(new THREE.CylinderGeometry(r2, r, L, seg), paint, glow, m);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('paint', new THREE.Float32BufferAttribute(this.c, 4)); g.setAttribute('glow', new THREE.Float32BufferAttribute(this.g, 3));
    g.setIndex(this.i); return g;
  }
}

export function solid(U, { cloth = false, glow = false, glassy = false, skin = false, through = 0, tint = [1, 1, 1], wet = 1 } = {}) {
  const defines = {}; if (cloth) defines.CLOTH = ''; if (glow) defines.GLOW = ''; if (glassy) defines.GLASSY = '';
  return new THREE.ShaderMaterial({
    vertexShader: SOLID_VERT, fragmentShader: SOLID_FRAG, side: THREE.DoubleSide, defines,
    uniforms: { ...U, uTint: { value: new THREE.Vector3(...tint) }, uWet: { value: wet }, uThrough: { value: through }, uFlip: { value: 1 } },
  });
}

const ACROSS = ['HOTEL', 'NOODLE HOUSE', 'BOOKS & MAPS', 'CORNER CAFE', 'PHARMACY', 'OPEN LATE', 'RECORDS', 'FLOWERS'];
const DOWN = ['HOTEL', 'CINEMA', 'NOODLES', 'PARKING', 'ROOMS', 'DINER', 'BAR', 'ARCADE'];

/** words for the signs: eight across in the left half, eight stacked in the right */
function words() {
  const cv = new OffscreenCanvas(2048, 1024), c = cv.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, 2048, 1024); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
  ACROSS.forEach((w, i) => { c.font = `${i % 3 === 1 ? '500 86px Futura' : '700 92px "Helvetica Neue"'}`; c.letterSpacing = '10px'; c.fillText(w, 512, i * 128 + 68, 980); });
  c.letterSpacing = '0px';
  DOWN.forEach((w, i) => { const h = Math.min(140, 960 / w.length); c.font = `700 ${Math.min(104, h * 0.86)}px "Helvetica Neue"`; [...w].forEach((l, k) => c.fillText(l, 1024 + i * 128 + 64, 512 + (k - (w.length - 1) / 2) * h)); });
  const t = new THREE.CanvasTexture(cv); t.flipY = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  return t;
}

/** rounded cross-sections from nose to tail: z, half width, bottom, top, how square */
function loft(stations, seg = 40) {
  const p = [], ix = [];
  stations.forEach(([z, w, y0, y1, k = 3.6]) => {
    for (let i = 0; i < seg; i++) {
      const a = (i + 0.5) / seg * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), f = (v) => Math.sign(v) * Math.abs(v) ** (2 / k);
      p.push(f(c) * w, (y0 + y1) / 2 + f(s) * (y1 - y0) / 2, z);
    }
  });
  for (let r = 0; r < stations.length - 1; r++) for (let i = 0; i < seg; i++) { const a = r * seg + i, b = r * seg + (i + 1) % seg; ix.push(a, b, a + seg, b, b + seg, a + seg); }
  for (const r of [0, stations.length - 1]) for (let i = 1; i < seg - 1; i++) ix.push(r * seg, r * seg + i, r * seg + i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

const DARK = [0.06, 0.065, 0.07, 0.4], GLASS = [0.02, 0.025, 0.03, 0.06], RUBBER = [0.05, 0.05, 0.05, 0.8], CHROME = [0.5, 0.5, 0.52, 0.15];

/** a car with its nose at z = 0, pointing to +z */
function car(pile, x, z, paint, { taxi = false, beam = 30, tall = 1 } = {}) {
  const at = (px, py, pz) => [x + px, py, z + pz], m = new THREE.Matrix4().makeTranslation(x, 0, z), put = (g, c, e) => pile.add(g, c, e, m);
  put(loft([[0.0, 0.70, 0.34, 0.60, 4], [-0.06, 0.80, 0.26, 0.70, 4], [-0.25, 0.87, 0.21, 0.80, 4.4], [-0.7, 0.90, 0.20, 0.90, 4.6], [-1.25, 0.905, 0.20, 0.98, 4.6], [-2.6, 0.91, 0.20, 1.0, 4.6], [-3.7, 0.90, 0.22, 1.02, 4.6], [-4.3, 0.86, 0.28, 0.98, 4.2], [-4.45, 0.76, 0.36, 0.86, 4]]), paint);
  put(loft([[-1.12, 0.76, 0.9, 0.99, 5], [-1.75, 0.70, 0.9, 1.0 + 0.36 * tall, 5], [-2.1, 0.665, 0.9, 1.0 + 0.45 * tall, 5], [-2.9, 0.655, 0.9, 1.0 + 0.46 * tall, 5], [-3.5, 0.67, 0.9, 1.0 + 0.36 * tall, 5], [-4.05, 0.72, 0.9, 1.0, 5]]), paint);
  // glass, a hair proud of the cabin
  put(loft([[-1.16, 0.68, 0.96, 0.995, 6], [-1.76, 0.63, 0.97, 0.985 + 0.335 * tall, 6], [-1.95, 0.62, 0.99, 0.97 + 0.4 * tall, 6]]).translate(0, 0.012, 0.03), GLASS);
  for (const s of [-1, 1]) {
    put(new THREE.BoxGeometry(0.02, 0.3 * tall, 1.9).translate(s * 0.695, 1.17, -2.7), GLASS);
    put(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 28).rotateZ(Math.PI / 2).translate(s * 0.8, 0.32, -0.85), RUBBER);
    put(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 28).rotateZ(Math.PI / 2).translate(s * 0.8, 0.32, -3.55), RUBBER);
    put(loft([[-1.4, 0.09, 0.98, 1.1, 3], [-1.5, 0.11, 0.96, 1.13, 3], [-1.6, 0.1, 0.97, 1.12, 3]], 16).translate(s * 0.98, 0, 0), paint);
    // headlamps: a dark pod, a bright lens low in it, a thin day light over the top
    put(loft([[0.0, 0.17, 0.55, 0.70, 3], [-0.14, 0.2, 0.53, 0.72, 3]], 20).translate(s * 0.60, 0, 0.0), [0.03, 0.03, 0.035, 0.1]);
    put(new THREE.CircleGeometry(0.052, 20).translate(s * 0.60, 0.615, 0.012), CHROME, [beam, beam * 0.96, beam * 0.86]);
    put(new THREE.CircleGeometry(0.04, 20).translate(s * 0.71, 0.625, -0.004), CHROME, [beam * 0.3, beam * 0.29, beam * 0.27]);
    put(new THREE.BoxGeometry(0.24, 0.012, 0.02).translate(s * 0.62, 0.693, 0.0), CHROME, [6, 6, 6.3]);
  }
  put(new THREE.BoxGeometry(0.86, 0.15, 0.04).translate(0, 0.60, 0.0), DARK); put(new THREE.BoxGeometry(1.3, 0.13, 0.05).translate(0, 0.35, -0.02), DARK);
  for (let i = 0; i < 4; i++) put(new THREE.BoxGeometry(0.84, 0.008, 0.05).translate(0, 0.545 + i * 0.037, 0.004), CHROME);
  put(new THREE.BoxGeometry(0.5, 0.11, 0.02).translate(0, 0.46, 0.02), [0.75, 0.75, 0.7, 0.5]);
  if (taxi) put(new THREE.BoxGeometry(0.42, 0.13, 0.16).translate(0, 1.0 + 0.46 * tall + 0.07, -2.3), [0.9, 0.8, 0.4, 0.4], [2.2, 1.5, 0.45]);
  // whoever drives it
  put(new THREE.SphereGeometry(0.12, 16, 12).translate(-0.34, 1.2, -2.35), [0.02, 0.02, 0.02, 1]);
  return [at(-0.60, 0.615, 0.06), at(0.60, 0.615, 0.06)];
}

function bus(pile, x, z) {
  const m = new THREE.Matrix4().makeTranslation(x, 0, z), put = (g, c, e) => pile.add(g, c, e, m), paint = [0.42, 0.07, 0.05, 0.25];
  put(loft([[0.0, 1.16, 0.36, 2.96, 9], [-0.1, 1.24, 0.30, 3.06, 10], [-0.5, 1.26, 0.28, 3.1, 12], [-9.5, 1.26, 0.28, 3.1, 12]], 56), paint);
  // the windscreen, and the lit saloon behind it
  put(new THREE.PlaneGeometry(2.2, 1.32).translate(0, 1.72, 0.012), [0.02, 0.02, 0.02, 0.05], [0.10, 0.085, 0.06]);
  for (let r = 0; r < 5; r++) { const s = 1 - r * 0.14; put(new THREE.PlaneGeometry(0.9 * s, 0.035 * s).translate(0.1, 2.25 - r * 0.045, 0.016), DARK, [2.6 * s, 2.3 * s, 1.7 * s]); }
  for (const [px, py, r] of [[-0.35, 1.62, 0.13], [0.5, 1.5, 0.1], [0.82, 1.52, 0.11], [0.2, 1.46, 0.08]]) { put(new THREE.CircleGeometry(r, 20).translate(px, py, 0.018), [0.02, 0.02, 0.02, 1]); put(new THREE.CircleGeometry(r * 2, 20).scale(1, 0.9, 1).translate(px, py - r * 2.3, 0.017), [0.02, 0.02, 0.02, 1]); }
  put(new THREE.PlaneGeometry(2.0, 0.34).translate(0, 2.64, 0.02), [0.01, 0.01, 0.01, 0.3]);
  for (const s of [-1, 1]) {
    put(new THREE.CircleGeometry(0.085, 20).translate(s * 0.92, 0.72, 0.02), CHROME, [26, 24, 21]); put(new THREE.CircleGeometry(0.06, 20).translate(s * 0.70, 0.71, 0.02), CHROME, [5, 4.6, 4]);
    put(new THREE.BoxGeometry(0.12, 0.42, 0.14).translate(s * 1.42, 2.1, 0.25), DARK); put(new THREE.BoxGeometry(0.3, 0.04, 0.05).translate(s * 1.28, 2.34, 0.15), DARK);
    for (const a of [-1, 1]) put(new THREE.CylinderGeometry(0.48, 0.48, 0.3, 28).rotateZ(Math.PI / 2).translate(s * 1.1, 0.48, a < 0 ? -2.3 : -7.5), RUBBER);
  }
  put(new THREE.BoxGeometry(1.5, 0.2, 0.03).translate(0, 0.52, 0.0), DARK); put(new THREE.BoxGeometry(0.5, 0.11, 0.02).translate(0, 0.44, 0.03), [0.75, 0.75, 0.7, 0.5]);
  for (const s of [-0.5, 0.5]) pile.tube(0.012, [x + s, 1.1, z + 0.05], [x + s * 0.2 - 0.3, 1.75, z + 0.05], DARK);
  return [[x - 0.92, 0.72, z + 0.08], [x + 0.92, 0.72, z + 0.08]];
}

/** builds it all into `scene`; returns the lamps to light it with */
export function buildStreet(scene, U, { rng }) {
  const r = rng('earth street'), tex = words(), lamps = [];
  // ---- the fronts
  const F = { p: [], n: [], uv: [], s: [], e: [], i: [] };
  const front = (a, b, h, n) => { // from a to b along the ground, h high, facing n
    const k = F.p.length / 3, w = Math.hypot(b[0] - a[0], b[1] - a[1]), seed = [r(), r(), r()];
    for (const [q, y] of [[a, 0], [b, 0], [b, h], [a, h]]) { F.p.push(q[0], y, q[1]); F.n.push(...n); F.s.push(w, h); F.e.push(...seed); }
    F.uv.push(0, 0, 1, 0, 1, 1, 0, 1); F.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const S = { p: [], uv: [], ink: [], back: [], i: [] };
  const sign = (o, u, v, w, h, uv, ink, back) => { // a lit board: o its middle, u and v along it
    const k = S.p.length / 3;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { S.p.push(...o.map((x, j) => x + u[j] * a * w / 2 + v[j] * b * h / 2)); S.uv.push(uv ? uv[0] + (a + 1) / 2 * uv[2] : -1, uv ? uv[1] + (b + 1) / 2 * uv[3] : -1); S.ink.push(...ink); S.back.push(...back, 1); }
    S.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const pile = new Pile(), STONE = [0.30, 0.29, 0.28, 0.45], IRON = [0.07, 0.075, 0.08, 0.35];
  const INKS = [[2.6, 0.32, 0.22], [0.3, 1.5, 2.0], [2.4, 1.5, 0.6], [2.2, 2.1, 1.9], [2.2, 0.5, 0.9], [0.4, 1.8, 0.9]];
  for (const side of [-1, 1]) {
    let z = -11.5, k = 0;
    while (z > -230) {
      const w = r.range(9, 17), h = r.range(15, 27) + (r() < 0.25 ? r.range(8, 20) : 0), x = side * (WALL + r.range(0, 0.7) * (k ? 1 : 0)), n = [-side, 0, 0];
      const a = [x, z], b = [x, z - w]; side > 0 ? front(b, a, h, n) : front(a, b, h, n);
      front([x + (side < 0 ? -14 : 0), z], [x + (side < 0 ? 0 : 14), z], h, [0, 0, 1]); // the end wall that shows past a shorter neighbour
      pile.box(0.5, 0.45, w, x - side * 0.05, h + 0.1, z - w / 2, STONE); pile.box(0.35, 0.22, w, x - side * 0.1, 4.75, z - w / 2, STONE);
      if (z > -120) { // a sign standing out from the wall
        const c = Math.floor(r() * 8), H = r.range(3, 5.4), y = r.range(6.6, 10), zz = z - r.range(1.5, w - 1.5), ink = r.pick(INKS), lit = r() < 0.4;
        const uv = [0.5 + c / 16, 0, 1 / 16, 1], W = H / 8 * 1.5, back = lit ? ink.map((q) => q * 0.3) : [0.012, 0.014, 0.018];
        sign([x - side * (0.55 + W / 2), y, zz], [1, 0, 0], [0, 1, 0], W, H, uv, lit ? [2.6, 2.5, 2.3] : ink, back);
        pile.box(W + 0.1, H + 0.1, 0.16, x - side * (0.55 + W / 2), y, zz - 0.1, IRON); pile.box(0.6, 0.06, 0.06, x - side * 0.3, y + H * 0.35, zz - 0.1, IRON); pile.box(0.6, 0.06, 0.06, x - side * 0.3, y - H * 0.35, zz - 0.1, IRON);
        if (r() < 0.6) { const aw = r.range(2.5, 4), az = z - r.range(aw / 2, w - aw / 2), col = r.pick([[0.35, 0.05, 0.04, 0.6], [0.06, 0.18, 0.14, 0.6], [0.5, 0.46, 0.38, 0.6]]); pile.add(new THREE.BoxGeometry(1.5, 0.05, aw), col, [0, 0, 0], new THREE.Matrix4().makeRotationZ(side * 0.32).setPosition(x - side * 0.72, 3.4, az)); }
      }
      z -= w + (r() < 0.2 ? 3 : 0); k++;
    }
    // the corner houses' other fronts, along the cross street
    let x = WALL; for (let j = 0; j < 4; j++) { const w = r.range(11, 16), h = r.range(17, 30), a = [side * x, -11.5], b = [side * (x + w), -11.5]; side > 0 ? front(a, b, h, [0, 0, 1]) : front(b, a, h, [0, 0, 1]); x += w; }
    // pavement and kerb
    pile.box(60, 0.15, 240, side * (ROAD + 30), 0.075 - 0.0, -127, [0.24, 0.24, 0.245, 0.3]); pile.box(0.28, 0.17, 240, side * (ROAD + 0.12), 0.085, -127, [0.36, 0.36, 0.36, 0.3]);
    // lamps down the road, far ones only glow
    for (let j = 0; j < 9; j++) {
      const lz = -9.2 - j * 22 - (side > 0 ? 9 : 0), lx = side * (ROAD + 0.7);
      pile.tube(0.085, [lx, 0, lz], [lx, 7.6, lz], IRON, undefined, 14, 0.05); pile.tube(0.04, [lx, 7.5, lz], [lx - side * 1.9, 7.95, lz], IRON);
      pile.box(0.75, 0.09, 0.26, lx - side * 2.1, 7.96, lz, IRON); pile.box(0.6, 0.03, 0.2, lx - side * 2.1, 7.90, lz, IRON, [13, 10.4, 7]);
      if (j < 3) lamps.push({ p: [lx - side * 2.1, 7.85, lz], c: [42, 33, 21].map((q) => q * (j ? 1 : 0.8)), size: 0.3, d: [0, -1, 0], cos: 0.12 });
    }
    // a signal for the walkers: a green figure on a black box
    const px = side * (ROAD + 0.45), pz = -11.8;
    pile.tube(0.06, [px, 0, pz], [px, 3.3, pz], IRON); pile.box(0.3, 0.62, 0.2, px, 2.62, pz + 0.14, [0.03, 0.03, 0.03, 0.4]);
    for (const [bx, by, bw, bh] of [[0, 2.63, 0.05, 0.02], [0, 2.56, 0.06, 0.11], [-0.028, 2.46, 0.024, 0.1], [0.03, 2.46, 0.024, 0.1], [0.05, 2.57, 0.02, 0.08], [-0.05, 2.56, 0.02, 0.08]]) pile.box(bw * 1.5, bh * 1.3, 0.01, px + bx * 1.5, 2.5 + (by - 2.52) * 1.5, pz + 0.25, IRON, [0.5, 5, 2.6]);
    lamps.push({ p: [px, 2.5, pz + 0.5], c: [0.10, 0.9, 0.45], size: 0.2, d: [0, 0, 0], cos: -1 });
    // signals over the road, red to the waiting cars; their light spills on the wet
    pile.tube(0.07, [px, 3.2, pz], [px, 5.6, pz], IRON); pile.tube(0.05, [px, 5.5, pz], [side * 3.4, 5.9, pz], IRON); pile.box(0.36, 1.05, 0.26, side * 3.4, 5.6, pz, [0.03, 0.03, 0.03, 0.4]);
    lamps.push({ p: [side * 3.4, 5.9, pz - 0.6], c: [5, 0.3, 0.16], size: 0.3, d: [0, 0, 0], cos: -1 });
    // shop light out over the pavement and the road
    for (let j = 0; j < 2; j++) lamps.push({ p: [side * (WALL - 1.5), 2.6, -13.5 - j * 13], c: j ? [9, 7, 4.6] : side > 0 ? [10, 7.6, 5] : [6.5, 7.4, 8.2], size: 1.6, d: [0, 0, 0], cos: -1 });
  }
  // the end of the street: towers in the haze
  for (let k = 0; k < 9; k++) { const w = r.range(18, 34), x = (k - 4) * 26 + r.range(-6, 6), z = -250 - r.range(0, 60); front([x - w / 2, z], [x + w / 2, z], r.range(40, 120), [0, 0, 1]); }
  // ---- what waits at the line
  const heads = [];
  heads.push(...car(pile, -4.35, -13.2, [0.30, 0.31, 0.33, 0.14], { beam: 34 }));
  heads.push(...car(pile, -0.55, -13.6, [0.50, 0.36, 0.06, 0.16], { taxi: true, beam: 38, tall: 1.08 }));
  heads.push(...bus(pile, 3.75, -13.9));
  sign([3.75, 2.64, -13.9 + 0.045], [1, 0, 0], [0, 1, 0], 1.5, 0.25, [0.08, 1 - 4 / 8, 0.34, 1 / 8], [3.4, 1.7, 0.3], [0.01, 0.01, 0.01]);
  for (const [x, z, p, o] of [[-4.2, -19.6, [0.10, 0.12, 0.2, 0.15]], [-0.5, -20.1, [0.5, 0.5, 0.5, 0.15]], [-4.4, -27, [0.32, 0.05, 0.05, 0.15]], [-0.3, -28.5, [0.06, 0.06, 0.07, 0.15], { taxi: true }], [3.9, -31, [0.4, 0.4, 0.42, 0.2]], [-4.1, -41, [0.2, 0.2, 0.22, 0.2]], [0, -46, [0.5, 0.36, 0.06, 0.2], { taxi: true }], [4, -44, [0.1, 0.1, 0.12, 0.2]], [-3.9, -62, [0.3, 0.3, 0.3, 0.2]], [0.4, -70, [0.3, 0.3, 0.3, 0.2]], [3.8, -66, [0.3, 0.3, 0.3, 0.2]], [-4, -95, [0.3, 0.3, 0.3, 0.2]], [0, -110, [0.3, 0.3, 0.3, 0.2]], [4, -100, [0.3, 0.3, 0.3, 0.2]]]) car(pile, x, z, p, { beam: 22, ...o });
  heads.forEach((p, i) => lamps.unshift({ p, c: (i < 4 ? [64, 61, 54] : [58, 53, 45]), size: 0.07, d: [(i % 2 ? 0.03 : -0.03), -0.055, 1], cos: 0.62, head: true }));
  // wires over the street
  for (let k = 0; k < 7; k++) { const z = -16 - k * 13; for (let j = 0; j < 12; j++) { const a = j / 12, b = (j + 1) / 12, y = (t) => 10.5 - Math.sin(t * Math.PI) * 1.1, x = (t) => -WALL + t * WALL * 2; pile.tube(0.014, [x(a), y(a), z + a * 2], [x(b), y(b), z + b * 2], IRON, undefined, 5); } }

  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(F.p, 3)); fg.setAttribute('normal', new THREE.Float32BufferAttribute(F.n, 3));
  fg.setAttribute('uv', new THREE.Float32BufferAttribute(F.uv, 2)); fg.setAttribute('size', new THREE.Float32BufferAttribute(F.s, 2)); fg.setAttribute('seed', new THREE.Float32BufferAttribute(F.e, 3)); fg.setIndex(F.i);
  const fronts = new THREE.Mesh(fg, new THREE.ShaderMaterial({ vertexShader: FRONT_VERT, fragmentShader: FRONT_FRAG, side: THREE.DoubleSide, uniforms: { ...U, uWords: { value: tex } } }));
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(S.p, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(S.uv, 2));
  sg.setAttribute('ink', new THREE.Float32BufferAttribute(S.ink, 3)); sg.setAttribute('back', new THREE.Float32BufferAttribute(S.back, 4)); sg.setIndex(S.i);
  const signs = new THREE.Mesh(sg, new THREE.ShaderMaterial({ vertexShader: SIGN_VERT, fragmentShader: SIGN_FRAG, side: THREE.DoubleSide, uniforms: { uWords: { value: tex } } }));
  const things = new THREE.Mesh(pile.geometry(), solid(U, { glow: true, glassy: true }));
  for (const m of [fronts, signs, things]) { m.frustumCulled = false; scene.add(m); }
  return lamps;
}

/** an umbrella: eight ribs, cloth drawn tight between them, a hooked handle; its top is at y = 0 */
export function umbrella(U, { tint, through = 0.5, r = 0.56, deep = 0.2, clear = false }) {
  const g = new THREE.Group(), ribs = 8, rows = 14, seg = 64, p = [], ix = [], c = [];
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= seg; j++) {
    const a = j / seg * 2 * Math.PI, t = i / rows, q = Math.abs(Math.sin(a * ribs / 2)), between = 1 - (1 - q) ** 2; // 0 on a rib, 1 half way
    const R = r * t * (1 - 0.085 * t * between), y = -deep * t * t * (1 + 0.25 * t) + 0.018 * between * t * (1 - t) * 4 * 0 - 0.03 * between * t * t * (1 - t);
    p.push(Math.cos(a) * R, y, Math.sin(a) * R); const seam = q < 0.06 ? 0.6 : 1; c.push(tint[0] * seam, tint[1] * seam, tint[2] * seam, 0.35);
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j; ix.push(a, a + 1, a + seg + 1, a + 1, a + seg + 2, a + seg + 1); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.setAttribute('paint', new THREE.Float32BufferAttribute(c, 4)); G.setIndex(ix); G.computeVertexNormals();
  g.add(new THREE.Mesh(G, solid(U, { through, wet: 0 })));
  const pile = new Pile(), IRON = [0.25, 0.25, 0.26, 0.25];
  pile.tube(0.005, [0, 0.05, 0], [0, -0.80, 0], IRON, undefined, 8); pile.tube(0.0035, [0, 0.0, 0], [0, 0.055, 0], IRON, undefined, 6);
  for (let k = 0; k < ribs; k++) { const a = k / ribs * 2 * Math.PI, C = Math.cos(a), N = Math.sin(a); let last = [0, -0.004, 0];
    for (let i = 1; i <= 7; i++) { const t = i / 7, q = [C * r * t, -deep * t * t * (1 + 0.25 * t) - 0.005, N * r * t]; pile.tube(0.0022, last, q, IRON, undefined, 5); last = q; }
    pile.tube(0.002, [0, -0.3, 0], [C * r * 0.5, -deep * 0.25 * 1.125 - 0.006, N * r * 0.5], IRON, undefined, 5); }
  pile.tube(0.012, [0, -0.72, 0], [0, -0.86, 0], [0.12, 0.07, 0.04, 0.4], undefined, 10);
  const m = new THREE.Mesh(pile.geometry(), solid(U, { glow: true })); g.add(m);
  g.traverse((o) => { o.frustumCulled = false; });
  return g;
}
