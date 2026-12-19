// The lens of a shot, from where its heroes went (record.mjs <sheet> path) and
// the sheet's keys. Village metres.
import '../lap/page/path.js';

const { line } = globalThis.LAP_PATH, D = Math.PI / 180;
const at = (k, f) => line(k ?? 0, f);

/** one traveller out of the sheet's heroes: his feet on every film frame */
export function walk(sheet, paths) {
  const out = []; for (let f = 0; f < sheet.frames; f++) { const i = sheet.heroes.findIndex((h, k) => k === sheet.heroes.length - 1 || f < sheet.heroes[k + 1].frame); out.push(paths[i][f]); }
  // the two bodies are never quite in one place on the frame of the change: the step is spread over the frames after it
  const C = sheet.change.frame, d = paths[0][C].map((v, k) => v - paths[1][C][k]); for (let f = C; f < C + 9; f++) { const t = (f - C) / 9, w = 1 - t * t * (3 - 2 * t); out[f] = out[f].map((v, k) => v + d[k] * w); }
  return out;
}
/** a weighted mean over +- r frames; past an end the path goes straight on */
function smooth(list, r) {
  const n = list.length, get = (i) => (i < 0 ? list[0].map((v, k) => v + (list[1][k] - v) * i) : i >= n ? list[n - 1].map((v, k) => v + (v - list[n - 2][k]) * (i - n + 1)) : list[i]);
  return list.map((_, i) => { let w = 0; const s = [0, 0, 0]; for (let j = -r; j <= r; j++) { const c = 1 + Math.cos(j / (r + 1) * Math.PI), p = get(i + j); w += c; p.forEach((v, k) => { s[k] += v * c; }); } return s.map((v) => v / w); });
}
export function lens(sheet, paths) {
  const L = sheet.lens, way = walk(sheet, paths), flat = smooth(way, L.soft ?? 5), high = smooth(way, L.softUp ?? 9);
  const noise = (f, s) => Math.sin(f * 0.31 + s) * 0.5 + Math.sin(f * 0.127 + s * 2.3) + Math.sin(f * 0.73 + s * 5.1) * 0.25;
  const pose = (f) => {
    const shake = at(L.shake, f), AZ = at(L.az, f) + noise(f, 1) * 0.12 * shake, PITCH = at(L.pitch, f) + noise(f, 4) * 0.1 * shake, ROLL = at(L.roll, f) + noise(f, 7) * 0.12 * shake, az = AZ * D, h = [flat[f][0], high[f][1], flat[f][2]];
    const fwd = [Math.sin(az), Math.cos(az)], right = [-Math.cos(az), Math.sin(az)], b = at(L.back, f), s = at(L.side, f);
    const p = [h[0] - fwd[0] * b + right[0] * s, h[1] + at(L.up, f) + noise(f, 9) * 0.012 * shake, h[2] - fwd[1] * b + right[1] * s];
    return { p, az: AZ, pitch: PITCH, roll: ROLL, fov: at(L.fov, f) };
  };
  // a flight that comes in from the shot before: from its last place and motion to this lens's own, without a jolt
  const F = L.fly, n = F ? F.until + 1 : 0, go = (a, v, b, w, t) => a * (2 * t ** 3 - 3 * t * t + 1) + v * n * (t ** 3 - 2 * t * t + t) + b * (3 * t * t - 2 * t ** 3) + w * n * (t ** 3 - t * t);
  const flown = (f) => {
    if (!F || f >= F.until) return pose(f);
    const a = pose(F.until), b = pose(F.until + 1), t = (f + 1) / n, one = (k) => go(F[k][0], F[k][1], a[k], b[k] - a[k], t);
    return { p: a.p.map((v, i) => go(F.p[i], F.v[i], v, b.p[i] - v, t)), az: one('az'), pitch: one('pitch'), roll: one('roll'), fov: one('fov') };
  };
  return way.map((_, f) => {
    const { p, fov, ...o } = flown(f), az = o.az * D, pitch = o.pitch * D, roll = o.roll * D;
    // looking along az is a turn about y of az + 180 degrees (a lens looks to -z); then down; then the roll about its own axis
    const y = (az + Math.PI) / 2, x = -pitch / 2, r = roll / 2, cy = Math.cos(y), sy = Math.sin(y), cx = Math.cos(x), sx = Math.sin(x), a = [cy * sx, sy * cx, -sy * sx, cy * cx], c = Math.cos(r), q = Math.sin(r);
    return { p, q: [a[0] * c + a[1] * q, a[1] * c - a[0] * q, a[2] * c + a[3] * q, a[3] * c - a[2] * q], fov };
  });
}
