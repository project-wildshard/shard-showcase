// 19.8-23.4 s: along the footpath between the fields, down into the village.
import { VILLAGE } from '../core/sets.js';

export default {
  modules: [...VILLAGE, { name: 'people', cast: 'walk-in' }, { name: 'spirit', act: 'walk-in', clock: 594 }], sun: 'day', sky: { base: 'day', haze: [0.001, 1 / 50, 12, 0.92] }, near: 0.05,
  camera: { hand: 0.02, keys: [
    { f: 0, p: [-68, 3.6, 84.6], look: [-30, 2.2, 40], fov: 48 },
    { f: 108, p: [-58, 2.9, 78], look: [-20, 2.4, 25], fov: 48 }] },
  shadow: { near: 40, far: 400 },
};
