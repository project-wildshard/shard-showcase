// The village over the road into Pine Hollow, one take (../../world/README.md).
// The sky, sun and haze are those of `grid`, whose flight it goes on with.
import { VILLAGE } from '../core/sets.js';
import sheet from '../../world/sheets/village-pine.mjs';

const DAY = { az: 128, el: 42, color: [1, 0.9, 0.74], power: 5 }, LATE = { az: 206, el: 17, color: [1, 0.77, 0.5], power: 5.4 }, HERS = { az: 30, el: 33, color: [1, 0.86, 0.62], power: 5 };
const AIR = { zenith: [[0.075, 0.205, 0.56], [0.10, 0.21, 0.52]], horizon: [[0.5, 0.7, 0.95], [0.80, 0.68, 0.66]], horizonSun: [[1.28, 1.14, 0.9], [1.5, 0.98, 0.56]], glow: [[1.5, 1.2, 0.76], [1.7, 1.0, 0.5]] };
const mix = (a, b, k) => (Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : a + (b - a) * k), soft = (k) => { const t = Math.max(0, Math.min(1, k)); return t * t * (3 - 2 * t); };

export default {
  /** the flight ends at noon; on the way down the sun sinks toward where the next crossing has it. In the forest it is the hunter's own */
  day(f, sun, look) { const k = soft((f - 2) / 58), to = f > 160 ? HERS : LATE; for (const n of Object.keys(DAY)) sun[n] = f > 160 ? to[n] : mix(DAY[n], LATE[n], k); for (const n of Object.keys(AIR)) look[n] = mix(...AIR[n], k); },
  frames: sheet.frames,
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE.filter((m) => m !== 'mist').map((m) => (m === 'grass' || m === 'land' ? { name: m, square: true } : m)), { name: 'roads', ends: sheet.ends, near: [0, -281.25], calm: true, meadow: 1, lamps: 2 }, {
    // what the flight's last frame has on the roads: bushes, lamp lights, the line of light
    name: 'grid', zones: [], roads: true, sea: false, wake: { line: [-1, 0], lamps: 1 },
  }, {
    name: 'world', sheet, layers: '../../mt19/layers/village-pine', air: false, bites: false, border: { power: 1 }, lamps: [[20, 1], [56, 0]], spark: { on: [[5, 0], [14, 1], [34, 1], [52, 0]] }, low: { 'pine-hollow': [[0, [0.30, 0.34, 0.5]], [34, [1, 1, 1]]] }, warm: [[2, [1, 1, 1]], [60, [1.14, 0.96, 0.78]]], rim: [[0, 0.07], [110, 0.16], [150, 0.16], [162, 0.2]],
    fill: { 'pine-hollow': [[0, 0.35], [146, 0.35], [166, 0]] }, grades: { 'pine-hollow-hero': { gain: 1.12, gamma: 1, sat: 1.12, tint: [1, 1, 1] } },
    own: { 'pine-hollow': { near: [[122, 420], [136, 120], [147, 42], [156, 15], [165, 0]], soft: 0.7, sky: [[126, 0], [154, 1]] } }, trail: { dust: [[0.42, 0.40, 0.34], [0.30, 0.27, 0.20]], more: [[0, 0.5], [179, 0.6]] },
    spirit: { glance: [[0, 0], [66, 0], [80, 0.55], [98, 0.55], [108, 0.1]], face: { smile: [[0, 0.2], [74, 0.2], [86, 0.6], [108, 0.5]] }, blinks: [70, 99] },
  }],
  sun: 'day', sky: { base: 'day', exposure: 0.95, haze: [0.00045, 1 / 60, 60, 0.9] },
  camera: { keys: [{ f: 0, p: [0, 10, 0], look: [0, 0, -100], fov: 50 }] },
  shutter: (f) => 0.5 - 0.2 * Math.max(0, Math.min(1, (f - 10) / 40)), // from the flight's own to the run's
  near: 0.1, far: 9000, samples: 32, shadow: { near: 45, far: 320 },
};
