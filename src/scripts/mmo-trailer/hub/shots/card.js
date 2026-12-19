// 84.0-90.0 s: the nine squares at dawn, and the light of those who left
// running out along the roads into all eight. The title stands over it.
import { VILLAGE } from '../core/sets.js';
import { card } from '../modules/grid/path.js';

export default {
  modules: [{ name: 'sky', shadow: 0.4 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'card', dawn: [0.95, 0.4], trails: true, sea: { level: -76, lit: [0.17, 0.125, 0.11], shade: [0.115, 0.115, 0.225], glow: 0.8 } }],
  // light: three times the sky's own, or our village is black beside rooms that keep their own light
  sun: 'dawn', sky: { base: 'dawn', light: 3, exposure: 0.62, haze: [0.00035, 1 / 60, 200, 0.8] },
  camera: { frames: card() }, near: 2, far: 9000, samples: 32,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
