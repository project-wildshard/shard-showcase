// 77.4-81.0 s: the sky goes dark, and they open their eyes.
import { smooth } from '../core/rng.js';
import { VILLAGE } from '../core/sets.js';
import { ALL, blaze, FIX, gather, gaze, GODS, gloom, lens, lid, quake, reach, ROAD } from '../modules/gods/score.js';
import { lookUp } from '../modules/people/casts.js';

const fear = (f) => smooth(ALL - 4, ALL + 14, f);

export default {
  modules: [{ name: 'sky', clouds: false, shadow: 0 }, ...VILLAGE, {
    name: 'gods', clear: ['signpost'], near: () => 1, reach, gloom, watchers: false, aura: () => 0.3, gaze,
    eyes: (f) => GODS.map((g) => [lid(g.zone, f), blaze(g.zone, f), smooth(FIX, FIX + 4, f)]),
  }, { name: 'people', cast: gather(lookUp(() => 1, fear)()) }],
  sun: { base: 'day', az: 186, el: 70 }, sky: { base: 'day', bloom: 0.1 }, near: 0.2, far: 12000, samples: 48,
  camera: { frames: lens(109, (f) => ({ p: [ROAD[0], ROAD[1], ROAD[2] + 0.004 * f], up: 33.5 + 1.5 * f / 108 + quake(f, 1), side: quake(f, 2), roll: 1.2 * smooth(0, 108, f) + 0.5 * quake(f, 3), fov: 84 - 2 * f / 108 })) },
  shadow: { near: 45, far: 400, at: [0, 0, -18] },
};
