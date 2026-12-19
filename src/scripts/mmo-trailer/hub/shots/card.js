// 84.0-90.0 s: the broken world at dawn, under the sky its title stands in. The
// light of those who left runs out from the village into all eight zones.
import { VILLAGE } from '../core/sets.js';
import { card } from '../modules/grid/path.js';

export default {
  modules: [{ name: 'sky', shadow: 0.4, cover: 0 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'card', dawn: [0.5, 0.6], glow: 0.35, trails: { from: 230, speed: 7, pale: [1.0, 0.5, 0.16], power: 0.8, hot: 1.8 }, wake: { column: [-20, 400], high: 330 }, sea: { level: -40, foot: [10, -22], warm: 0.34, lit: [0.17, 0.125, 0.11], shade: [0.115, 0.115, 0.225], glow: 0.35 } }],
  // light: four times the sky's own, or our village is black beside rooms that keep their own light
  // the top of the sky is darker than at the crossroads, for the letters
  sun: 'dawn', sky: { base: 'dawn', light: 4, exposure: 0.8, zenith: [0, 0.045, 0.3], horizon: [0.56, 0.35, 0.36], haze: [0.00025, 1 / 60, 400, 0.8] },
  camera: { frames: card() }, near: 2, far: 9000, samples: 32,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
