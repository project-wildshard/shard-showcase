// 28.2-35.4 s: nine stones become the land, and the lens comes down to its north road.
import { VILLAGE } from '../core/sets.js';
import { grid } from '../modules/grid/path.js';

export default {
  modules: [...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'grid', sea: { level: -76, glow: 1.9, lit: [0.115, 0.11, 0.105], shade: [0.245, 0.33, 0.53] }, stones: true, door: [128, 184], wake: { gods: [50, 3.5], column: [82, 190], borders: [88, 112, 132] }, shadows: [0.62, 26, 215, 193] }],
  sun: 'day', sky: { base: 'day', exposure: 0.95, haze: [0.00045, 1 / 60, 60, 0.9] },
  camera: { frames: grid() }, near: 2, far: 9000, samples: 40,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
