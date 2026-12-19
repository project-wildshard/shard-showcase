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
/** 30.6-42.0 s: down from the stones' own view, east past the volcano, low along the cloud's edge, then in over the village to its north road */
// the first frame is the last lens of the elder's shot (tmp/mmo-trailer/mt6/elder.camera.json), from the table to the land
export const grid = () => through(342, [
  [0, [11, 3422, 1087], [0, 0, 26], 34.05],
  [30, [10, 3262, 1140], [0, 0, 40], 34.05],
  [66, [230, 2060, 1500], [0, 0, 105], 40],
  [94, [680, 1180, 1480], [40, 0, 235], 48],
  [118, [920, 790, 1370], [90, 0, 300], 50],
  [144, [930, 520, 1200], [70, 0, 250], 50],
  [168, [740, 395, 1140], [10, 0, 170], 50],
  [192, [430, 335, 1150], [-50, 0, 110], 50],
  [216, [90, 325, 1110], [-60, 0, 50], 50],
  [240, [-230, 360, 960], [-20, 0, 10], 50],
  [264, [-310, 365, 725], [0, 0, 0], 50],
  [285, [-215, 226, 459], [0, 0, -50], 50],
  [300, [-155, 146, 296], [0, 0, -90], 50],
  [341, [-23, 37, -4], [0, 4, -190], 50],
], 9);
/** 84.0-90.0 s: low and near from the south-south-east, the land in the lower half, the sky above it left for the title; it backs away and up, slowly */
export const card = () => through(180, [
  [0, [817, 405, 1536], [303, 278, 677], 46.5],
  [179, [999, 415, 1569], [428, 278, 747], 46.5],
], 9);
