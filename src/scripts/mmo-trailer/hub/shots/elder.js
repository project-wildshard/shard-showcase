// 23.4-27.6 s: at the stone table the elder looks at you, and wakes the nine stones.
import { heightAt } from '../core/ground.js';
import { VILLAGE } from '../core/sets.js';
import { focus, LENS, MIDDLE, TABLE_AT, TOP } from '../modules/people/score.js';

const y = heightAt(...TABLE_AT);
export default {
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE.map((m) => (m === 'table' ? { name: 'table', wake: true } : m)), { name: 'people', elder: true, cast: 'green' }],
  sun: { base: 'day', az: 112, el: 36 }, sky: { base: 'day', exposure: 0.95 }, near: 0.05,
  camera: { hand: 0.004, keys: LENS.map(({ f, p, look, fov }) => ({ f, p: [p[0], p[1] + y, p[2]], look: [look[0], look[1] + y, look[2]], fov })) },
  lens: { aperture: 0.005, focus }, samples: 96,
  shadow: { near: 1.6, far: 400, at: [MIDDLE[0], y + TOP, MIDDLE[1] - 0.3] },
};
