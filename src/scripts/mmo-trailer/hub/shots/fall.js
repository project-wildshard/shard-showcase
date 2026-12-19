// 9.0-13.8 s: the road's nine pieces fall past you, three panes of glass, cloud,
// the broken grid far below, and soft light.
import { eye, focus, frames } from '../modules/fall/score.js';

export default {
  modules: ['fall', { name: 'earth', tiles: { until: 34, eye } }], sun: { base: 'day', az: 66, el: 26, power: 5.4, color: [1, 0.86, 0.64] }, sky: { base: 'day', exposure: 0.69, contrast: 1.22, bloom: 0.08, bounce: [1.0, 0.95, 0.85] },
  camera: { frames: frames(144) },
  samples: 144,
  lens: { aperture: 0.0025, focus },
  shadow: { near: 0.9, far: 4, at: [0, -0.45, 0] }, // round your hands
  near: 0.03, far: 50, shutter: 0.5,
};
