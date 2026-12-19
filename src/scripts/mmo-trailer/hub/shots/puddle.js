// 5.4-9.0 s: you look down. The puddle holds the wrong sky; it breaks into
// nine, and you drop in.
import { frames, NIGHT } from '../modules/earth/score.js';

export default {
  ...NIGHT, modules: ['earth'],
  camera: { frames: frames(72, 108) },
  lens: { aperture: 0.006, focus: (f) => (f < 12 ? 1.9 : 1.65) },
};
