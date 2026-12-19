// 30.6-39.6 s: nine stones become the land, and the lens comes down to its north road.
import { VILLAGE } from '../core/sets.js';
import { grid } from '../modules/grid/path.js';

export default {
  modules: [...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'grid', sea: { level: -76, glow: 1.9, lit: [0.115, 0.11, 0.105], shade: [0.245, 0.33, 0.53] }, stones: true, door: [160, 224], wake: { gods: [63, 4.5], column: [100, 182], borders: [108, 138, 172], wisps: [146, 166, 186, 208] }, shadows: [0.62, 26, 269, 247] }],
  sun: 'day', sky: { base: 'day', exposure: 0.95, haze: [0.00045, 1 / 60, 60, 0.9] },
  camera: { frames: grid() }, near: 2, far: 9000, samples: 40,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
