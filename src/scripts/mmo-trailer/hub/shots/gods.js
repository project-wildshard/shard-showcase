// 27.6-30.6 s: up from the roofs of the north road, and they stand all round us.
import { smooth } from '../core/rng.js';
import { VILLAGE } from '../core/sets.js';

const eye = [0.15, 0.5, -5.2];
/** look `up` degrees, a little to one side */
const look = (up, side = 0) => { const a = up * Math.PI / 180, b = side * Math.PI / 180; return [eye[0] + 50 * Math.cos(a) * Math.sin(b), eye[1] + 50 * Math.sin(a), eye[2] - 50 * Math.cos(a) * Math.cos(b)]; };
export default {
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE, { name: 'gods', near: (f) => 0.1 + 0.2 * f / 90, up: (f) => 0.25 + 0.75 * smooth(0, 30, f) }],
  sun: { base: 'day', az: 186, el: 70 }, sky: { base: 'day', bloom: 0.08 }, near: 0.2, far: 12000, samples: 48,
  camera: { hand: 0.01, keys: [{ f: 0, p: eye, look: look(10), fov: 62 }, { f: 14, p: eye, look: look(15), fov: 66 }, { f: 52, p: eye, look: look(50), fov: 94 }, { f: 90, p: eye, look: look(54, 1), fov: 96 }] },
  shadow: { near: 45, far: 400, at: [0, 0, -18] },
};
