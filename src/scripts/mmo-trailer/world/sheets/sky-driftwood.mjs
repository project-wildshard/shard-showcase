// Sky Reach over the road into Driftwood, one take. Film frames from 0; places
// are village metres (x east, z south, y up; 0 is road level), the bar's are
// Driftwood's own. The stagings are ../page/sky-driftwood.js.
import { slope } from '../../hub/modules/roads/layout.js';

const CHANGE = 90, X = 281.25, Z = 562.5, EDGE = -0.56, TIDE = -0.7, SUN = [79.5, 32];
/** the hero's line through the road, for both bodies: [frame, x, y, z] */
const z = (list) => list.map(([f, x, y, at]) => [f, x, y, Z + at]);
const BAR = []; for (let x = -274; x <= -250; x += 2) BAR.push([x, EDGE * slope(x + 281.25)]); // as the strip beside the road comes down (roads/layout.js)

export default {
  name: 'sky-driftwood', page: 'sky-driftwood.js', frames: 192,
  ends: { 'driftwood:w': EDGE }, banks: { 'driftwood:w': [[-250, EDGE], [250, EDGE]], 'sky-reach:e': [[0, 0], [10, 0], [18, -2], [40, -10], [90, -24]] }, // the strip goes down to the islands' gap as a slope, where the lens looks into it
  near: { driftwood: 0.8 }, // water on flat sand: any nearer and the two fight
  road: {
    at: [X, Z], sun: SUN, tide: 0.3467, level: TIDE,
    /** the sand that is laid from the road to the island: [x, height], [x, middle], [x, half its width] */
    bar: { to: -226, high: [...BAR, [-248, -0.66], [-245, -0.84], [-240, -0.92], [-235, -0.84], [-231, -0.6], [-228, -0.4]], mid: [[-274, 9], [-250, 9], [-230, 12]], wide: [[-274, 44], [-250, 40], [-238, 22], [-228, 10]] },
  },
  change: { frame: CHANGE, at: [X, Z], tint: [1.15, 0.82, 0.5], over: [-5, 1], yaw: 92 },
  heroes: [
    { zone: 'sky-reach', until: CHANGE + 12, last: CHANGE + 12, warm: 42, leap: 8, dive: 19, board: 54,
      line: z([[-30, 221.5, 64, 68.5], [0, 229.6, 63.6, 59.6], [8, 231.9, 61.75, 57], [12, 233.5, 62.8, 55.4], [16, 235.2, 63.1, 53.6], [24, 239.4, 60.4, 49.6], [34, 246, 48.5, 42.6], [46, 255, 23, 32], [54, 260.7, 8.6, 24.6], [60, 264.4, 2.9, 19.5], [66, 267.8, 1.1, 15.8], [76, 273.5, 0.85, 11.2], [82, 277, 0.9, 9.5], [86, 279.3, 0.9, 8.9], [90, 281.6, 0, 8.6], [96, 285.2, 0, 8.4], [104, 290.4, 0, 8.4]]) },
    { zone: 'driftwood', frame: CHANGE, last: 192, land: CHANGE,
      line: z([[76, 273.5, 0.85, 11.2], [82, 277, 0.9, 9.5], [86, 279.3, 0.9, 8.9], [90, 281.6, 0, 8.6], [96, 285.2, 0, 8.4], [104, 290.4, 0, 8.4], [120, 300.6, -0.1, 8.6], [136, 310.2, -0.4, 9.1], [150, 317.2, -0.9, 9.8], [165, 322.4, -0.8, 10], [180, 325.9, -0.4, 10.1], [192, 328.4, -0.1, 10]]) },
  ],
  rooms: { 'sky-reach': [0, 191], driftwood: [0, 191], nalati: [0, 191], mossgate: [10, 191], 'pine-hollow': [0, 191], cratefall: [0, 191], 'signal-dunes': [0, 191], brasscap: [0, 191] },
  lens: {
    soft: 5, softUp: 5, shake: [[0, 0.6], [10, 1], [30, 2], [48, 3.4], [62, 2.4], [80, 1], [104, 1.6], [192, 1.4]],
    az: [[0, 316], [8, 300], [20, 226], [30, 166], [42, 154], [56, 170], [68, 182], [90, 180], [104, 168], [124, 134], [136, 140], [152, 190], [168, 240], [180, 254], [192, 256]],
    back: [[0, 4.4], [14, 3.8], [21, 3.6], [30, 2.4], [36, 2.1], [47, 2.2], [59, 4.4], [76, 5.8], [96, 5.6], [124, 4.6], [150, 4.2], [192, 3.7]], up: [[0, 1.1], [10, 1.2], [20, 1.8], [30, 1.9], [44, 1.8], [56, 1.4], [72, 1.1], [90, 0.9], [124, 1.7], [150, 1.3], [192, 1.2]],
    side: [[0, 0.5], [30, 0.2], [64, 0.5], [90, 0.4], [124, 0.8], [160, 0.3], [192, 0]], pitch: [[0, 2], [10, 6], [20, 13], [30, 31], [42, 34], [54, 18], [68, 2], [90, -3], [124, 3], [150, 0], [192, -4]],
    roll: [[0, 0], [20, -7], [40, -4], [60, 6], [84, 2], [104, -3], [124, 2], [150, -4], [172, 0]], fov: [[0, 58], [24, 68], [36, 66], [50, 67], [74, 54], [98, 53], [112, 60], [124, 62], [192, 58]],
  },
};
