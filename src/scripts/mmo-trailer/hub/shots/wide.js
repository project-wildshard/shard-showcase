// The whole square from above and to the side, as the grid shot will pass it.
import { VILLAGE } from '../core/sets.js';

export default {
  modules: [...VILLAGE], sun: { base: 'day', el: 31 }, sky: { base: 'day', exposure: 0.84, haze: [0.00045, 1 / 60, 60, 0.9] }, near: 2,
  camera: { keys: [{ f: 0, p: [318, 190, -372], look: [-10, -14, 10], fov: 40 }, { f: 342, p: [290, 190, -396], look: [-10, -14, 10], fov: 40 }] },
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
