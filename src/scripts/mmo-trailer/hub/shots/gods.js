// 27.6-30.6 s: the sun goes in over the north road, the lens goes up, and eight giants come out of the cloud.
import { smooth } from '../core/rng.js';
import { VILLAGE } from '../core/sets.js';
import { breath, gather, GODS, lens, ROAD, shown, step } from '../modules/gods/score.js';
import { lookUp } from '../modules/people/casts.js';

const up = (f) => smooth(0, 30, f), rise = (f) => smooth(4, 50, f);
const each = (fn) => (f) => GODS.map((g) => fn(g, f));
export default {
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE, {
    name: 'gods', clear: ['signpost'], watchers: false, sun: 0.22,
    near: each(step), show: each(shown), aura: each(breath), look: each((g, f) => smooth(g.on - 2, g.on + 32, f)),
    gloom: (f) => 0.19 * smooth(48, 88, f), storm: (f) => smooth(0, 60, f), shadows: (f) => [0.85 * smooth(3, 16, f) * (1 - smooth(50, 76, f)), f * 0.016],
    eyes: each((g, f) => [0.075 * smooth(g.on + 4, g.on + 14, f), 0.12]), // shut: a dark seam between the lids
  }, { name: 'people', cast: gather(lookUp(up, (f) => 0.8 * smooth(64, 80, f))()) }],
  sun: { base: 'day', az: 124, el: 42 }, sky: { base: 'day', bloom: 0.08 }, near: 0.2, far: 12000, samples: 48,
  camera: { frames: lens(91, (f) => ({ p: [ROAD[0], ROAD[1] + 0.25 * (1 - smooth(0, 70, f)), ROAD[2] + 0.5 * (1 - f / 90)], up: 9 + 22.5 * rise(f) + 2 * f / 90, side: 1.2 * Math.sin(f / 60), fov: 62 + 21 * rise(f) + f / 90 })) },
  shadow: { near: 45, far: 400, at: [0, 0, -18] },
};
