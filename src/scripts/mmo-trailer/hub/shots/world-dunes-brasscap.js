// Signal Dunes over the road into Brasscap, one take (../../world/README.md).
import { VILLAGE } from '../core/sets.js';
import sheet from '../../world/sheets/dunes-brasscap.mjs';

export default {
  frames: sheet.frames,
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'roads', ends: sheet.ends, banks: sheet.banks, near: [-562.5, 281.25] }, {
    name: 'world', sheet, layers: '../../mt19/layers/dunes-brasscap',
    grades: { 'signal-dunes': { gain: 1.12, gamma: 0.96, sat: 1.15 }, brasscap: { gain: 1, gamma: 1, sat: 1 }, 'brasscap-hero': { gain: 1.6, gamma: 0.82, sat: 1.08 } },
    salt: { 'signal-dunes': 1 }, fill: { brasscap: [[196, 0], [212, 0.55]] }, trail: { more: [[150, 1], [170, 2], [196, 3.4]] },
    bites: false, border: { power: 0.6 },
    sea: { level: -84, glow: 0.8, lit: [0.075, 0.058, 0.05], shade: [0.2, 0.2, 0.34] },
    air: { skies: ['signal-dunes', 'brasscap'], from: sheet.change.at, way: [0, 1], reach: 200, wide: 170, storms: [{ at: [-562, -562], tint: [0.16, 0.2, 0.42], deep: 0.95, wide: 46, high: 0.9 }, { at: [30, 560], tint: [0.5, 0.46, 0.72], deep: 0.8, wide: 34, high: 0.75 }] },
  }],
  sun: { base: 'day', az: 240.6, el: 14.3, color: [1, 0.78, 0.52], power: 5 },
  sky: { base: 'day', exposure: 0.9, zenith: [0.16, 0.25, 0.5], horizon: [0.75, 0.6, 0.62], horizonSun: [1.2, 0.85, 0.55], haze: [0.0002, 1 / 400, 80, 0.6] },
  camera: { keys: [{ f: 0, p: [0, 10, 0], look: [0, 0, 100], fov: 50 }] },
  shutter: 0.24, near: 0.1, far: 9000, samples: 32, shadow: { near: 45, far: 320 },
};
