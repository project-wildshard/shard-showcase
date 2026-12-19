// Who stands where, and when each eye opens. Frames count from the start of
// the `eyes` shot (30 fps, 18 to a beat). The sound lane reads OPENS.
import { smooth } from '../../core/rng.js';

/**
 * az: degrees from north, clockwise: the way to the god's own square.
 * near / far: [degrees up, hundreds of metres off, how much of the lean is a bent back] to its face, leaning in / standing back
 * roll: degrees the head hangs to one side
 */
export const GODS = [
  { zone: 'pine-hollow', az: 0, near: [40, 24.5, 0.8], far: [37, 29, 0.9], roll: 5, color: [0.42, 1.0, 0.2], stone: [0.055, 0.062, 0.05] },
  { zone: 'cratefall', az: -57, near: [36, 26, 0.8], far: [33, 30, 0.9], roll: -6, color: [0.1, 0.42, 1.0], stone: [0.06, 0.068, 0.08] },
  { zone: 'signal-dunes', az: -85, near: [40, 30, 0.7], far: [39, 33, 0.9], roll: 9, color: [1.0, 0.74, 0.2], stone: [0.1, 0.08, 0.058] },
  { zone: 'brasscap', az: -103, near: [65, 34, 0.5], far: [64, 38, 0.6], roll: -8, color: [1.0, 0.1, 0.045], stone: [0.09, 0.05, 0.04] },
  { zone: 'sky-reach', az: 180, near: [100, 35, 0.1], far: [99, 40, 0.1], roll: 0, color: [0.72, 0.4, 1.0], stone: [0.08, 0.07, 0.085] },
  { zone: 'driftwood', az: 103, near: [65, 34, 0.5], far: [64, 38, 0.6], roll: 10, color: [0.06, 1.0, 0.78], stone: [0.04, 0.065, 0.075] },
  { zone: 'nalati', az: 85, near: [40, 30, 0.7], far: [39, 33, 0.9], roll: -5, color: [0.86, 0.93, 1.0], stone: [0.07, 0.075, 0.07] },
  { zone: 'mossgate', az: 56, near: [36, 26, 0.8], far: [33, 30, 0.9], roll: 34, color: [1.0, 0.43, 0.07], stone: [0.06, 0.07, 0.045] },
];

/** the frame at which the lids of each first part; four in turn, then four together */
export const OPENS = { 'pine-hollow': 18, cratefall: 27, 'signal-dunes': 36, brasscap: 45, 'sky-reach': 54, driftwood: 54, nalati: 54, mossgate: 54 };
export const ALL = 54; // the beat on which they are all open
export const FIX = 72; // the pupils close down on us

/** 0 shut .. 1 open: slow to part, then wide, with a small settle */
export function lid(zone, f) {
  const t = f - OPENS[zone];
  if (t <= 0) return 0;
  const a = 0.16 * smooth(0, 4, t) + 0.92 * smooth(3, 10, t);
  return a - 0.08 * smooth(10, 20, t);
}
/** light out of them: flares as it opens, then burns */
export function blaze(zone, f) {
  const t = f - OPENS[zone];
  if (t <= 0) return 0;
  const all = f > ALL ? 0.5 * Math.exp(-(f - ALL) / 9) + 0.35 * smooth(FIX, FIX + 4, f) : 0;
  return smooth(1, 8, t) * (1 + 0.9 * Math.exp(-Math.max(0, t - 7) / 7) + all);
}
/** how far they have bent over us: a slow lean, then a lunge once their eyes have found us */
export const lean = (f) => 0.72 + 0.26 * f / 108;
export const reach = (f) => 1 - 0.05 * smooth(ALL, ALL + 10, f) - 0.15 * smooth(FIX - 4, 118, f); // how much nearer their faces come
const buzz = (f, k) => Math.sin(f * 2.31 + k * 5.1) * 0.6 + Math.sin(f * 3.77 + k * 1.7) * 0.4;
/** the ground shakes as each eye opens, and hardest when they all do: degrees, for axis k */
export const quake = (f, k) => [...new Set(Object.values(OPENS))].reduce((a, t) => a + (f > t ? (t === ALL ? 0.42 : 0.13) * smooth(0, 3, f - t) * Math.exp(-(f - t) / 9) : 0), 0.05 * smooth(FIX, 108, f)) * buzz(f, k);

/** a camera file's frames: the lens lies in the north road and looks `up` degrees, `side` degrees off north */
export function lens(n, at) {
  return Array.from({ length: n }, (_, f) => {
    const { p, up, side = 0, roll = 0, fov } = at(f), a = up * Math.PI / 360, b = -side * Math.PI / 360, c = roll * Math.PI / 360;
    const [sa, ca, sb, cb, sc, cc] = [Math.sin(a), Math.cos(a), Math.sin(b), Math.cos(b), Math.sin(c), Math.cos(c)]; // turn, then tilt, then roll
    return { p, fov, q: [sa * cb * cc + ca * sb * sc, ca * sb * cc - sa * cb * sc, ca * cb * sc - sa * sb * cc, ca * cb * cc + sa * sb * sc] };
  });
}
export const ROAD = [0.15, 0.5, -5.2];
/** how dark the sky is */
export const gloom = (f) => 0.35 + 0.65 * smooth(0, 26, f);
