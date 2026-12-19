// Signal Dunes over the road into Brasscap, one take. Film frames from 0;
// places are village metres (x east, z south, y up; 0 is road level), but a
// hero's own (from, way) are his room's.
import { GAP, slope } from '../../hub/modules/roads/layout.js';

const CHANGE = 134, X = -562.5, MID = 281.25, ENDS = { 'signal-dunes:s': 0.9, 'brasscap:n': -0.95 };
const LINE = []; for (const z of [-GAP - 3, -GAP, -27, -23, -19, -15, -10, 10, 15, 19, 23, 27, GAP, GAP + 4]) LINE.push([X, (z < 0 ? ENDS['signal-dunes:s'] : ENDS['brasscap:n']) * slope(Math.abs(z)), MID + z]);

export default {
  name: 'dunes-brasscap', frames: 256,
  /** the ground between the two lands (../../hub/modules/roads): how high each comes to it, and the same line as a solid for both games */
  ends: ENDS,
  /** the ridge of sand beside the Dunes' gate, as the room has it: [metres along the side, height] */
  banks: { 'signal-dunes:s': [[6.25, 0.8], [7, 1.1], [8, 1.58], [9, 2.15], [10, 2.6], [11, 2.68], [12, 2.45], [13, 2.05], [14, 1.7], [15, 1.4], [16, 1.18], [18, 0.8], [20, 0.76]] },
  road: { from: [X, ENDS['signal-dunes:s'], 250], to: [X, ENDS['brasscap:n'], 312.5], half: 30, line: LINE },
  /** the frame on which one body is the other, and where: on the road's yellow line */
  change: { frame: CHANGE, at: [X, MID], tint: [1.15, 0.82, 0.5], step: { left: 133, frames: 8.6, off: [-0.06, 0, -0.2] }, lift: 0.7 },
  heroes: [
    { zone: 'signal-dunes', until: CHANGE + 8, turn: 1.5, from: [-64, 221], over: -50, lead: 0.2, sun: [2.083, 0.253],
      way: [[-50, 221, 6], [-36, 221.5, 7], [-24, 222, 7], [-13, 226, 7], [-5, 234, 6], [0, 400]], rise: 249, pace: [[0, 12], [22, 24], [60, 26], [82, 24], [106, 18], [170, 18]] },
    { zone: 'brasscap', frame: CHANGE, lead: 24, from: [249.7, -45.1], speed: 13, clock: 1.75,
      jump: -4.6,
      way: [[250.5, -20], [252, 2], [253, 14], [254, 30], [257, 60], [258, 160]] },
  ],
  /** what stands in the picture, and in which frames it can be seen: [first, last], or several of them */
  rooms: {
    'signal-dunes': [[0, 165], [184, 255]], brasscap: [0, 255], 'sky-reach': [0, 255], driftwood: [[0, 150], [186, 255]],
    nalati: [[0, 150], [190, 255]], mossgate: [[0, 60], [100, 145], [190, 255]], 'pine-hollow': [[0, 60], [194, 255]], cratefall: [194, 255],
  },
  /** the lens: keys [frame, value]. az: the way it looks, degrees from south to the east; back, up: metres behind and over the hero's feet;
   * side: metres to its own right; pitch: degrees down; fov: upright */
  lens: {
    soft: 6, softUp: 10, shake: [[0, 0.6], [30, 1.6], [66, 1.8], [100, 1], [121, 1.6], [264, 1.4]],
    az: [[0, 100], [14, 88], [40, 62], [66, 24], [82, 42], [104, 78], [130, 80], [152, 26], [168, 4], [186, 6], [216, 150], [241, 146]],
    back: [[0, 4.8], [26, 4], [66, 4], [100, 4.6], [134, 4.2], [160, 4.4], [186, 4.6], [216, 4.4], [241, 4]], up: [[0, 2.7], [22, 3.7], [42, 3.6], [64, 1.9], [92, 2.6], [128, 1.7], [160, 1.8], [218, 1.5], [264, 1.4]],
    side: [[0, 0.6], [60, 0.8], [104, 0.9], [134, 0.8], [164, 0.7], [280, 0.9]], pitch: [[0, 7], [22, 15], [42, 14], [58, 7], [67, 12], [78, 5], [92, 5], [128, 0], [164, -3], [214, -3], [264, -4]],
    roll: [[0, 0], [34, -5], [62, -5], [84, 2], [104, 3], [134, 2], [158, -3], [174, 0], [202, -4], [224, 0]], fov: [[0, 56], [40, 66], [104, 62], [134, 64], [164, 60], [202, 64], [264, 58]],
  },
};
