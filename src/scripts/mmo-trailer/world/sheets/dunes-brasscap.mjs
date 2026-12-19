// Signal Dunes over the road into Brasscap, one take. Film frames from 0;
// places are village metres (x east, z south, y up; 0 is road level), but a
// hero's own (from, way) are his room's.
const CHANGE = 121;
export default {
  name: 'dunes-brasscap', frames: 264,
  /** the road over the gap: where it leaves one land and where it lies on the other */
  road: { from: [-562.5, 1.0, 246], to: [-562.5, -0.7, 316], half: 4.8 },
  /** the frame on which one body is the other, and where */
  change: { frame: CHANGE, at: [-562.5, 281.25] },
  heroes: [
    { zone: 'signal-dunes', until: CHANGE + 10, turn: 1.5, from: [-64, 221], over: -50, lead: 0.2, sun: [2.083, 0.253],
      way: [[-50, 221, 6], [-36, 221.5, 7], [-24, 222, 7], [-13, 226, 7], [-5, 234, 6], [0, 400]], pace: [[0, 12], [22, 24], [60, 26], [170, 24]] },
    { zone: 'brasscap', frame: CHANGE, lead: 24, from: [249.7, -45.1], speed: 13, clock: 1.75,
      jump: -4.6,
      way: [[250.5, -20], [252, 2], [253, 14], [254, 30], [257, 60], [258, 160]] },
  ],
  /** what stands in the picture, and in which frames it can be seen: [first, last], or several of them */
  rooms: {
    'signal-dunes': [[0, 150], [190, 263]], brasscap: [0, 263], 'sky-reach': [0, 245], driftwood: [[0, 120], [196, 250]],
    nalati: [[0, 120], [198, 263]], mossgate: [[0, 60], [200, 263]], 'pine-hollow': [[0, 60], [202, 263]], cratefall: [206, 263],
  },
  /** the lens: keys [frame, value]. az: the way it looks, degrees from south to the east; back, up: metres behind and over the hero's feet;
   * side: metres to its own right; pitch: degrees down; fov: upright */
  lens: {
    soft: 6, softUp: 10, shake: [[0, 0.6], [30, 1.6], [66, 1.8], [100, 1], [121, 1.6], [264, 1.4]],
    az: [[0, 100], [14, 88], [40, 62], [68, 20], [84, 34], [100, 54], [122, 22], [142, 2], [176, 4], [194, 22], [220, 152], [236, 184], [264, 190]],
    back: [[0, 4.8], [26, 4], [66, 4], [98, 5.4], [121, 4.6], [150, 5.4], [186, 5.4], [216, 5.8], [264, 6.6]], up: [[0, 2.7], [22, 3.7], [42, 3.6], [64, 1.9], [98, 3.9], [122, 2.3], [150, 2.2], [264, 2.1]],
    side: [[0, 0.6], [60, 0.8], [106, -0.8], [150, 0.7], [264, 0.9]], pitch: [[0, 7], [22, 15], [42, 14], [64, 3], [76, 4], [98, 13], [122, 4], [150, -1], [200, -2], [264, -2]],
    roll: [[0, 0], [34, -5], [62, -5], [84, 3], [104, 4], [126, -2], [150, 0], [206, -3], [236, 0]], fov: [[0, 56], [40, 66], [98, 66], [121, 68], [150, 60], [200, 62], [264, 58]],
  },
};
