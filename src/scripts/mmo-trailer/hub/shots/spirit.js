// The look of the spirit, for checking: 0 close by day, 1 whole by day, 2 the
// crowd's bodies, 3 to 5 the same at dawn (--sun dawn --sky dawn).
import { heightAt } from '../core/ground.js';
import { VILLAGE } from '../core/sets.js';

const A = [-61, 80], y = heightAt(...A), who = ['you', 'tall', 'small', 'broad', 'child', 'old', 'strong'];
const views = [
  { p: [A[0] - 0.5, y + 1.62, A[1] + 1.15], look: [A[0] + 0.06, y + 1.5, A[1]], fov: 38 },
  { p: [A[0] - 1.6, y + 1.3, A[1] + 3.4], look: [A[0] + 0.3, y + 0.95, A[1]], fov: 40 },
  { p: [A[0] + 0.6, y + 1.9, A[1] + 7.6], look: [A[0] + 4, y + 0.8, A[1] - 2.5], fov: 44 },
];
export default {
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE, { name: 'spirit', act: 'still', yaw: -22, who, at: who.map((_, i) => [A[0] + i * 1.15, A[1] - i * 0.75]) }],
  sun: 'day', sky: 'day', near: 0.05, shutter: 0,
  camera: { keys: views.map((v, f) => ({ f, ...v, rest: true })) }, shadow: { near: 12, far: 400 },
};
