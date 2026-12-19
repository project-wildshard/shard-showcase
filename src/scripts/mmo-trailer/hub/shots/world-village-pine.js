// The village over the road into Pine Hollow, one take (../../world/README.md).
// The sky, sun and haze are those of `grid`, whose flight it goes on with.
import { VILLAGE } from '../core/sets.js';
import sheet from '../../world/sheets/village-pine.mjs';

export default {
  frames: sheet.frames,
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'roads', ends: sheet.ends, near: [0, -281.25], calm: true, meadow: 1 }, {
    // what the flight's last frame has on the roads: bushes, lamp lights, the line of light
    name: 'grid', zones: [], roads: true, sea: false, wake: { line: [-1, 0], lamps: 1 },
  }, {
    name: 'world', sheet, layers: '../../mt19/layers/village-pine', air: false, bites: false, border: { power: 1 },
    fill: { 'pine-hollow': [[0, 0.35]] }, trail: { dust: [[0.42, 0.40, 0.34], [0.30, 0.27, 0.20]], more: [[0, 0.5], [179, 0.6]] },
    spirit: { glance: [[0, 0], [66, 0], [80, 0.55], [98, 0.55], [108, 0.1]], face: { smile: [[0, 0.2], [74, 0.2], [86, 0.6], [108, 0.5]] }, blinks: [70, 99] },
  }],
  sun: 'day', sky: { base: 'day', exposure: 0.95, haze: [0.00045, 1 / 60, 60, 0.9] },
  camera: { keys: [{ f: 0, p: [0, 10, 0], look: [0, 0, -100], fov: 50 }] },
  shutter: 0.3, near: 0.1, far: 9000, samples: 32, shadow: { near: 45, far: 320 },
};
