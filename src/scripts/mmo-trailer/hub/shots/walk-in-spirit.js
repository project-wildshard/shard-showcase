// The spirit of the shot `walk-in`, seen by that shot's camera. As a layer:
//   render.mjs walk-in-spirit --no-sky --frames 0-107
// gives PNGs to lay over `walk-in`. To have them in one picture instead, add
// { name: 'spirit', act: 'walk-in' } to the modules of shots/walk-in.js.
import walkIn from './walk-in.js';

export default { ...walkIn, modules: [...walkIn.modules, { name: 'spirit', act: 'walk-in', holdout: true, clock: 594 }] };
