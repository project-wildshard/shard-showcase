// The land under the fall once more, as the shot `grid` has it 15 seconds later:
// the alpha's roads between the squares, broken rock round the whole. The fall
// goes over to it from `fall-land` in its first second, far up, so that its
// first frame is still the puddle's last. Order and commands: modules/fall/make.sh.
import land from './fall-land.js';

const own = { grass: { square: true }, land: { square: true }, grid: { roads: true, wake: { line: [1e6, 1e6 + 1], lamps: 1 } } };
const modules = land.modules.map((m) => { const it = typeof m === 'string' ? { name: m } : m, more = own[it.name] ?? {}; return { ...it, ...more, ...(it.sea ? { sea: { ...it.sea, glow: 0 } } : {}) }; });
modules.splice(modules.findIndex((m) => m.name === 'grid'), 0, { name: 'roads', calm: true, steep: true, meadow: 1, lamps: 2 });

export default { ...land, modules };
