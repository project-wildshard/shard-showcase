// How a spirit moves: lines through keys, followed by springs so that nothing
// starts or stops at once, and what hangs (hair, hems) comes after.
import * as THREE from 'three';
import { Q, V } from './figure.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (t) => { const x = clamp(t); return x * x * x * (x * (x * 6 - 15) + 10); };
export const step = (a, b, f) => ease((f - a) / (b - a));
/** degrees: turned about y, nodded about x, tipped about z */
export const ypr = (y, x = 0, z = 0) => Q().setFromEuler(new THREE.Euler(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180, 'YXZ'));
export const drift = (f, s, slow = 1) => Math.sin(f * 0.071 / slow + s * 2.1) * 0.55 + Math.sin(f * 0.033 / slow + s * 5.3) * 0.35 + Math.sin(f * 0.151 / slow + s * 9.7) * 0.1;

/** a smooth line that never swings past its keys: [[frame, number or list], ...] */
export function line(keys, f) {
  const n = keys.length, list = Array.isArray(keys[0][1]), get = (i, c) => (list ? keys[i][1][c] : keys[i][1]); if (f <= keys[0][0]) return keys[0][1]; if (f >= keys[n - 1][0]) return keys[n - 1][1];
  let i = 0; while (f > keys[i + 1][0]) i++;
  const h = keys[i + 1][0] - keys[i][0], t = (f - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
  const slope = (j, c) => { if (j === 0 || j === n - 1) return 0; const a = (get(j, c) - get(j - 1, c)) / (keys[j][0] - keys[j - 1][0]), b = (get(j + 1, c) - get(j, c)) / (keys[j + 1][0] - keys[j][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const one = (c) => (2 * t3 - 3 * t2 + 1) * get(i, c) + (t3 - 2 * t2 + t) * h * slope(i, c) + (3 * t2 - 2 * t3) * get(i + 1, c) + (t3 - t2) * h * slope(i + 1, c);
  return list ? keys[i][1].map((_, c) => one(c)) : one(0);
}

const PER = 4; // springs are kept this many times a frame
/** follows fn(f) as a weight on a spring does; hz how quick, damp under 1 to swing past. Gives back a function of f */
export function spring(fn, a, b, hz = 3, damp = 0.8) {
  const first = [].concat(fn(a)), list = Array.isArray(fn(a)), N = first.length, rows = Math.ceil((b - a) * PER) + 1, out = new Float64Array(rows * N), x = first.slice(), v = first.map(() => 0), w = 2 * Math.PI * hz, sub = 8, dt = 1 / (30 * PER * sub);
  for (let i = 0; i < rows; i++) {
    out.set(x, i * N); for (let s = 0; s < sub; s++) { const g = [].concat(fn(a + (i + s / sub) / PER)); for (let c = 0; c < N; c++) { v[c] += (w * w * (g[c] - x[c]) - 2 * damp * w * v[c]) * dt; x[c] += v[c] * dt; } }
  }
  return (f) => { const r = clamp((f - a) * PER, 0, rows - 1.001), i = Math.floor(r), k = r - i, get = (c) => out[i * N + c] * (1 - k) + out[(i + 1) * N + c] * k; return list ? first.map((_, c) => get(c)) : get(0); };
}

/** how far what hangs from the head trails behind it: place(f) is where the head is */
export function trail(place, a, b, { hz = 1.7, damp = 0.45, most = 0.16 } = {}) {
  const p = spring((f) => place(f).toArray(), a, b, hz, damp);
  return (f) => { const d = V(...p(f)).sub(place(f)), L = d.length(); return L > 1e-6 ? d.multiplyScalar(most * Math.tanh(L * 0.8 / most) / L) : d; };
}

/** an arm as one row of numbers, so poses can be mixed: hand from the shoulder (in the chest's frame), elbow, fingers' way, palm's way, five curls, spread */
export const hold = (s, { hand, pole = [0.6, -1, -0.5], point, palm, curl, spread = 0 }) => [hand[0] * s, hand[1], hand[2], pole[0] * s, pole[1], pole[2], point[0] * s, point[1], point[2], palm[0] * s, palm[1], palm[2], ...curl, spread];
export const arm = (a, chest, wave) => ({ hand: V(a[0], a[1], a[2]), pole: V(a[3], a[4], a[5]), point: V(a[6], a[7], a[8]).normalize().applyQuaternion(chest), palm: V(a[9], a[10], a[11]).normalize().applyQuaternion(chest), curl: a.slice(12, 17), spread: a[17], wave });
