// The whole square from above and to the side, as the grid shot will pass it.
import { VILLAGE } from '../core/sets.js';

export default {
  modules: [...VILLAGE], sun: 'day', sky: 'day', near: 2,
  camera: { keys: [{ f: 0, p: [330, 235, -395], look: [-5, -12, 5], fov: 40 }, { f: 342, p: [300, 235, -420], look: [-5, -12, 5], fov: 40 }] },
  shadow: { near: 150, far: 420, at: [0, 0, 0] },
};
