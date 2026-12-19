// 81-84 s: dawn at the crossroads. Three dozen spirits leave by the eight roads; the
// lens goes up until their light is a star on the land.
import { VILLAGE } from '../core/sets.js';
import { CROWD } from '../modules/spirit/score.js';

const [x, z] = CROWD.lens;
export default {
  modules: [...VILLAGE, { name: 'spirit', act: 'scatter' }], sun: 'dawn', sky: 'dawn', near: 0.1,
  camera: { hand: 0.008, keys: [
    { f: 0, p: [x, 1.62, z], look: [1.2, 1.35, 0], fov: 46, rest: true },
    { f: 24, p: [x - 0.1, 1.95, z - 0.1], look: [1.0, 1.5, 0], fov: 46 },
    { f: 42, p: [x - 0.3, 9, z + 2.5], look: [0.6, 0.5, 0], fov: 47 },
    { f: 66, p: [2.5, 62, z + 16], look: [0, 0, -1], fov: 50 },
    { f: 90, p: [0.5, 150, z + 10], look: [0, 0, -2], fov: 52 }] },
  samples: 64, shutter: 0.22, shadow: { near: 40, far: 420, at: [2, 0, 0] },
};
