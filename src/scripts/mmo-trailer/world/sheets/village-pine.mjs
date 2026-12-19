// The village over the road into Pine Hollow, one take: our spirit leaves the
// last houses at a run and is the hunter under the giant trees. It begins in
// the last motion of the flight over the map (hub shot `grid`), so there is no
// cut before it. Frames from 0; village metres (x east, z south, y up).
import { heightAt } from '../../hub/core/ground.js';
import { GAP, slope } from '../../hub/modules/roads/layout.js';

const CHANGE = 108, MID = -281.25, ENDS = { 'pine-hollow:s': 0.1, 'village:n': 0.06 };
const LINE = []; for (const z of [-GAP - 3, -GAP, -27, -23, -19, -15, -10, 10, 15, 19, 23, 27, GAP, GAP + 4]) LINE.push([0, (z < 0 ? ENDS['pine-hollow:s'] : ENDS['village:n']) * slope(Math.abs(z)), MID + z]);
/** one line for both bodies: she is the spirit, gone on */
const RUN = { x: [[0, 0.6], [60, 0], [108, 0], [140, 0.3], [166, 1.2], [179, 1.4]], z: [[0, -226.5], [60, -255.2], [108, MID], [150, -310], [166, -316.9], [179, -318.4]] };

export default {
  name: 'village-pine', frames: 180,
  ends: ENDS,
  road: { from: [0, 0, -250], to: [0, 0, -312.5], half: 30, line: LINE },
  change: { frame: CHANGE, at: [0, MID], tint: [1.15, 0.82, 0.5], step: { left: 108, frames: 9.3, lean: 0.14 } },
  /** the ground a drawn hero runs on */
  ground: (x, z) => { const k = Math.max(0, Math.min(1, (-244 - z) / 6)); return heightAt(x, z) * (1 - k) + ENDS['village:n'] * slope(Math.min(GAP, Math.abs(z - MID))) * k; },
  heroes: [
    { zone: 'village', spirit: true, run: RUN },
    { zone: 'pine-hollow', frame: CHANGE, run: RUN, clock: [[0, 1.35], [150, 1.35], [166, 1.05]], stalk: 152, bow: 146 },
  ],
  rooms: { 'pine-hollow': [0, 179], cratefall: [0, 179], mossgate: [[0, 70], [140, 179]], 'signal-dunes': [52, 150], brasscap: [64, 140] },
  lens: {
    /** the flight it takes over: where that lens stood on the frame before 0, and how it moved from one frame to the next */
    fly: { until: 54, p: [-23.0829, 37.0538, -4.182], v: [-2.4952, -1.5777, -4.6132], az: [172.918, -0.836], pitch: [10.009, -0.381], roll: [0, 0], fov: [50, 0] },
    soft: 6, softUp: 10, shake: [[0, 0], [40, 0.3], [60, 1.2], [108, 1.1], [179, 1.3]],
    az: [[0, 180], [54, 186], [80, 250], [104, 284], [122, 277], [150, 196], [179, 166]],
    back: [[0, 4.6], [54, 4.4], [84, 3.5], [108, 3.6], [148, 3.6], [179, 3.4]], up: [[0, 1.1], [54, 1.1], [84, 1.35], [108, 1.5], [148, 0.9], [179, 0.55]],
    side: [[0, 0.8], [54, 0.9], [104, 0.6], [148, 0.9], [179, 1]], pitch: [[0, 3], [54, 3], [84, 2], [112, 0], [140, -8], [158, -16], [179, -26]],
    roll: [[0, 0], [54, 2], [80, 4], [108, 1], [130, -4], [160, 0]], fov: [[0, 60], [54, 62], [108, 62], [148, 66], [179, 74]],
  },
};
