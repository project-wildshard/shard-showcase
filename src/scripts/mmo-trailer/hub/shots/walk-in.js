// 18.6-21.0 s: down the footpath, and up over the spirit's shoulder: behind the
// last houses the land is torn off, and other worlds stand there.
import { VILLAGE } from '../core/sets.js';

export default {
  modules: [...VILLAGE, { name: 'people', cast: 'walk-in' }, { name: 'spirit', act: 'walk-in', clock: 594 }, { name: 'broken', take: '../../mt7/layers/walk-in' }], sun: 'day', sky: { base: 'day', haze: [0.0007, 1 / 60, 30, 0.9] }, near: 0.05, far: 9000,
  camera: { hand: 0.015, keys: [
    { f: 0, p: [-62.6, 2.35, 80.6], look: [-33, 4.4, 41], fov: 50 },
    { f: 36, p: [-62.2, 4.6, 82.9], look: [-31, 3.9, 38], fov: 50 },
    { f: 72, p: [-61.2, 7.7, 85.4], look: [-28, 3.2, 34], fov: 50 }] },
  shadow: { near: 40, far: 400 },
};
