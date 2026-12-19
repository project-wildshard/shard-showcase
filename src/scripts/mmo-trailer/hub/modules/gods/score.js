// Who stands where, when each comes (frames of the shot `gods`) and when each
// eye opens (frames of `eyes`). 30 fps, 18 to a beat. The sound lane reads
// GODS[].on and OPENS.
import { smooth } from '../../core/rng.js';

/**
 * The eight stand in a half ring round the north of the village, heads apart, so a lens in the road holds them all.
 * az: degrees from north, clockwise. near / far: [degrees up, hundreds of metres off, how much of the lean is a bent
 * back] to its face, come forward / still behind the cloud. turn: degrees its head is turned away while far.
 * arm: hundreds of metres to each side of its middle beyond which the turn and roll of the head no longer reach.
 * lunge: how much of `reach` it takes, 0..1, so that none comes to touch another.
 * fade: across it, in hundreds of metres, from still in the cloud to out of it.
 * pale: how much air is in front of it, 0..1. on: the frame of the shot `gods` by which it stands there: one each half beat from the
 * second beat, two together on 45.
 */
export const GODS = [
  { zone: 'pine-hollow', az: 0, near: [24, 50, 0.4], far: [13, 62, 0.4], turn: -34, roll: 3, lunge: 0.6, on: 18, pale: 0.16, color: [0.42, 1.0, 0.2], stone: [0.055, 0.062, 0.05] },
  { zone: 'cratefall', az: -24.5, near: [27, 55, 0.4], far: [15, 70, 0.4], turn: 26, roll: -11, arm: 7.4, on: 27, pale: 0.14, color: [0.1, 0.42, 1.0], stone: [0.06, 0.068, 0.08] },
  { zone: 'signal-dunes', az: -47.5, near: [29.5, 60, 0.4], far: [15, 74, 0.4], turn: 20, roll: 4, on: 45, pale: 0.27, color: [1.0, 0.74, 0.2], stone: [0.09, 0.078, 0.06] },
  { zone: 'brasscap', az: -62, near: [38, 50, 0.1], far: [24, 60, 0.1], turn: -24, roll: -4, on: 54, pale: 0.12, color: [1.0, 0.1, 0.045], stone: [0.085, 0.066, 0.064] },
  { zone: 'sky-reach', az: 0, near: [57, 44, 0.1], far: [69, 56, 0.1], turn: 0, roll: 0, fade: [-40, -22], lunge: 0.5, on: 72, pale: 0.25, color: [0.72, 0.4, 1.0], stone: [0.08, 0.07, 0.085] },
  { zone: 'driftwood', az: 66, near: [41.5, 54, 0.2], far: [26, 64, 0.2], turn: 8, roll: 0, on: 63, pale: 0.12, color: [0.06, 1.0, 0.78], stone: [0.04, 0.065, 0.075] },
  { zone: 'nalati', az: 48.5, near: [25.5, 60, 0.2], far: [16, 70, 0.3], turn: -10, roll: 0, on: 45, pale: 0.14, color: [0.86, 0.93, 1.0], stone: [0.07, 0.075, 0.07] },
  { zone: 'mossgate', az: 22, near: [26, 57, 0.4], far: [14, 70, 0.4], turn: -26, roll: 5, on: 36, pale: 0.22, color: [1.0, 0.43, 0.07], stone: [0.06, 0.07, 0.045] },
];
/** the shot `gods`: out of the cloud, 0..1; then how far forward, a heavy stop and a slow lean after it */
export const shown = (g, f) => smooth(g.on - 11, g.on + 3, f);
export const step = (g, f) => 1 - 0.94 * Math.exp(-Math.max(0, f - g.on + 12) / 8) - 0.06 * Math.exp(-Math.max(0, f - g.on) / 60);
/** light of its own colour in the cloud behind it: a breath as it comes, then a little */
export const breath = (g, f) => (f < g.on - 11 ? 0 : 0.3 + 0.7 * smooth(g.on - 8, g.on, f) * Math.exp(-Math.max(0, f - g.on) / 9));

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
/** in `eyes`, how much nearer their faces come: a slow lean, then a lunge once their eyes have found us */
export const reach = (f) => 1 - 0.03 * smooth(ALL, ALL + 10, f) - 0.09 * smooth(FIX - 4, 118, f);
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

/** where the eyes look: each somewhere over the land, then all at once down at the village and us. In half eyes, right and up */
export const gaze = (i, f) => { const k = smooth(FIX - 5, FIX, f); return [0.3 * Math.sin(i * 2.4 + 1) * (1 - k), 0.06 * (1 - k) - 0.2 * k]; };
/** the crowd of people/casts.js, with those nearest the lens moved in and back: at the edge of so wide a lens they lean */
const STAND = [[-2.3, -12.4], [2.35, -12.2], [3.7, -13.9], [-3.9, -14.8], [0.95, -15.4], [-1.05, -16.8], [4.1, -17.4]];
export const gather = (cast) => cast.map((w, i) => (STAND[i] ? { ...w, at: STAND[i] } : w));
