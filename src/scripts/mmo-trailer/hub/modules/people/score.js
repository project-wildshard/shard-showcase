// The elder's 126 frames, as numbers: the camera, where the body sits, where the
// stones lie and when each wakes, and everything the elder does. No three.js
// scene here, so make/ can run it in node to dress the same movement in cloth.
import { V, ypr } from './body.js';

export const TABLE_AT = [-15, 13.5], TOP = 0.78; // metres over the ground there
export const SEAT = [-15, 12.2]; // the elder's hips; facing south, toward the lens
/** the nine stones: a map of the land, 1 m on the table = 3,515.6 m */
export const PITCH = 0.16, STONE = PITCH * 500 / 562.5, MIDDLE = [-15, 12.92];
// in the order the hand wakes them: from the north, westward round, the village last
export const STONES = [
  { zone: 'pine-hollow', cell: [0, -1], wake: 27, color: [0.42, 1.0, 0.2] },
  { zone: 'cratefall', cell: [-1, -1], wake: 36, color: [0.1, 0.42, 1.0] },
  { zone: 'signal-dunes', cell: [-1, 0], wake: 45, color: [1.0, 0.74, 0.2] },
  { zone: 'brasscap', cell: [-1, 1], wake: 54, color: [1.0, 0.1, 0.045] },
  { zone: 'sky-reach', cell: [0, 1], wake: 63, color: [0.72, 0.4, 1.0] },
  { zone: 'driftwood', cell: [1, 1], wake: 72, color: [0.06, 1.0, 0.78] },
  { zone: 'nalati', cell: [1, 0], wake: 81, color: [0.86, 0.93, 1.0] },
  { zone: 'mossgate', cell: [1, -1], wake: 90, color: [1.0, 0.43, 0.07] },
  { zone: 'village', cell: [0, 0], wake: 102, color: [1.0, 0.86, 0.58] },
];
/** 0 asleep, 1 awake, a little over as it wakes */
export function glow(stone, f) {
  const t = (f - stone.wake) / 30; if (t <= 0) return 0;
  return (1 - Math.exp(-t * 9)) * (1 + 0.9 * Math.exp(-((t - 0.16) ** 2) / 0.012)) * (1 + 0.04 * Math.sin(t * 7 + stone.wake));
}

const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
/** holds and glides: [[frame, value or list], ...] */
export function keyed(keys, f) {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f < keys[i][0]) {
    const [a, x] = keys[i - 1], [b, y] = keys[i], t = ease((f - a) / (b - a));
    return Array.isArray(x) ? x.map((v, k) => v + (y[k] - v) * t) : x + (y - x) * t;
  }
  return keys[keys.length - 1][1];
}
/** a smooth line through every key: no stops */
export function flow(keys, f) {
  const n = keys.length; if (f <= keys[0][0]) return keys[0][1]; if (f >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0; while (f > keys[i + 1][0]) i++;
  const [a, p] = keys[i], [b, q] = keys[i + 1], h = b - a, t = (f - a) / h, o = keys[i - 1], e = keys[i + 2], t2 = t * t, t3 = t2 * t;
  return p.map((x, c) => {
    const ma = o ? (q[c] - o[1][c]) / (b - o[0]) : 0, mb = e ? (e[1][c] - x) / (e[0] - a) : 0;
    return (2 * t3 - 3 * t2 + 1) * x + (t3 - 2 * t2 + t) * h * ma + (3 * t2 - 2 * t3) * q[c] + (t3 - t2) * h * mb;
  });
}
/** slow unrest, -1..1, different for each seed */
export const drift = (f, s, slow = 1) => Math.sin(f * 0.071 / slow + s * 2.1) * 0.55 + Math.sin(f * 0.033 / slow + s * 5.3) * 0.35 + Math.sin(f * 0.151 / slow + s * 9.7) * 0.1;

// the lens: the elder's face; back, to have the face and the stones; then up and over them. Heights are over the ground.
export const LENS = [
  { f: 0, p: [-14.83, 1.24, 13.36], look: [-14.99, 1.165, 12.45], fov: 31, focus: 0.86 },
  { f: 20, p: [-14.80, 1.27, 13.40], look: [-14.99, 1.14, 12.46], fov: 32, focus: 0.9 },
  { f: 48, p: [-14.70, 1.35, 13.90], look: [-14.97, 0.975, 12.72], fov: 34, focus: 1.18 },
  { f: 78, p: [-14.78, 1.42, 13.86], look: [-14.98, 0.945, 12.74], fov: 34, focus: 1.14 },
  { f: 106, p: [-14.96, 1.76, 13.36], look: [-15, 0.78, 12.91], fov: 35, focus: 1.04 },
  { f: 126, p: [-15, 1.78, 13.22], look: [-15, 0.78, 12.92], fov: 34, focus: 1.02 },
];
export const focus = (f) => flow(LENS.map((k) => [k.f, [k.focus]]), f)[0];

const lens = (f) => flow(LENS.map((k) => [k.f, k.p]), f);
const toBody = ([x, y, z]) => V(x - SEAT[0], y, z - SEAT[1]);
export const stoneAt = (s) => toBody([MIDDLE[0] + s.cell[0] * PITCH, TOP, MIDDLE[1] + s.cell[1] * PITCH]);

/** where the palm is, over the stones: a slow ring, then the middle, then away */
function palm(f) {
  const ring = STONES.slice(0, 8).map((s, i) => { const a = i * Math.PI / 4; return [s.wake - 1, [-Math.sin(a) * 0.125, 0.082 + 0.012 * (i % 2), -Math.cos(a) * 0.125]]; });
  const keys = [[4, [-0.2, 0.012, -0.29]], [16, [-0.1, 0.085, -0.27]], ...ring, [101, [0.0, 0.07, -0.005]], [112, [-0.09, 0.12, -0.2]], [126, [-0.23, 0.07, -0.33]]];
  const p = flow(keys, f); return V(...p).add(toBody([MIDDLE[0], TOP, MIDDLE[1]]));
}

/** everything the elder's body does at frame f (it may be a fraction, or before 0) */
export function elder(body, f) {
  const breath = Math.sin(f / 30 * 2 * Math.PI / 3.5 - 0.6), sit = body.h('pelvis');
  const lean = keyed([[6, 7], [40, 20], [92, 23], [126, 13]], f) + 0.7 * drift(f, 1), twist = flow([[0, [2]], [27, [5]], [54, [13]], [72, [17]], [90, [9]], [101, [12]], [126, [0]]], f)[0];
  const hand = palm(f), eye = V(0, 1.17, 0.3);
  // what the eyes are on: the one who has come; then the stones, a little ahead of the hand
  const who = toBody(lens(f)), ahead = palm(Math.min(f + 5, 104)).add(V(0, -0.08, 0)), look = keyed([[20, 0], [27, 1], [53, 1], [58, 0], [73, 0], [79, 1]], f), slow = keyed([[17, 0], [38, 0.85], [49, 0.85], [63, 0.12], [72, 0.12], [88, 1]], f); // and once more at us: you must go
  const aim = (k) => { const g = who.clone().lerp(ahead, k).sub(eye); return [Math.atan2(g.x, g.z) * 180 / Math.PI, -Math.atan2(g.y, Math.hypot(g.x, g.z)) * 180 / Math.PI]; };
  const [hy, hx] = aim(slow), nod = 2.6 * Math.exp(-(((f - 9) / 5) ** 2)) - 1.5 * Math.exp(-(((f - 18) / 6) ** 2)) + 2.4 * Math.exp(-(((f - 68) / 4.5) ** 2));
  const chest = ypr(twist, lean + 0.8 * breath, -1.5 + 1.2 * drift(f, 2) - twist * 0.12);
  const head = ypr(hy * 0.78 + 1.2 * drift(f, 4), hx * 0.72 + 3 - 6 * keyed([[51, 0], [62, 1], [72, 1], [84, 0]], f) + nod + 0.8 * drift(f, 5), keyed([[0, 4], [34, -3], [126, 2]], f) + drift(f, 6));
  const chestAt = V(0, 0.46, 0).applyQuaternion(ypr(0, lean)); void chestAt;
  // the hand that wakes the stones: fingers run on from the arm, the palm looks down and into its own way
  const before = palm(f - 1.5), after = palm(f + 1.5), go = after.sub(before).multiplyScalar(1 / 3);
  const point = hand.clone().sub(V(-0.2, hand.y, 0.1)).setY(0).normalize().add(V(0.12, -0.14 + 0.10 * drift(f, 8), 0)).add(V(-go.x * 14, 0, -go.z * 5)).normalize();
  const down = V(go.x * 16, -1, go.z * 16 + 0.1).normalize(), open = keyed([[4, 0.5], [22, 0.1], [92, 0.16], [102, 0], [116, 0.4]], f);
  const curl = [0.25, 0.22, 0.28, 0.36, 0.42].map((c, i) => c * (0.6 + open * 2) + 0.07 * Math.sin(f * 0.11 - i * 0.7));
  body.pose({
    pelvis: { p: V(0.004 * drift(f, 3), sit.y * 0 + 0.56, 0), q: ypr(twist * 0.15, -6 + lean * 0.35) },
    feet: { l: { at: V(0.14, body.h('foot_l').y, 0.36), pitch: 0, yaw: 8 }, r: { at: V(-0.13, body.h('foot_r').y, 0.3), pitch: 0, yaw: -10 } },
    back: Q0, chest, neck: ypr(hy * 0.4 + twist * 0.3, (hx + 6) * 0.45 + lean * 0.35 - 5 * keyed([[50, 0], [61, 1], [72, 1], [86, 0]], f), 0), head,
    arms: {
      r: { at: hand.clone().addScaledVector(point, -0.082).add(V(0, 0.012, 0)), point, palm: down, curl, spread: 0.16 + 0.05 * drift(f, 9), pole: V(-1, -0.75, -0.25), shrug: -2, reach: flow([[4, [4]], [27, [10]], [63, [22]], [90, [12]], [126, [4]]], f)[0] },
      l: { at: V(0.265 + 0.002 * drift(f, 7), TOP + 0.034, 0.36), point: V(-0.45, -0.1, 1).normalize(), palm: V(-0.05, -1, 0).normalize(), curl: [0.25, 0.3, 0.34, 0.4, 0.46].map((c, i) => c + 0.04 * drift(f * 1.4, i + 11)), spread: 0.1, pole: V(1, -0.6, -0.3), reach: 6 },
    },
  });
  const shut = (at, hold = 1) => { const x = f - at; return x < 0 ? Math.exp(-((x / 1.3) ** 2)) : x < hold ? 1 : Math.exp(-(((x - hold) / 2.3) ** 2)); };
  const blink = Math.min(1, shut(13.5, 0.4) + shut(24, 1.2) + shut(55, 0.6) + shut(76, 0.8)), low = Math.max(0, aim(look)[1] - 8) / 60; // the lid goes down with the eye
  const talk = keyed([[0, 1], [84, 1], [92, 0]], f), say = talk * Math.max(0, 0.5 + 0.6 * Math.sin(f * 0.83) * Math.sin(f * 0.31 + 1) + 0.25 * Math.sin(f * 1.37));
  return {
    gaze: who.clone().lerp(ahead, look),
    face: { blinkL: Math.min(1, blink * 1.22 - 0.22 + low * 0.85), blinkR: Math.min(1, blink * 1.2 - 0.2 + low * 0.85), squint: 0.1 + 0.25 * keyed([[0, 0.3], [14, 1], [30, 0.3], [54, 0.4], [64, 1.3], [78, 0.3]], f), browUp: 0.12 + 0.35 * keyed([[2, 0.2], [10, 1], [26, 0.1], [40, 0], [100, 0.3]], f), browIn: 0.35 * keyed([[0, 0.5], [16, 1], [44, 0.2]], f), smile: 0.28 + 0.3 * keyed([[0, 0.2], [18, 1], [60, 0.5], [100, 0.9]], f), jaw: 0.1 * say, wide: 0.12 * say * Math.max(0, Math.sin(f * 0.47)), round: 0.16 * say * Math.max(0, -Math.sin(f * 0.47)) },
  };
}
const Q0 = ypr(0);
