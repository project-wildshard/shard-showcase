// Sky Reach over the road into Driftwood, one take (../../world/README.md).
import { VILLAGE } from '../core/sets.js';
import sheet from '../../world/sheets/sky-driftwood.mjs';

export default {
  frames: sheet.frames,
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'roads', ends: sheet.ends, banks: sheet.banks, near: [281.25, 562.5], calm: true, steep: true }, {
    name: 'flight', sheet, layers: '../../mt20/layers',
    rim: 0.15, spirit: { gain: 1.7 },
    grades: { 'sky-reach': { gain: 1, gamma: 0.95, sat: 1.05 }, 'sky-reach-hero': { gain: 1.15, gamma: 0.9, sat: 1.05 }, 'driftwood-hero': { gain: 1.1, gamma: 0.9, sat: 1 } },
    fill: { driftwood: [[0, 0.3], [140, 0.35], [165, 0.7]] }, bites: false, without: [271.55, 569.5], shore: { level: sheet.road.level, open: [549, 596], top: -0.56 }, marks: { level: sheet.road.level, steps: [[59, 1.5, 0], [61, 1.6, 0], [63, 1.5, 0], [66, 1.2, 0], [69, 0.9, 0], [72, 0.6, 0], [90, 0.6], ...[101, 104, 108, 111, 114, 117, 120, 124, 127, 130, 134, 137, 141].map((f) => [f, 0.5]), ...[[145, 0.7], [149, 0.9], [155, 1.15], [161, 1.25], [167, 1.1], [173, 0.8], [179, 0.6]].map(([f, k]) => [f, k, sheet.road.level, 'water'])], wind: [15, 64] },
    sea: { level: -84, glow: 0.8, lit: [0.1, 0.085, 0.07], shade: [0.22, 0.28, 0.42] },
    air: { skies: ['sky-reach', 'driftwood'], from: sheet.change.at, way: [1, 0], reach: 200, wide: 170 },
  }],
  sun: { base: 'day', az: sheet.road.sun[0], el: 36, color: [1, 0.82, 0.58], power: 5 },
  sky: { base: 'day', exposure: 0.92, zenith: [0.16, 0.28, 0.55], horizon: [0.72, 0.68, 0.7], horizonSun: [1.2, 0.9, 0.6], haze: [0.0002, 1 / 400, 80, 0.6] },
  camera: { keys: [{ f: 0, p: [0, 10, 0], look: [0, 0, 100], fov: 50 }] },
  shutter: 0.18, near: 0.1, far: 9000, samples: 32, shadow: { near: 45, far: 320 },
};
