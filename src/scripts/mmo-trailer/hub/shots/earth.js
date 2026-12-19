// 3.0-5.4 s: a crossing on a wet night, through your own eyes.
import { focus, frames, NIGHT } from '../modules/earth/score.js';

export default {
  ...NIGHT, modules: ['earth'],
  camera: { frames: frames(0, 72) },
  samples: 224,
  lens: { aperture: 0.022, focus: (f) => focus(f / 30) },
};
