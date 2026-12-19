// The land under the fall: the same nine squares as the shot `grid`, flown by
// the fall's own lens without its shaking. No motion blur here: the shot `fall`
// lays these frames under its cloud, its panes and your hands, and moves them
// itself. Order and commands: modules/fall/make.sh.
import { VILLAGE } from '../core/sets.js';
import { wide } from '../modules/fall/score.js';

export default {
  modules: [{ name: 'sky', shadow: 0.3 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: '../../mt8/layers/fall', sea: { level: -76, glow: 1.5, air: 0, lit: [0.115, 0.11, 0.105], shade: [0.20, 0.29, 0.50] } }, 'above'],
  sun: 'day', sky: { base: 'day', exposure: 0.95, haze: [0, 1 / 60, 60, 0.9] },
  camera: { frames: [...Array(145)].map((_, f) => wide(Math.min(f, 143))) }, frames: 144, near: 8, far: 9000, samples: 24, shutter: 0,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
