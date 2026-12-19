// All nine squares from straight above, for the end of the fall (make.sh top).
// The lens is 9 km up, so there is next to no slant: 2,000 m of land from the
// top of the picture to the bottom, north up, the village in the middle.
import { VILLAGE } from '../core/sets.js';

const UP = 9000, h = Math.SQRT1_2, lens = { p: [0, UP, 0], q: [-h, 0, 0, h], fov: 2 * Math.atan(1000 / UP) * 180 / Math.PI };
export default {
  modules: [{ name: 'sky', shadow: 0.35 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'grid', take: 'top', sea: { air: 0 } }],
  sun: 'day', sky: { base: 'day', exposure: 0.84, haze: [0.00045, 1 / 60, UP - 900, 0.9] },
  camera: { frames: [lens, lens] }, frames: 1, near: 4000, far: 12000, samples: 64,
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
