// Who is where, shot by shot. Places in metres (README, "Places"); yaw 0 looks
// south, 90 east. Frames are the shot's own.
import { V } from './body.js';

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
