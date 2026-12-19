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
/** 30.6-39.6 s: down from the stones' own view, across before the volcano and Sky Reach, up the gap beside Brasscap's towers, then in over the village to its north road */
// the first frame is the last lens of the elder's shot (tmp/mmo-trailer/mt6/elder.camera.json), from the table to the land
export const grid = () => through(270, [
  [0, [11, 3422, 1087], [0, 0, 26], 34.05],
  [26, [10, 3262, 1140], [0, 0, 40], 34.05],
  [58, [190, 2060, 1500], [0, 0, 105], 40],
  [82, [560, 1180, 1480], [30, 0, 225], 48],
  [102, [700, 790, 1390], [60, 0, 270], 50],
  [118, [560, 560, 1270], [30, 0, 220], 50],
  [134, [320, 430, 1130], [-30, 0, 150], 50],
  [150, [40, 355, 970], [-90, 0, 90], 50],
  [164, [-190, 318, 795], [-165, 0, 40], 50],
  [178, [-280, 288, 600], [-185, 0, 0], 50],
  [192, [-288, 246, 440], [-135, 0, -40], 50],
  [205, [-256, 208, 345], [-65, 0, -75], 50],
  [220, [-180, 160, 270], [-10, 0, -105], 50],
  [241, [-100, 98, 160], [0, 2, -137], 50],
  [269, [-23, 37, -4], [0, 4, -190], 50],
], 9);
/** 84.0-90.0 s: low and near from the south-south-east, the land in the lower half, the sky above it left for the title; it backs away and up, slowly */
export const card = () => through(180, [
  [0, [817, 405, 1536], [303, 278, 677], 46.5],
  [179, [999, 415, 1569], [428, 278, 747], 46.5],
], 9);
