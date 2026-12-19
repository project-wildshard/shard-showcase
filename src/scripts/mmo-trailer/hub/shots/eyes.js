// 77.4-81.0 s: the sky goes dark, and they open their eyes.
import { smooth } from '../core/rng.js';
import { VILLAGE } from '../core/sets.js';
import { ALL, blaze, FIX, GODS, gloom, lid } from '../modules/gods/score.js';

const eye = [0.15, 0.5, -5.2];
const look = (up, side = 0) => { const a = up * Math.PI / 180, b = side * Math.PI / 180; return [eye[0] + 50 * Math.cos(a) * Math.sin(b), eye[1] + 50 * Math.sin(a), eye[2] - 50 * Math.cos(a) * Math.cos(b)]; };
export default {
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE, { name: 'gods', near: (f) => 0.8 + 0.2 * f / 108, gloom, fear: (f) => smooth(ALL - 4, ALL + 14, f), eyes: (f) => GODS.map((g) => [lid(g.zone, f), blaze(g.zone, f), smooth(FIX, FIX + 4, f)]) }],
  sun: { base: 'day', az: 186, el: 70 }, sky: { base: 'day', bloom: 0.1 }, near: 0.2, far: 12000, samples: 48,
  camera: { hand: 0.01, keys: [{ f: 0, p: eye, look: look(51), fov: 97 }, { f: 108, p: eye, look: look(54), fov: 92 }] },
  shadow: { near: 45, far: 400, at: [0, 0, -18] },
};
