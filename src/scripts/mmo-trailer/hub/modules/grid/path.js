// The two lenses over the grid, frame by frame, in village space; the recorder
// flies the same ones through the rooms. An orbit round a point that moves:
// dist, tilt (degrees above the horizon), from (the side the lens is on, degrees
// clockwise from north).
import { Matrix4, Quaternion, Vector3 } from 'three';

/** 1 m on the elder's table is this many metres of land */
export const SCALE = 562.5 / 0.16;
const D = Math.PI / 180;

/** a smooth line through uneven keys, monotone between them: it never swings past one */
function line(keys) {
  const n = keys.length, x = keys.map((k) => k[0]), y = keys.map((k) => k[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (() => { const a = x[i] - x[i - 1], b = x[i + 1] - x[i], p = 2 * b + a, q = b + 2 * a; return (p + q) / (p / d[i - 1] + q / d[i]); })());
  return (f) => {
    if (f <= x[0]) return y[0] + m[0] * (f - x[0]); if (f >= x[n - 1]) return y[n - 1] + m[n - 1] * (f - x[n - 1]);
    let i = 0; while (f > x[i + 1]) i++; const h = x[i + 1] - x[i], t = (f - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
/** evens out what is left of the corners: a weighted mean over +-r frames */
const soft = (fn, r) => (f) => { let s = 0, w = 0; for (let i = -r; i <= r; i++) { const k = 1 + Math.cos(i / (r + 1) * Math.PI); s += k * fn(f + i); w += k; } return s / w; };

export function orbit(count, { x, y, z, dist, tilt, from, fov, r = 9 }) {
  const k = Object.fromEntries(Object.entries({ x, y, z, tilt, from, fov }).map(([n, v]) => [n, soft(line(v), r)])), log = soft(line(dist.map(([f, v]) => [f, Math.log(v)])), r);
  return Array.from({ length: count }, (_, f) => {
    const T = new Vector3(k.x(f), k.y(f), k.z(f)), E = k.tilt(f) * D, A = k.from(f) * D, d = Math.exp(log(f));
    const p = new Vector3(Math.sin(A) * Math.cos(E), Math.sin(E), -Math.cos(A) * Math.cos(E)).multiplyScalar(d).add(T);
    return { p: p.toArray(), q: new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(p, T, new Vector3(0, 1, 0))).toArray(), fov: k.fov(f) };
  });
}

/** the same orbit, its keys given as places: frame, where the lens is, what it looks at, fov */
function through(count, keys, r) {
  const o = { dist: [], tilt: [], from: [], x: [], y: [], z: [], fov: [] };
  for (const [f, p, at, fov] of keys) {
    const v = new Vector3(...p).sub(new Vector3(...at)), d = v.length();
    o.dist.push([f, d]); o.tilt.push([f, Math.asin(v.y / d) / D]); o.from.push([f, (Math.atan2(v.x, -v.z) / D + 360) % 360]); o.x.push([f, at[0]]); o.y.push([f, at[1]]); o.z.push([f, at[2]]); o.fov.push([f, fov]);
  }
  return orbit(count, { ...o, r });
}
/** 28.2-35.4 s: down from the stones' own view, round to the south-east, and in between the volcano and Sky Reach, where nothing tall hides the village; over it to its north road */
// the first frame is the last lens of the elder's shot (tmp/mmo-trailer/mt6/elder.camera.json), from the table to the land
export const grid = () => through(216, [
  [0, [11, 3422, 1087], [0, 0, 26], 34.05],
  [20, [10, 3262, 1140], [0, 0, 40], 34.05],
  [46, [240, 2420, 1720], [0, 0, -85], 40],
  [70, [560, 1480, 1720], [40, 0, -50], 46],
  [92, [790, 980, 1460], [50, 0, 0], 50],
  [112, [780, 640, 1070], [30, 0, -50], 50],
  [132, [610, 415, 715], [0, 20, -90], 50],
  [150, [430, 275, 475], [0, 20, -90], 50],
  [168, [265, 170, 290], [0, 5, -95], 50],
  [186, [110, 100, 150], [0, 0, -125], 50],
  [202, [15, 60, 55], [0, 3, -160], 50],
  [215, [-23, 37, -4], [0, 4, -190], 50],
], 9);
/** 84.0-90.0 s: low and near from the south-south-east, the land in the lower half, the sky above it left for the title. It goes a little way
 * round the land and back from it, slower and slower, and all but stands for the last second: where it ends is where the words were set */
const END = { p: [999, 415, 1569], at: [428, 278, 747] }, ROUND = 4.5, BACK = 0.97;
export const card = () => through(180, [0, 30, 60, 90, 120, 150, 179].map((f) => {
  const t = 1 - (1 - f / 179) ** 2.6, a = -ROUND * (1 - t) * D, k = BACK + (1 - BACK) * t, v = END.p.map((x, i) => x - END.at[i]);
  const x = v[0] * Math.cos(a) - v[2] * Math.sin(a), z = v[0] * Math.sin(a) + v[2] * Math.cos(a);
  return [f, [END.at[0] + x * k, END.at[1] + v[1] * k, END.at[2] + z * k], END.at, 46.5];
}), 9);
