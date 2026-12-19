// The flight, 750 frames at 30 a second, in village metres (x east, z south, y
// up). One spiral, always round to the right: high in the north-north-east in
// the morning, down to the road between Pine Hollow and Mossgate, south between
// the village and Nalati's cliffs, over Driftwood's sea, west between Sky
// Reach's islands, along Brasscap's canyon into the low sun, and round over the
// cloud until the whole world lies there again, from the west, in the evening.
import { Matrix4, Quaternion, Vector3 } from 'three';

export const FRAMES = 750;
const D = Math.PI / 180;

/** where the lens is: frame, x, y, z */
export const WAY = [
  // down out of the morning, round the corner of Mossgate onto the road between its peaks and the giant trees
  [-30, 1215, 770, -1440], [0, 1070, 700, -1335], [24, 940, 615, -1240], [50, 760, 490, -1115], [74, 560, 385, -962], [94, 390, 287, -818], [110, 290, 175, -700], [126, 274, 84, -572], [142, 278, 42, -430],
  // over the roundabout, past the village's beam, and back to the next one
  [158, 271, 33, -305], [176, 222, 34, -182], [194, 138, 31, -80], [212, 88, 27, 18], [230, 112, 26, 112], [246, 180, 25, 195], [262, 262, 25, 268],
  // the sea, round the lighthouse; between the islands
  [280, 362, 25, 314], [298, 450, 22, 354], [314, 492, 22, 416], [332, 480, 31, 506], [350, 415, 50, 572], [370, 312, 73, 594], [392, 190, 92, 582], [420, 45, 107, 560], [448, -95, 98, 546], [474, -232, 82, 540],
  // the canyon and the town, north over the Dunes, round the great tower, low over Cratefall
  [496, -350, 44, 490], [518, -480, 42, 440], [538, -552, 52, 330], [558, -556, 62, 190], [578, -528, 80, 20], [596, -506, 92, -130], [612, -512, 90, -255], [630, -575, 76, -385], [648, -640, 74, -510],
  // up and back, until all nine are in the picture
  [664, -712, 104, -625], [682, -845, 195, -755], [700, -1030, 305, -890], [716, -1180, 375, -1005], [730, -1270, 408, -1072], [749, -1318, 425, -1110], [790, -1330, 430, -1120],
];
/** which way it looks: frame, degrees clockwise from north, degrees down */
export const LOOK = [
  [-30, 219, 21], [0, 219, 22], [24, 219, 23], [50, 218, 24], [74, 214, 23], [94, 207, 20], [110, 200, 17], [126, 192, 12], [142, 190, 8], [158, 198, 6], [176, 217, 6], [194, 224, 7], [212, 206, 6], [230, 174, 5], [246, 149, 4], [262, 137, 4],
  [280, 137, 3], [298, 152, 2], [314, 174, 2], [332, 198, 2], [350, 230, 3], [370, 254, 2], [392, 264, 2], [420, 262, 1], [448, 259, 3], [474, 257, 5], [496, 263, 4], [518, 284, 3], [538, 320, 4], [558, 354, 3], [578, 379, 1], [596, 397, 1], [612, 397, 6],
  [630, 388, 11], [648, 396, 13], [664, 416, 14], [682, 445, 14], [700, 470, 14], [716, 484, 14], [730, 489, 14], [749, 490.5, 13.8], [790, 491, 13.7],
];
export const FOV = [[-30, 52], [0, 52], [60, 52], [142, 58], [664, 58], [716, 51], [749, 50], [790, 50]];

/** through uneven keys: the slope at a key is the one its neighbours ask for; `flat`: never past a key */
function line(keys, k = 1, flat = false) {
  const n = keys.length, x = keys.map((q) => q[0]), y = keys.map((q) => q[k]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  for (let i = 0; i < n; i++) {
    if (i === 0 || i === n - 1) { m.push(d[Math.min(i, n - 2)]); continue; } const a = x[i] - x[i - 1], b = x[i + 1] - x[i];
    if (flat) { const p = 2 * b + a, q = b + 2 * a; m.push(d[i - 1] * d[i] <= 0 ? 0 : (p + q) / (p / d[i - 1] + q / d[i])); } else m.push((d[i - 1] * b + d[i] * a) / (a + b));
  }
  return (f) => {
    if (f <= x[0]) return y[0] + m[0] * (f - x[0]); if (f >= x[n - 1]) return y[n - 1] + m[n - 1] * (f - x[n - 1]);
    let i = 0; while (f > x[i + 1]) i++; const h = x[i + 1] - x[i], t = (f - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
/** a weighted mean over +-r frames takes out what is left of the corners */
const soft = (fn, r) => { const memo = new Map(); return (f) => { if (memo.has(f)) return memo.get(f); let s = 0, w = 0; for (let i = -r; i <= r; i++) { const k = 1 + Math.cos(i / (r + 1) * Math.PI); s += k * fn(f + i); w += k; } memo.set(f, s / w); return s / w; }; };

export function flight() {
  const x = soft(line(WAY, 1), 15), y = soft(line(WAY, 2, true), 15), z = soft(line(WAY, 3), 15), az = soft(line(LOOK, 1), 17), down = soft(line(LOOK, 2, true), 17), fov = soft(line(FOV, 1, true), 20);
  // it leans into a turn, as much as it turns: on the way it goes when low, on the way it looks when high over the cloud
  const turn = (f) => { const a = [x(f) - x(f - 1), z(f) - z(f - 1)], b = [x(f + 1) - x(f), z(f + 1) - z(f)], way = Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) / D * 30, look = (az(f + 1) - az(f - 1)) * 15; return 0.55 * Math.max(-60, Math.min(60, way)) + 0.45 * look; };
  const bank = soft((f) => 24 * Math.tanh(turn(f) / 58), 14);
  return Array.from({ length: FRAMES }, (_, f) => {
    const q = new Quaternion().setFromRotationMatrix(new Matrix4().makeRotationY(-az(f) * D)).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -down(f) * D)).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -bank(f) * D));
    return { p: [x(f), y(f), z(f)].map((v) => +v.toFixed(4)), q: q.toArray().map((v) => +v.toFixed(7)), fov: +fov(f).toFixed(4), bank: +bank(f).toFixed(2), az: +az(f).toFixed(2) };
  });
}
