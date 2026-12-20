// Nalati over the road into Mossgate, one take, and the end of the run
// (../../world/README.md). A clear morning, the sun behind the lens as it
// looks west and north.
import { VILLAGE } from '../core/sets.js';
import { lines } from '../modules/world/wipe.js';
import sheet from '../../world/sheets/nalati-mossgate.mjs';

export default {
  frames: 180,
  modules: [{ name: 'sky', clouds: false, shadow: 0, shade: { dark: [[0, 0.25], [100, 0.3], [130, 0.7], [179, 0.7]], size: 42, at: [0, 0], move: [-16, 5] } }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'roads', ends: sheet.ends, near: [562.5, -281.25], closed: [[562.5, -281.25]], without: [[569.5, -271.55], [587.5, -289.85]] }, {
    name: 'world', sheet, layers: '../../mt21/layers/nalati-mossgate', bites: false, border: { power: 0.6, lead: { light: [[96, 0], [122, 0.8], [179, 1]], to: -800 } },
    fill: { mossgate: [[120, 0], [160, 1.1]] }, // he is far off by then, and must be found
    warm: [[0, [1, 1, 1]], [110, [1, 1, 1]], [179, [1.06, 1, 0.91]]],
    lines: (k) => ({ ...lines(k), own: Math.max(0, Math.min(1, (k - 4.6) / 4.4)) }), // he is small: his own colours come at once, or he is a lump of light
    trail: { dust: [[0.40, 0.37, 0.26], [0.36, 0.34, 0.27]], more: [[0, 1], [30, 1.2], [44, 0.5], [60, 0.35], [90, 0.2]] },
    grades: { mossgate: { gain: 0.88, gamma: 1.26, sat: 0.86, tint: [1.04, 0.98, 0.99] }, 'mossgate-hero': { gain: 1, gamma: 1.12, sat: 1, tint: [1.03, 1, 0.95] }, nalati: { gain: 1.06, gamma: 0.95, sat: 0.97, tint: [1.02, 1, 0.97] }, 'nalati-hero': { gain: 1.04, gamma: 1, sat: 1, tint: [1.02, 1, 0.97] } },
    air: { skies: ['nalati', 'mossgate'], from: sheet.change.at, way: [0, -1], reach: 200, wide: 170, storms: [] },
  }],
  sun: { base: 'day', az: 115, el: 25, color: [1, 0.87, 0.7], power: 4.6 },
  sky: { base: 'day', exposure: 0.95, haze: [0.0002, 1 / 400, 80, 0.6] },
  camera: { keys: [{ f: 0, p: [0, 10, 0], look: [0, 0, -100], fov: 50 }] },
  shutter: 0.3, near: 0.1, far: 9000, samples: 32, shadow: { near: 45, far: 320 },
};
