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

/** 30.6-42.0 s: down from the stones' own view, round to the south-west, then in over the village to its north road */
// the first frame is the last lens of the elder's shot (tmp/mmo-trailer/mt6/elder.camera.json), from the table to the land
export const grid = () => orbit(342, {
  dist: [[0, 3582], [30, 3440], [78, 2760], [132, 2160], [222, 1940], [270, 800], [300, 440], [341, 190]],
  tilt: [[0, 72.77], [30, 71.5], [78, 55], [132, 38], [222, 31], [270, 25], [300, 19], [341, 10]],
  from: [[0, 179.43], [30, 181], [78, 193], [132, 211], [222, 205], [300, 202], [341, 187]],
  x: [[0, 0], [132, 0], [341, 0]], y: [[0, 0], [132, 0], [222, 0], [341, 4]], z: [[0, 26], [78, 75], [132, 250], [222, 235], [270, 0], [300, -90], [341, -190]],
  fov: [[0, 34.05], [30, 34.05], [78, 40], [132, 47], [222, 47], [341, 50]],
});
/** 84.0-90.0 s: the whole grid, all but still */
export const card = () => orbit(180, {
  dist: [[0, 2300], [179, 2420]], tilt: [[0, 33], [179, 35]], from: [[0, 197], [179, 192]], x: [[0, 10]].concat([[179, 5]]), y: [[0, 0], [179, 0]], z: [[0, 20], [179, 20]], fov: [[0, 47], [179, 47]],
});
