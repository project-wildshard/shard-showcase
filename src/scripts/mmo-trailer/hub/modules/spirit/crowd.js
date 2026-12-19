// Who stands at the crossing at dawn, and what each does in the last second
// before the race. A stance puts the weight on one leg, the way people stand.
import { Q, V } from './figure.js';
import { arm, clamp, drift, hold, ypr } from './motion.js';

const TAU = Math.PI * 2, wave = (f, hz, at = 0) => Math.sin((f / 30 * hz + at) * TAU);

// arms: the hand from the shoulder, for someone 1.7 m tall
const HOLDS = (s) => ({
  hang: hold(s, { hand: [0.07, -0.485, 0.05], point: [-0.05, -1, 0.14], palm: [-0.9, 0, -0.35], curl: [0.25, 0.3, 0.36, 0.42, 0.48], pole: [0.5, -0.2, -1] }),
  hips: hold(s, { hand: [0.035, -0.335, 0.035], point: [-0.45, -0.5, 0.72], palm: [-0.85, 0.1, -0.5], curl: [0.2, 0.35, 0.4, 0.45, 0.5], pole: [1, 0.05, -0.75] }),
  crossed: hold(s, { hand: [-0.235, -0.205 - 0.03 * s, 0.205 + 0.022 * s], point: [-0.93, 0.28, -0.1], palm: [0, 0.1, -1], curl: [0.3, 0.45, 0.45, 0.5, 0.5], pole: [0.75, -1, 0.1] }),
  nape: hold(s, { hand: [-0.095, 0.19, -0.085], point: [-0.9, 0.25, -0.2], palm: [0.1, -0.1, 1], curl: [0.2, 0.3, 0.35, 0.35, 0.4], pole: [1, 0.35, 0.25] }),
  sky: hold(s, { hand: [-0.125, 0.475, 0.03], point: [-0.75, 0.5, 0], palm: [0.1, 1, 0.1], curl: [0.3, 0.5, 0.5, 0.5, 0.5], pole: [1, 0.1, 0.2] }),
  across: hold(s, { hand: [-0.46, -0.05, 0.24], point: [-0.98, -0.05, 0.15], palm: [0.1, -0.2, -1], curl: [0.3, 0.25, 0.3, 0.3, 0.35], pole: [0, -1, 0.3] }),
  hook: hold(s, { hand: [-0.19, -0.08, 0.275], point: [-0.35, 0.9, 0.1], palm: [0.05, 0.1, -1], curl: [0.3, 0.6, 0.65, 0.7, 0.7], pole: [0.6, -1, 0.2] }),
  brow: hold(s, { hand: [-0.06, 0.155, 0.2], point: [-0.95, 0.12, 0.1], palm: [0.05, -0.9, -0.35], curl: [0.15, 0.1, 0.1, 0.12, 0.15], pole: [1, -0.25, 0.2] }),
  hail: hold(s, { hand: [0.13, 0.36, 0.1], point: [0.05, 1, 0.05], palm: [0, 0.05, 1], curl: [0.1, 0.08, 0.06, 0.1, 0.15], spread: 0.25, pole: [1, -0.5, -0.2] }),
  tell: hold(s, { hand: [-0.01, -0.2, 0.33], point: [0.1, 0.15, 1], palm: [-0.35, 0.9, 0.1], curl: [0.1, 0.2, 0.28, 0.35, 0.42], spread: 0.12, pole: [0.7, -1, -0.3] }),
  chin: hold(s, { hand: [-0.12, -0.02, 0.205], point: [-0.35, 0.9, -0.1], palm: [0.1, 0.1, -1], curl: [0.1, 0.5, 0.75, 0.85, 0.9], pole: [0.5, -1, 0.15] }),
  heart: hold(s, { hand: [-0.135, -0.235, 0.195], point: [-0.92, 0.36, 0.08], palm: [0.05, 0.05, -1], curl: [0.25, 0.16, 0.2, 0.24, 0.3], spread: 0.1, pole: [0.8, -1, -0.1] }),
  knee: hold(s, { hand: [-0.02, -0.40, 0.27], point: [-0.35, -0.5, 0.75], palm: [0.1, -0.8, -0.5], curl: [0.2, 0.3, 0.3, 0.3, 0.35], pole: [1, 0, -0.5] }),
  earth: hold(s, { hand: [0.03, -0.49, 0.20], point: [0.1, -0.9, 0.35], palm: [-0.3, -0.2, -0.95], curl: [0.15, 0.3, 0.3, 0.3, 0.35], pole: [0.6, -0.2, -1] }),
  strap: hold(s, { hand: [-0.04, -0.13, 0.165], point: [-0.55, 0.75, 0], palm: [0.1, 0, -1], curl: [0.4, 0.8, 0.85, 0.9, 0.9], pole: [0.6, -1, -0.15] }),
  staff: hold(s, { hand: [0.10, -0.12, 0.30], point: [-0.35, 0.1, 0.95], palm: [-0.95, 0, -0.3], curl: [0.6, 1.05, 1.05, 1.05, 1.05], pole: [0.7, -1, -0.3] }),
  set: hold(s, { hand: [0.04, -0.24, 0.20 * s], point: [-0.1, 0.1, 1], palm: [-1, 0, 0], curl: [0.5, 0.8, 0.8, 0.8, 0.8], pole: [0.5, -0.4, -1] }),
});
const L = HOLDS(1), R = HOLDS(-1), both = (n) => ({ l: L[n], r: R[n] });
/** an arm straight out toward a place, so many degrees off the chest's own way and up */
const aim = (s, yaw, up) => { const a = yaw * Math.PI / 180, b = up * Math.PI / 180, d = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)]; return [d[0] * 0.5, d[1] * 0.5 + 0.01, d[2] * 0.5, 0.5 * s, -1, -0.3, ...d, -0.3 * s, -0.9, 0, 0.45, 0.02, 0.95, 1.05, 1.1, 0]; };
const shift = (a, x = 0, y = 0, z = 0) => a.map((v, i) => v + (i === 0 ? x : i === 1 ? y : i === 2 ? z : 0));
const curled = (a, k) => a.map((v, i) => (i > 11 && i < 17 ? v + k : v));

/** f frame, s a number of one's own, to: degrees from where one faces to the thing one means */
export const ACTS = {
  // the one you are: loose, rolls the shoulders, weight going over to the front foot
  you: (f, s) => ({ on: -0.95 + 0.35 * clamp(f / 14), apart: 0.105, stride: 0.075, toe: [24, 6], lean: 1, twist: 11, look: [-3, 0], tilt: 4, arms: { l: shift(L.hang, 0.015, 0.005, 0.03), r: R.heart } }),
  bounce: (f, s) => { const w = wave(f, 1.35, s); return { on: 0.75 * w, apart: 0.09, stride: 0.03, heel: { l: 22 - 20 * w, r: 22 + 20 * w }, hop: 0.030 * Math.abs(wave(f, 1.35, s + 0.25)), lean: 6, twist: 5 * w, look: [0, 2], arms: { l: shift(L.set, 0.02, -0.05 + 0.03 * w, 0.03 * w - 0.06), r: shift(R.set, -0.02, -0.05 - 0.03 * w, 0.20 - 0.03 * w) } }; },
  skyward: (f, s) => ({ on: 0.7, apart: 0.10, stride: -0.03, toe: [8, 22], lean: -7, look: [10 + 4 * drift(f, s), -31], tilt: 5, arms: both('hips') }),
  hips: (f, s) => ({ on: -0.85, apart: 0.12, stride: 0.06, toe: [24, 6], lean: 1, twist: 8, look: [-12 + 22 * clamp((f - 4) / 14), 3], arms: { l: shift(L.hang, 0, 0, 0.03), r: R.hips } }),
  crossed: (f, s) => ({ on: 0.45, apart: 0.14, stride: 0.02, toe: [14, 16], lean: -2, tip: 1, look: [14 - 20 * clamp((f - 3) / 12), 5], arms: both('crossed') }),
  across: (f, s) => ({ on: -0.3, apart: 0.13, stride: 0, lean: 2, twist: -20 - 5 * wave(f, 0.9, s), look: [24, 2], arms: { l: shift(L.across, 0, 0, 0.01 * wave(f, 0.9, s)), r: R.hook } }),
  sky: (f, s) => ({ on: 0.2, apart: 0.1, stride: 0.02, heel: { l: 13 + 8 * wave(f, 0.7, s), r: 13 + 8 * wave(f, 0.7, s) }, lean: -5, tip: 7 + 3 * wave(f, 0.7, s), look: [0, -14], arms: both('sky') }),
  nape: (f, s) => ({ on: 0.8, apart: 0.1, stride: -0.05, toe: [7, 26], lean: -3, twist: 8, look: [-18 + 10 * drift(f, s), -3], arms: both('nape') }),
  lunge: (f, s) => ({ on: 0.35, apart: 0.1, stride: 0.31, heel: { l: 0, r: 46 }, crouch: 0.10 + 0.035 * wave(f, 1.1, s), lean: 14, look: [6, -2], arms: { l: L.knee, r: R.hips } }),
  point: (f, s, to) => ({ on: -0.6, apart: 0.11, stride: 0.09, toe: [20, 5], lean: 4, twist: clamp(to, -40, 40) * 0.6, look: [clamp(to, -65, 65), 1], arms: { l: to > 0 ? aim(1, to * 0.8, 9 + 2 * wave(f, 1.6, s)) : L.hips, r: to > 0 ? R.hips : aim(-1, to * 0.8, 9 + 2 * wave(f, 1.6, s)) } }),
  follow: (f, s, to) => ({ on: 0.5, apart: 0.08, stride: 0.04, heel: { l: 26, r: 30 }, lean: 8, twist: clamp(to, -40, 40) * 0.4, look: [clamp(to, -65, 65), -4], arms: { l: L.brow, r: shift(R.hang, -0.04, 0.03, -0.05) } }),
  tell: (f, s) => ({ on: 0.6, apart: 0.1, stride: 0.04, lean: 5, twist: 6 * wave(f, 0.8, s), look: [0, 3 + 4 * wave(f, 1.7, s)], tilt: 4, arms: { l: shift(L.tell, 0.03 * wave(f, 1.3, s), 0.05 * wave(f, 1.7, s), 0.02), r: shift(R.tell, 0.02, -0.04 + 0.04 * wave(f, 1.3, s + 0.3), -0.03) } }),
  hear: (f, s) => ({ on: -0.8, apart: 0.1, stride: -0.04, toe: [26, 6], lean: 0, look: [0, 7 + 4 * Math.max(0, wave(f, 1.5, s))], tilt: -6, arms: { l: L.crossed, r: R.chin } }),
  hail: (f, s) => ({ on: 0.7, apart: 0.1, stride: 0.03, heel: { l: 10, r: 24 }, lean: -1, tip: -5, look: [0, -5], arms: { l: shift(L.hang, 0.02, 0.02), r: shift(R.hail, 0.085 * wave(f, 2.1, s), -0.015 * Math.abs(wave(f, 2.1, s))) } }),
  brow: (f, s) => ({ on: -0.75, apart: 0.11, stride: 0.08, toe: [18, 4], lean: 4, look: [-14 + 24 * clamp((f + 4) / 24), -3], arms: { l: L.hips, r: R.brow } }),
  leave: (f, s) => { const u = clamp((f + 3) / 18); return { on: -0.8 + 1.5 * u, apart: 0.065, stride: 0.17, heel: { l: -8 * (1 - u), r: 10 + 34 * u }, lean: 5 + 4 * u, twist: -10 + 12 * u, look: [34 - 26 * u, 1], arms: { l: shift(L.hang, 0.01, 0.03, -0.13 + 0.10 * u), r: shift(R.hang, -0.01, 0.04, 0.17 - 0.10 * u) } }; },
  shake: (f, s) => { const w = wave(f, 4.3, s); return { on: 0.5 * wave(f, 0.6, s), apart: 0.12, stride: 0.01, heel: { l: 6, r: 6 }, lean: 5, tip: 2 * wave(f, 0.6, s), look: [8 * drift(f, s), 10], arms: { l: curled(shift(L.hang, 0.05, 0.025 * w, 0.06), 0.18 * w), r: curled(shift(R.hang, -0.05, -0.025 * w, 0.06), -0.18 * w) } }; },
  low: (f, s) => ({ on: 0.3, apart: 0.1, stride: 0.25, heel: { l: 4, r: 50 }, crouch: 0.235 + 0.01 * wave(f, 0.8, s), lean: 50, look: [0, -34], arms: { l: shift(L.earth, 0, 0, 0.04), r: shift(R.earth, 0, 0, 0.0) } }),
  hop: (f, s) => { const h = Math.max(0, wave(f, 1.9, s)); return { on: 0, apart: 0.07, stride: 0, heel: { l: 14 + 36 * h, r: 14 + 36 * h }, hop: 0.12 * h, crouch: 0.05 * (1 - h), lean: 4, look: [4, -8], arms: { l: shift(L.hail, 0.02, -0.16 + 0.10 * h, 0.04), r: shift(R.hail, -0.02, -0.16 + 0.10 * h, 0.04) } }; },
  staff: (f, s) => ({ on: -0.7, apart: 0.1, stride: 0.07, toe: [20, 6], lean: 7, look: [-8 + 12 * clamp(f / 16), 4], arms: { l: L.hips, r: R.staff } }),
  strap: (f, s) => ({ on: 0.75, apart: 0.1, stride: -0.05, toe: [7, 22], lean: 5, look: [18 * drift(f, s), 0], arms: { l: L.strap, r: R.strap } }),
  bend: (f, s) => ({ on: 0, apart: 0.16, stride: 0.01, lean: 62 + 6 * wave(f, 1.2, s), fore: -0.10, twist: 10 * wave(f, 0.6, s), look: [0, -12], arms: { l: shift(L.hang, -0.05, -0.01, 0.08), r: shift(R.hang, 0.05, -0.01, 0.08) } }),
  idle: (f, s) => ({ on: s % 2 > 1 ? 0.85 : -0.85, apart: 0.1, stride: s % 2 > 1 ? -0.07 : 0.07, toe: s % 2 > 1 ? [6, 24] : [24, 6], lean: 2, look: [26 * drift(f, s, 0.7), 2], arms: { l: shift(L.hang, 0, 0, 0.02), r: shift(R.hang, 0, 0, -0.01) } }),
};

/** the whole body for one of the acts. The leg that bears is nearly straight, its hip is higher, and the chest leans back over it */
export function stance(body, f, seed, o) {
  const long = body.leg.l[0] + body.leg.l[1], k = long / 0.83, pel = body.h('pelvis'), sole = body.h('foot_l').y, ball = body.h('ball_l').z - body.h('foot_l').z, on = clamp(o.on + 0.10 * drift(f, seed, 1.3), -1, 1), b = wave(f, 0.3, seed * 0.37);
  const apart = o.apart * k, stride = o.stride * k, toe = o.toe ?? [11, 12], hop = (o.hop ?? 0) * k, feet = {};
  for (const s of 'lr') {
    const side = s === 'l' ? 1 : -1, deg = o.heel?.[s] ?? 0, a = deg * Math.PI / 180, c = Math.cos(a), n = Math.sin(a);
    feet[s] = { at: V(side * apart, (deg < 0 ? sole + 0.05 * -n : sole * c + ball * n) + hop, side * stride + (deg > 0 ? ball - (ball * c - sole * n) : 0)), pitch: deg, yaw: side * (s === 'l' ? toe[0] : toe[1]) };
  }
  const x = on * apart * 0.80, z = on * stride * 0.5 + (o.fore ?? 0) * k - 0.012, tall = (s) => { // how high the hips may ride over this foot
    const side = s === 'l' ? 1 : -1, r = long * (0.9995 - 0.0085 * clamp(0.5 + side * on)), hip = body.h('thigh_' + s), d = feet[s].at; return d.y + Math.sqrt(Math.max(0.05, r * r - (d.x - x - hip.x) ** 2 - (d.z - z) ** 2)) - (hip.y - pel.y);
  };
  const y = Math.min(tall('l'), tall('r')) - (o.crouch ?? 0) * k + 0.002 * b, twist = (o.twist ?? 0) + 1.2 * drift(f, seed + 4), lean = o.lean ?? 2, chest = ypr(twist, lean + 0.9 * b, (o.tip ?? 0) - on * 3), [turn, nod] = o.look ?? [0, 2];
  const arms = Object.fromEntries(['l', 'r'].map((s) => { const a = o.arms[s].slice(); for (let i = 0; i < 3; i++) a[i] *= k; for (let i = 0; i < 5; i++) a[12 + i] += 0.05 * drift(f, seed + i); const q = arm(a, chest); delete q.wave; return [s, q]; }));
  return { pelvis: { p: V(x, y, z), q: ypr(twist * 0.35, 1 + lean * 0.4, on * 4.5) }, feet, back: Q(), chest, neck: ypr(turn * 0.45 + twist * 0.4, nod * 0.4 + lean * 0.3), head: ypr(turn, nod + 0.8 * drift(f, seed + 7), o.tilt ?? 2 * drift(f, seed + 12)), arms };
}

/** a runner's arm, written as a place for the hand, so that any stance can turn into it. q -1..1, back to forward */
export function pump(body, s, q, chest) {
  const side = s === 'l' ? 1 : -1, D = Math.PI / 180, a = (8 + 44 * q) * D, b = a + (80 + 14 * q) * D, up = body.leg.l[0] * 0.64, low = body.leg.l[1] * 0.64;
  const u = [side * 0.2, -Math.cos(a) * 0.98, Math.sin(a) * 0.98], l = [-side * 0.14, -Math.cos(b) * 0.99, Math.sin(b) * 0.99], h = u.map((v, i) => v * up + l[i] * low), r = arm([...h, side * 0.35, -0.2, -1, ...l, -side, 0, 0, 0.5, 0.8, 0.8, 0.8, 0.8, 0], chest); delete r.wave; return r;
}

// Places as the lens sees them: degrees right of the middle, metres away.
// face: degrees from looking straight into the lens, or a name to face;
// to: the road meant (n ne e se s sw w nw).
export const FRONT = [
  { who: 'you', act: 'you', at: [0.5, 4.8], face: -6 },
  { who: 'scout', act: 'bounce', hair: 'tail', gear: ['scarf'], tint: 'teal', at: [-11.5, 5.2], face: 52 },
  { who: 'round', act: 'skyward', hair: 'bun', tint: 'rose', at: [12, 5.2], face: -24 },
  { who: 'teen', act: 'across', hair: 'crest', tint: 'lime', at: [-20.5, 6.0], face: 22 },
  { who: 'gown', act: 'tell', tint: 'violet', at: [21.5, 6.5], face: 78 },
  { who: 'lanky', act: 'hear', gear: ['hat'], hair: 'crop', tint: 'pale', at: [29.5, 6.3], face: -84 },
  { who: 'broad', act: 'point', to: 'w', gear: ['pack'], tint: 'deep', at: [-31, 6.6], face: -30 },
  { who: 'child', act: 'follow', to: 'w', hair: 'bun', tint: 'rose', at: [-25.8, 7.4], face: -38 },
  { who: 'giant', act: 'crossed', hair: 'crop', gear: ['cape'], tint: 'deep', at: [-15.6, 8.2], face: 14 },
  { who: 'strong', act: 'lunge', hair: 'tail', tint: 'pale', at: [7.8, 7.5], face: 62 },
  { who: 'old', act: 'staff', gear: ['cone', 'staff'], tint: 'violet', at: [17.2, 8.6], face: -8 },
  { who: 'tall', act: 'sky', hair: 'tail', tint: 'teal', at: [-7.2, 8.4], face: 170 },
  { who: 'child', act: 'hop', hair: 'tail', tint: 'lime', at: [25.6, 9.2], face: 16 },
  { who: 'small', act: 'leave', gear: ['hood'], tint: 'deep', at: [34.5, 8.6], face: 130 },
  { who: 'scout', act: 'low', hair: 'bun', tint: 'violet', at: [-36, 8.8], face: -118 },
  { who: 'lanky', act: 'bend', hair: 'crest', tint: 'lime', at: [-20.6, 9.8], face: -64 },
  { who: 'strong', act: 'hail', gear: ['cape'], tint: 'rose', at: [11.8, 10.2], face: 10 },
  { who: 'teen', act: 'shake', gear: ['pack'], tint: 'pale', at: [-10.6, 10.6], face: -150 },
];
export const MORE = { acts: ['idle', 'brow', 'nape', 'bounce', 'hips', 'strap', 'leave', 'crossed', 'hail', 'shake', 'low', 'sky', 'hop', 'lunge', 'tell', 'hear'], who: ['small', 'giant', 'round', 'tall', 'gown', 'broad', 'scout', 'old', 'lanky', 'strong', 'teen', 'child'], hair: [null, 'tail', 'crop', null, 'bun', 'crest'], gear: [[], ['hat'], [], ['cape'], ['pack'], [], ['hood'], ['scarf'], ['cone']], tint: ['pale', 'violet', 'teal', 'deep', 'rose', 'lime', 'plain'] };
export const TINTS = { plain: [1, 1, 1], teal: [0.72, 1.14, 1.0], violet: [1.28, 0.82, 1.18], rose: [1.42, 0.9, 0.92], lime: [0.98, 1.16, 0.74], deep: [0.66, 0.78, 1.12], pale: [1.25, 1.2, 1.08] };
