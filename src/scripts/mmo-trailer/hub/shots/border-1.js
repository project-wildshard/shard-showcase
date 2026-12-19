// The village side of the first border. The lens is the take's own:
//   lap/border.mjs border-1 --near
// renders this with --camera <the take's camera-border.json>, as a picture and
// as depth. Alone it uses the keys below, a stand still beside the wall.
import { VILLAGE } from '../core/sets.js';
import sheet from '../../lap/borders/border-1.json';

const { edge, speed } = sheet.takes.hunter;
export default {
  modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE, { name: 'wall', at: [edge.at[0], edge.at[2]], way: edge.dir, hit: sheet.hit, speed }],
  sun: 'day', sky: 'day', near: 0.1, shutter: sheet.shutter, shadow: { near: 32, far: 400 },
  camera: { keys: [{ f: 0, p: [6, 0.9, -215], look: [0, 0.9, -222], fov: 32 }] },
};
