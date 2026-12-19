// Close looks at things in the village, a frame each; for checking, not for the film.
import { VILLAGE } from '../core/sets.js';

const at = [
  [[-44, 2.2, 52], [-52, 2.6, 41]], // house with firewood
  [[-21, 1.7, 20.5], [-15, 0.9, 13.5]], // the stone table
  [[3, 1.7, 13], [12, 1.6, 4]], // well
  [[-10, 1.8, 30], [-15, 2, 12]], // the green under the oak
  [[10, 1.7, -190], [-8, 1.5, -190]], // the first border's lens
  [[-60, 9, -80], [-104, 13, -108]], // windmill
  [[-222, 9, 70], [-249, 3, 92]], // the rim
  [[30, 60, 90], [0, 0, 0]], // the village from above
];
export default {
  modules: [...VILLAGE], sun: 'day', sky: 'day', shutter: 0, shadow: { near: 40, far: 400 },
  camera: { keys: at.map(([p, look], f) => ({ f, p, look, fov: 48, rest: true })) },
};
