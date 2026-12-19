// 84.0-90.0 s: the nine squares at dawn, and the light of those who left
// running out along the roads into all eight. The title stands over it.
import { VILLAGE } from '../core/sets.js';
import { card } from '../modules/grid/path.js';

export default {
  modules: [{ name: 'sky', shadow: 0.4 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'card', dawn: [0.9, 0.42], trails: true, sea: { lit: [0.26, 0.2, 0.18], shade: [0.2, 0.19, 0.34], glow: 0.7 } }],
  sun: 'dawn', sky: { base: 'dawn', haze: [0.0005, 1 / 60, 200, 0.9] },
  camera: { frames: card() }, near: 2, far: 9000, samples: 32,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
