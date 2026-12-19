// Who is where, shot by shot. Places in metres (README, "Places"); yaw 0 looks
// south, 90 east. Frames are the shot's own.
import { V } from './body.js';

// On the north road under the gods: [who, x, z, yaw (180 is north), what they do]. 0 stare, 1 point, 2 a hand to the brow.
const ROAD = [
  ['washer', -2.75, -9.5, 168, 0], ['hoe', 2.6, -9.1, 196, 2], ['child', 3.35, -10.0, 190, 0], ['yoke', -4.6, -11.6, 150, 1], ['basket', 0.95, -13.2, 178, 0],
  ['mend', -1.15, -14.6, 172, 0], ['water', 4.9, -15.6, 214, 2], ['sheaf', -3.3, -18.2, 160, 2], ['hoe', 2.1, -19.6, 186, 1], ['yoke', -0.6, -22.8, 180, 0],
  ['washer', -5.2, -24.5, 158, 0], ['sheaf', 4.2, -26.5, 200, 0], ['basket', 0.7, -31, 182, 0], ['child', -2.4, -35, 176, 0], ['mend', 2.9, -40, 190, 2],
];
const part = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { const t = part(x); return t * t * (3 - 2 * t); };
/** up(f): how far heads are back, 0..1; fear(f): how afraid. Each is a little earlier or later than the next. */
export const lookUp = (up, fear = () => 0) => () => ROAD.map(([who, x, z, yaw, act], i) => {
  const d = [0.37, 0.71, 0.13, 0.59].map((q) => (q + i * 0.618) % 1), seed = i * 1.7 + 0.4;
  return { who, act: 'idle', at: [x, z], yaw, seed, pose: (f) => {
    const k = ease(up(f) * 1.4 - d[1] * 0.4), late = ease(fear(f) * 1.5 - d[0] * 0.5), shake = late * Math.sin(f * (0.3 + 0.16 * d[2]) + d[1] * 20), arms = {};
    const brow = (q) => ({ hand: V(-0.03 * q - 0.1 * (1 - q), -0.46 + 0.755 * q, 0.1 + 0.11 * q + 0.14 * Math.sin(Math.PI * q)), pole: V(-1, -0.25, 0.25), point: V(0.15 + 0.75 * q, -1 + 1.15 * q, 0.35).normalize(), palm: V(0.5 * (1 - q), -0.9, 0.1 + 0.2 * q).normalize(), curl: [0.2, 0.1, 0.1, 0.12, 0.16] });
    const raise = act === 2 ? Math.max(k, late) : act === 0 && d[1] > 0.45 ? late : 0; if (raise > 0.001) arms.r = brow(raise);
    if (act === 1) arms.r = { ahead: 4 + 118 * k - 50 * late, out: 8, bend: 18 - 10 * k + 70 * late, curl: [0.5, 0.05 + 0.5 * late, 1, 1, 1] };
    return { lean: -1 - 8 * k + 9 * late, bend: 0.09 * late, back: -0.05 * late, stride: 0.03 + 0.14 * late, weight: (d[3] - 0.5) * 0.8 * (1 - late), look: [(d[0] - 0.5) * 14 + 2 * Math.sin(f * 0.04 + seed), 4 - (25 + 12 * d[2]) * k + 1.2 * shake], arms };
  } };
});

export const CASTS = {
  /** the walk in: the middle of the path ahead of the lens is left clear for the one who walks it */
  'walk-in': (ctx) => [
    { who: 'basket', act: 'watch', at: [-55.0, 67.3], yaw: 12, seed: 1.1, notice: 22, see: (f) => { const c = ctx.camera(f); return V(c.p.x, c.p.y - 1.2, c.p.z); } },
    { who: 'child', act: 'run', from: [-42.4, 57.6], dir: [-0.62, 0.785], speed: 2.9, step: 0.86, seed: 2 },
    { who: 'yoke', act: 'yoke', from: [-46.2, 60.2], dir: [0.5, -0.866], speed: 1.12, step: 0.62, phase: 0.3, wide: 0.07, seed: 3 },
    { who: 'hoe', act: 'hoe', at: [-46.8, 71.6], yaw: -62, seed: 0.6 },
    { who: 'sheaf', act: 'sheaf', from: [-35.5, 38.8], dir: [0.86, -0.5], speed: 1.2, step: 0.68, phase: 0.1, seed: 5 },
    { who: 'washer', act: 'hang', at: [-25, 45.5], yaw: 200, seed: 1.9 },
    { who: 'mend', act: 'mend', at: [-44.2, 63.5], yaw: -35, seed: 2.6 },
    { who: 'water', act: 'draw', at: [10.74, 7.25], yaw: 28.6, seed: 4.2 },
  ],
  /** behind the elder: far enough to be soft, near enough to be people */
  green: () => [
    { who: 'yoke', act: 'yoke', from: [-9.5, -1.2], dir: [-1, -0.05], speed: 1.1, step: 0.62, phase: 0.6, wide: 0.07, seed: 3 },
    { who: 'washer', act: 'idle', at: [-20.6, 0.9], yaw: 62, seed: 1.9, pose: (f) => ({ look: [12 + 6 * Math.sin(f * 0.05), 4], weight: 0.4 }) },
    { who: 'sheaf', act: 'idle', at: [-19.2, 1.5], yaw: -118, seed: 7.7, pose: (f) => ({ look: [-8, 6 + 4 * Math.sin(f * 0.09)], weight: -0.4, arms: { r: { ahead: 26 + 12 * Math.sin(f * 0.13), out: 12, bend: 74 + 14 * Math.sin(f * 0.19 + 1) } } }) },
    { who: 'child', act: 'run', from: [-13.2, -6.5], dir: [0.5, 0.9], speed: 2.5, step: 0.8, seed: 2 },
    { who: 'water', act: 'draw', at: [10.74, 7.25], yaw: 28.6, seed: 4.2 },
  ],
  /** all eight in a row, to look at: shots/people.js */
  row: (ctx) => ['basket', 'yoke', 'hoe', 'water', 'mend', 'child', 'sheaf', 'washer'].map((who, i) => { const x = 2 + i * 1.5, base = { who, seed: i * 1.7 + 0.4 };
    return { basket: { ...base, act: 'watch', at: [x, 74], yaw: 10, notice: 20, see: (f) => V(...ctx.camera(f).p.toArray()) }, yoke: { ...base, act: 'yoke', from: [x, 73], dir: [0, 1], speed: 1.1, step: 0.62, wide: 0.07 }, hoe: { ...base, act: 'hoe', at: [x, 74], yaw: 40 }, water: { ...base, act: 'draw', at: [x, 74], yaw: 30 }, mend: { ...base, act: 'mend', at: [x, 74], yaw: 5 }, child: { ...base, act: 'run', from: [x, 72], dir: [0.15, 1], speed: 2.9, step: 0.86 }, sheaf: { ...base, act: 'sheaf', from: [x, 73], dir: [0, 1], speed: 1.2, step: 0.68 }, washer: { ...base, act: 'hang', at: [x, 74], yaw: -10 } }[who]; }),
};
