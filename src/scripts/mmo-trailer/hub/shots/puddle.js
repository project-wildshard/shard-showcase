// 5.4-9.0 s: you look down. The puddle holds the wrong sky; it breaks into
// nine, and you drop in.
import { frames, NIGHT } from '../modules/earth/score.js';

export default {
  ...NIGHT, modules: ['earth'],
  camera: { frames: frames(72, 108) },
  samples: 160,
  lens: { aperture: 0.006, focus: (f) => (f < 92 ? 1.9 - 0.25 * Math.min(1, f / 14) : 1.65 + (f - 92) ** 2 * 0.12) },
};
