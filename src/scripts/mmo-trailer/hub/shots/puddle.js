// 5.4-9.0 s: you look down. The puddle holds the wrong sky; it breaks into
// nine, and you drop in.
import { focus, frames, NIGHT } from '../modules/earth/score.js';

export default {
  ...NIGHT, modules: [{ name: 'earth', land: true }],
  camera: { frames: frames(72, 108) },
  samples: 160,
  lens: { aperture: 0.022, focus: (f) => focus((72 + f) / 30) },
};
