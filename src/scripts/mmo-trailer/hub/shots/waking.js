// 13.8-18.6 s: light gathers into a body in the tall grass; it looks at its
// hands, gets up and finds the lens, all in one. Begins as MT5's view of the village.
import { heightAt } from '../core/ground.js';
import { VILLAGE } from '../core/sets.js';
import { AT } from '../modules/spirit/score.js';

const y = heightAt(...AT), L = [0.776, -0.631]; // the lens looks this way, at the village
const from = (back, side, h) => [AT[0] - L[0] * back - L[1] * side, y + h, AT[1] - L[1] * back + L[0] * side];
export default {
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE, { name: 'spirit', act: 'waking' }], sun: { base: 'day', az: 66, el: 19, power: 5.6, color: [1, 0.82, 0.56] }, sky: { base: 'day', contrast: 1.22, exposure: 0.68, glow: [2.6, 1.95, 1.2], haze: [0.0013, 1 / 34, 8, 0.9] }, near: 0.03, wind: 1.5,
  camera: { hand: 0.006, keys: [
    { f: 0, p: from(2.3, -0.1, 0.62), look: from(0, -0.42, 0.74), fov: 44, rest: true },
    { f: 60, p: from(2.05, -0.08, 0.74), look: from(0, -0.42, 0.76), fov: 44 },
    { f: 82, p: from(1.85, -0.06, 0.86), look: from(0, -0.38, 0.80), fov: 44 },
    { f: 106, p: from(1.66, -0.05, 1.24), look: from(0, -0.17, 1.34), fov: 44 },
    { f: 120, p: from(1.62, -0.06, 1.42), look: from(0, -0.10, 1.43), fov: 40 },
    { f: 144, p: from(1.56, -0.06, 1.46), look: from(0, -0.09, 1.45), fov: 36, rest: true }] },
  samples: 96, lens: { aperture: 0.004, focus: [AT[0], y + 1, AT[1]] },
  shadow: { near: 14, far: 400, at: [AT[0], y, AT[1]] },
};
