// 30.6-42.0 s: nine stones become the land, and the lens comes down to its north road.
import { VILLAGE } from '../core/sets.js';
import { grid } from '../modules/grid/path.js';

export default {
  modules: [...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'grid', sea: { level: -76, glow: 1.9, lit: [0.115, 0.11, 0.105], shade: [0.245, 0.33, 0.53] }, stones: true, door: [236, 300], birds: [{ at: [-804, 930, 1245], go: [18, -9], count: 17 }, { at: [-278, 680, 1061], go: [-14, -12], count: 11 }] }],
  sun: 'day', sky: { base: 'day', exposure: 0.95, haze: [0.00045, 1 / 60, 60, 0.9] },
  camera: { frames: grid() }, near: 2, far: 9000, samples: 40,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
