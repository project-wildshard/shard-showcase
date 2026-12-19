// The spirit of the shot `walk-in`, seen by that shot's camera. As a layer:
//   render.mjs walk-in-spirit --no-sky --frames 0-107
// gives PNGs, for redoing the spirit without the village. `walk-in` itself has
// the spirit in the picture.
import walkIn from './walk-in.js';

export default { ...walkIn, modules: [...walkIn.modules.filter((m) => m.name !== 'spirit'), { name: 'spirit', act: 'walk-in', holdout: true, clock: 594 }] };
