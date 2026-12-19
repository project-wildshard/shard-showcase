// The light of the day that passes in 25 seconds, for what we draw ourselves:
// morning from the east, round through the south, to a low sun in the west.
import { sunVector } from '../hub/core/sky.js';

const lerp = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t);
/** between keys { f, ... }, every number of them, softly */
export function between(keys, f) {
  let i = 0; while (i < keys.length - 2 && f > keys[i + 1].f) i++; const a = keys[i], b = keys[i + 1], u = Math.max(0, Math.min(1, (f - a.f) / (b.f - a.f))), t = u * u * (3 - 2 * u) * 0.5 + u * 0.5;
  return Object.fromEntries(Object.keys(a).map((k) => [k, lerp(a[k], b[k], t)]));
}

const MORNING = { zenith: [0.055, 0.17, 0.52], horizon: [0.42, 0.57, 0.83], horizonSun: [1.35, 1.08, 0.78], glow: [1.5, 1.15, 0.7], below: [0.5, 0.62, 0.84], light: 0.74, bounce: [0.34, 0.33, 0.18], colour: [1, 0.86, 0.66], power: 5, seaLit: [0.15, 0.128, 0.105], seaShade: [0.19, 0.275, 0.48], cloud: [1, 0.97, 0.92], haze: 0.0003, lamps: 0.15, glass: 0 };
const NOON = { zenith: [0.07, 0.2, 0.56], horizon: [0.5, 0.69, 0.93], horizonSun: [1.2, 1.08, 0.88], glow: [1.4, 1.15, 0.75], below: [0.6, 0.72, 0.88], light: 0.72, bounce: [0.34, 0.34, 0.17], colour: [1, 0.91, 0.76], power: 5, seaLit: [0.115, 0.11, 0.105], seaShade: [0.245, 0.33, 0.53], cloud: [1, 1, 1], haze: 0.0004, lamps: 0.1, glass: 0 };
const LATE = { zenith: [0.085, 0.175, 0.46], horizon: [0.68, 0.58, 0.62], horizonSun: [1.7, 0.98, 0.5], glow: [1.9, 1.05, 0.46], below: [0.6, 0.5, 0.56], light: 0.66, bounce: [0.32, 0.25, 0.14], colour: [1, 0.7, 0.4], power: 4.9, seaLit: [0.16, 0.12, 0.09], seaShade: [0.22, 0.225, 0.38], cloud: [1.08, 0.84, 0.66], haze: 0.00036, lamps: 0.7, glass: 0.5 };
const SUNSET = { zenith: [0.06, 0.07, 0.27], horizon: [0.56, 0.35, 0.33], horizonSun: [1.75, 0.78, 0.32], glow: [1.9, 0.82, 0.3], below: [0.36, 0.25, 0.34], light: 0.95, bounce: [0.3, 0.2, 0.13], colour: [1, 0.6, 0.3], power: 5, seaLit: [0.21, 0.125, 0.085], seaShade: [0.085, 0.095, 0.24], cloud: [1.1, 0.64, 0.5], haze: 0.00016, lamps: 2.6, glass: 5 };

const KEYS = [{ f: 0, az: 93, el: 27, ...MORNING }, { f: 150, az: 120, el: 38, ...MORNING }, { f: 290, az: 165, el: 44, ...NOON }, { f: 400, az: 208, el: 32, ...NOON }, { f: 500, az: 236, el: 17, ...LATE }, { f: 590, az: 242, el: 12, ...LATE }, { f: 680, az: 248, el: 12, ...SUNSET }, { f: 780, az: 250, el: 11, ...SUNSET }];
export function day(f) { const d = between(KEYS, f); d.dir = sunVector(d); return d; }
