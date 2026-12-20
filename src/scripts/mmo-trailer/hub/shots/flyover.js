// The 25 s flight over the whole world (../../flyover/README.md).
// --hide recorded: stand-ins from the top views, to find a path without recording;
// --hide full: the quick recording of every tenth frame.
import { flight, FRAMES } from '../../flyover/path.js';
import { VILLAGE } from '../core/sets.js';
import { ZONES } from '../modules/grid/zones.js';

// what hung unseen over Cratefall was the glow of its searchlights, and this recording keeps that out of the distances
ZONES.find((z) => z.zone === 'cratefall').ghost = false;

const { hide } = await (await fetch('/__hub/job')).json(), without = (k) => hide?.includes(k);
export default {
  modules: [{ name: 'sky', shadow: 0.45, cover: 0.4 }, ...VILLAGE.filter((m) => m !== 'mist'), { name: 'roads', calm: true, steep: true, meadow: 1, lamps: 2 },
    { name: 'grid', take: '../../flyover/layers/' + (without('full') ? 'draft' : 'fly'), relief: without('recorded') && 'all', roads: true, wake: { column: [-60, 2000], high: 460 }, sea: { level: -72, glow: 0 }, birds: [] }, 'flyover'],
  sun: 'day', sky: { base: 'day', exposure: 0.9, haze: [0.0004, 1 / 60, 60, 0.9] },
  camera: { frames: flight() }, frames: FRAMES, near: 1.5, far: 9000, samples: 32, shutter: 0.42,
  shadow: { near: 150, far: 420 },
};
