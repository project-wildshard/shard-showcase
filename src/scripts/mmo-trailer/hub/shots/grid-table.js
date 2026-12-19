// The first frames of the grid shot: the nine stones on the elder's table, seen
// by the grid's own lens made 3,515.6 times smaller. modules/grid/stones.js lays
// these frames over the land. Render them before the shot `grid`; see ../../grid.
import { heightAt } from '../core/ground.js';
import { VILLAGE } from '../core/sets.js';
import { grid, SCALE } from '../modules/grid/path.js';
import { MIDDLE, TABLE_AT, TOP } from '../modules/people/score.js';

const y = heightAt(...TABLE_AT), FACE = 0.026; // the stones' upper side
const frames = grid().slice(0, 100).map(({ p, q, fov }) => ({ p: [MIDDLE[0] + p[0] / SCALE, y + TOP + FACE + p[1] / SCALE, MIDDLE[1] + p[2] / SCALE], q, fov }));
export default {
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE.map((m) => (m === 'table' ? { name: 'table', wake: 'all' } : m))],
  sun: { base: 'day', az: 112, el: 36 }, sky: { base: 'day', exposure: 0.95 }, near: 0.05,
  camera: { frames }, lens: { aperture: 0.004, focus: [MIDDLE[0], y + TOP + FACE, MIDDLE[1]] }, samples: 64,
  shadow: { near: 1.6, far: 400, at: [MIDDLE[0], y + TOP, MIDDLE[1] - 0.3] }, frames: 100,
};
