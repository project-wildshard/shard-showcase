// 27.6-30.6 s: up from the roofs of the north road, and they stand all round us.
import { smooth } from '../core/rng.js';
import { VILLAGE } from '../core/sets.js';
import { GODS, lens, ROAD } from '../modules/gods/score.js';
import { lookUp } from '../modules/people/casts.js';

const up = (f) => 0.25 + 0.75 * smooth(0, 30, f);
const tilt = (f) => 9 + 4 * f / 90 + 41 * smooth(6, 56, f);
export default {
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE, {
    name: 'gods', clear: ['signpost'], near: (f) => 0.1 + 0.25 * f / 90, up, watchers: false, bare: (f) => smooth(24, 76, f),
    eyes: (f) => GODS.map((g, i) => [0.075 * smooth(52 + i * 2, 70 + i * 2, f), 1.1]), // shut, with light in the seam of the lids
  }, { name: 'people', cast: lookUp(up)() }],
  sun: { base: 'day', az: 186, el: 70 }, sky: { base: 'day', bloom: 0.08 }, near: 0.2, far: 12000, samples: 48,
  camera: { frames: lens(91, (f) => ({ p: [ROAD[0], ROAD[1] + 0.25 * (1 - smooth(0, 70, f)), ROAD[2] + 0.5 * (1 - f / 90)], up: tilt(f), side: 1.2 * Math.sin(f / 60), fov: 62 + 34 * smooth(4, 60, f) })) },
  shadow: { near: 45, far: 400, at: [0, 0, -18] },
};
