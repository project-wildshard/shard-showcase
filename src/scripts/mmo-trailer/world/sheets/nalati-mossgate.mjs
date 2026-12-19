// Nalati over the road into Mossgate, one take, and the end of the run: full
// gallop, then stillness. Film frames from 0; places are village metres (x
// east, z south, y up; 0 is road level). The stagings are
// ../page/nalati-mossgate.js.
import { slope } from '../../hub/modules/roads/layout.js';
import '../../lap/page/path.js';

const { line } = globalThis.LAP_PATH, CHANGE = 54, MID = -281.25, HERE = -286;
/** where the way runs: [z, x], going north */
const X = [[-310, 566.2], [-296, 566.6], [-286, 567.8], [-274, 569.6], [-262, 572.4], [-244, 576.5], [-200, 582]];
/** a hero's place on every frame from a to b, from his speed (metres a second of film), through HERE on the change */
const run = (speed, a, b) => {
  const z = new Map([[CHANGE, HERE]]), v = (f) => line(speed, f) / 30;
  for (let f = CHANGE + 1; f <= b; f++) z.set(f, z.get(f - 1) - (v(f - 1) + v(f)) / 2); for (let f = CHANGE - 1; f >= a; f--) z.set(f, z.get(f + 1) + (v(f + 1) + v(f)) / 2);
  return [...z].sort((p, q) => p[0] - q[0]).map(([f, at]) => [f, +line(X, at).toFixed(4), +at.toFixed(4)]);
};

export default {
  name: 'nalati-mossgate', page: 'nalati-mossgate.js', frames: 186,
  ends: { 'nalati:n': 0, 'mossgate:s': 0 },
  /** both lands come down to the kerb with their own ground, grass and flowers: so many metres past their squares (the lens may stand in it) */
  reach: { nalati: 23.3, mossgate: 23.3 },
  road: { from: [562.5, 0, -250], to: [562.5, 0, -312.5], half: 30, line: [-33, -20, -10, 0, 10, 20, 33].map((u) => [562.5, 0 * slope(Math.abs(u)), MID - u]) },
  change: { frame: CHANGE, at: [562.5, MID], tint: [1.15, 0.82, 0.5], mounted: true, step: { arc: [[-6, 0.3], [-2, 0.6], [1, 0.65], [5, 0]] } },
  heroes: [
    { zone: 'nalati', until: CHANGE + 8, jump: 28, clock: 1.42, lead: 90, reach: 23.3, way: run([[-80, 21], [24, 21], [40, 19.5], [70, 19]], -80, 80) },
    { zone: 'mossgate', frame: CHANGE, clock: [[54, 1.45], [66, 1.4], [86, 1]], lead: 60, stop: 90, hill: [-34, 200, -1.5, 0.45], reach: 23.3, way: run([[-60, 17], [54, 17], [60, 12.5], [70, 8.5], [80, 4.5], [87, 1.1], [90, 0]], -60, 200) },
  ],
  rooms: {
    nalati: [0, 185], mossgate: [14, 185], 'pine-hollow': [14, 185], cratefall: [14, 185], 'signal-dunes': [0, 185], brasscap: [0, 185], 'sky-reach': [0, 185], driftwood: [0, 60],
  },
  /** the lens goes round him once: before him in the grass, beside him over the road, behind him at the gate; then it rises and looks along all of it */
  lens: {
    soft: 5, softUp: 9, shake: [[0, 1.8], [40, 1.8], [60, 1.4], [84, 0.8], [96, 0.35], [186, 0.3]],
    az: [[0, -8], [12, -18], [26, -52], [40, -86], [50, -91], [62, -94], [72, -116], [84, -144], [94, -150], [110, -149], [132, -134], [156, -113], [179, -104], [186, -102.5]],
    back: [[0, 5], [26, 5.2], [44, 6], [58, 5.4], [70, 4.4], [82, 3.6], [94, 3.5], [104, 3.9], [126, 12], [150, 29], [179, 41], [186, 42]],
    up: [[0, 1], [24, 0.8], [36, 0.8], [54, 1.5], [70, 1.2], [94, 0.9], [104, 1], [126, 3.6], [150, 8.6], [179, 11], [186, 11.2]],
    side: [[0, 0.4], [40, 0.4], [50, 1.2], [64, 1.2], [80, 0.7], [104, 0.8], [130, 0.6], [179, -1], [186, -1]],
    // from the stop on, the tilt and the angle keep the walking hill's top under the caption (y 230 of 1080) and his feet in the picture
    pitch: [[0, -7], [30, -8], [54, -2], [70, -5], [84, -12], [94, -14], [104, -13.8], [114, -11.8], [126, -8.75], [140, -5.9], [156, -4.5], [179, -3.75], [186, -3.6]],
    roll: [[0, 3], [24, 5], [44, 2], [66, -2], [90, 0], [186, 0]], fov: [[0, 56], [40, 62], [66, 59], [80, 62], [94, 63.3], [104, 62.8], [114, 63], [126, 61.5], [140, 57.9], [156, 53.9], [179, 49.9], [186, 49.4]],
  },
};
