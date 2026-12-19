// Who is at the crossing at dawn, in groups, each group on its way to one world.
// Some talk, some walk, one waves the others along: nobody stands for the lens.
// A stance puts the weight on one leg, the way people stand.
import { Q, V } from './figure.js';
import { arm, clamp, drift, hold, ypr } from './motion.js';

const TAU = Math.PI * 2, wave = (f, hz, at = 0) => Math.sin((f / 30 * hz + at) * TAU);

// arms: the hand from the shoulder, for someone 1.7 m tall
const HOLDS = (s) => ({
  hang: hold(s, { hand: [0.07, -0.485, 0.05], point: [-0.05, -1, 0.14], palm: [-0.9, 0, -0.35], curl: [0.25, 0.3, 0.36, 0.42, 0.48], pole: [0.5, -0.2, -1] }),
  hail: hold(s, { hand: [0.13, 0.36, 0.1], point: [0.05, 1, 0.05], palm: [0, 0.05, 1], curl: [0.1, 0.08, 0.06, 0.1, 0.15], spread: 0.25, pole: [1, -0.5, -0.2] }),
  tell: hold(s, { hand: [-0.01, -0.2, 0.33], point: [0.1, 0.15, 1], palm: [-0.35, 0.9, 0.1], curl: [0.1, 0.2, 0.28, 0.35, 0.42], spread: 0.12, pole: [0.7, -1, -0.3] }),
  heart: hold(s, { hand: [-0.135, -0.235, 0.195], point: [-0.92, 0.36, 0.08], palm: [0.05, 0.05, -1], curl: [0.25, 0.16, 0.2, 0.24, 0.3], spread: 0.1, pole: [0.8, -1, -0.1] }),
  set: hold(s, { hand: [0.04, -0.24, 0.20 * s], point: [-0.1, 0.1, 1], palm: [-1, 0, 0], curl: [0.5, 0.8, 0.8, 0.8, 0.8], pole: [0.5, -0.4, -1] }),
});
const L = HOLDS(1), R = HOLDS(-1);
/** an arm straight out toward a place, so many degrees off the chest's own way and up */
const aim = (s, yaw, up) => { const a = yaw * Math.PI / 180, b = up * Math.PI / 180, d = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)]; return [d[0] * 0.5, d[1] * 0.5 + 0.01, d[2] * 0.5, 0.5 * s, -1, -0.3, ...d, -0.3 * s, -0.9, 0, 0.45, 0.02, 0.95, 1.05, 1.1, 0]; };
const shift = (a, x = 0, y = 0, z = 0) => a.map((v, i) => v + (i === 0 ? x : i === 1 ? y : i === 2 ? z : 0));
/** the same for a chest that is already turned: a pose with no wave of its own */
const held = (a, chest) => { const q = arm(a, chest); delete q.wave; return q; };

/** f frame, s a number of one's own, to: degrees from where one faces to the thing one means */
export const ACTS = {
  bounce: (f, s) => { const w = wave(f, 1.35, s); return { on: 0.75 * w, apart: 0.09, stride: 0.03, heel: { l: 22 - 20 * w, r: 22 + 20 * w }, hop: 0.030 * Math.abs(wave(f, 1.35, s + 0.25)), lean: 6, twist: 5 * w, look: [0, 2], arms: { l: shift(L.set, 0.02, -0.05 + 0.03 * w, 0.03 * w - 0.06), r: shift(R.set, -0.02, -0.05 - 0.03 * w, 0.20 - 0.03 * w) } }; },
  tell: (f, s) => ({ on: 0.6, apart: 0.1, stride: 0.04, lean: 5, twist: 6 * wave(f, 0.8, s), look: [0, 3 + 4 * wave(f, 1.7, s)], tilt: 4, arms: { l: shift(L.tell, 0.03 * wave(f, 1.3, s), 0.05 * wave(f, 1.7, s), 0.02), r: shift(R.tell, 0.02, -0.04 + 0.04 * wave(f, 1.3, s + 0.3), -0.03) } }),
  // hears the other out, nods, shifts from one foot to the other
  listen: (f, s) => { const w = wave(f, 0.55, s), n = Math.max(0, wave(f, 1.5, s)); return { on: 0.8 * w, apart: 0.1, stride: 0.05, toe: [16, 9], lean: 2 + 2 * n, twist: 5 * w, look: [5 * drift(f, s), 2 + 7 * n], tilt: -5, arms: { l: shift(L.hang, 0.01, 0.02 * w, 0.05 * w), r: shift(R.tell, -0.02, -0.09 + 0.05 * wave(f, 0.9, s + 0.2), -0.06 + 0.04 * w) } }; },
  // laughs with the whole upper body
  laugh: (f, s) => { const w = wave(f, 2.6, s), u = 0.5 + 0.5 * wave(f, 0.6, s); return { on: 0.6 - 0.7 * u, apart: 0.11, stride: -0.03, lean: -7 + 15 * u + 1.6 * w, tip: 3, look: [4 * w, -12 + 16 * u], arms: { l: shift(L.heart, 0, 0.012 * w, 0.01 * w), r: shift(R.hang, -0.03, 0.05, 0.07 * u) } }; },
  // one arm at the road, a step back toward it, the head still with the others
  urge: (f, s, to) => { const w = wave(f, 1.5, s), side = to > 0 ? 1 : -1, a = aim(side, clamp(to, -85, 85) + 9 * w, 4 + 12 * Math.max(0, w)), h = side > 0 ? shift(R.tell, 0, 0.05 * w, 0) : shift(L.tell, 0, 0.05 * w, 0); return { on: 0.7 * side * clamp(f / 12), apart: 0.12, stride: 0.06, lean: 4, twist: clamp(to, -50, 50) * 0.6, look: [clamp(to, -60, 60) * clamp((f - 7) / 8), 2], arms: side > 0 ? { l: a, r: h } : { l: h, r: a } }; },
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

/** an arm that swings (a runner's, or with less of it a walker's), written as a place for the hand, so that any stance can turn into it. q -1..1, back to forward */
export function pump(body, s, q, chest, { ahead = 8, swing = 44, bend = 80, curl = 0.8 } = {}) {
  const side = s === 'l' ? 1 : -1, D = Math.PI / 180, a = (ahead + swing * q) * D, b = a + (bend + swing * 0.32 * q) * D, up = body.leg.l[0] * 0.64, low = body.leg.l[1] * 0.64;
  const u = [side * 0.2, -Math.cos(a) * 0.98, Math.sin(a) * 0.98], l = [-side * 0.14, -Math.cos(b) * 0.99, Math.sin(b) * 0.99], h = u.map((v, i) => v * up + l[i] * low), r = arm([...h, side * 0.35, -0.2, -1, ...l, -side, 0, 0, curl * 0.62, curl, curl, curl, curl, 0], chest); delete r.wave; return r;
}

/** for those who walk: metres a second, the step, where the head goes (mate: degrees to whoever they are with), what the arms do besides swinging */
export const WALKS = {
  stroll: (f, s, mate) => ({ v: 1.15, step: 0.66, look: [mate * (0.5 + 0.5 * Math.sin(f * 0.11 + s * 3)), 2] }),
  chat: (f, s, mate, ch) => ({ v: 1.15, step: 0.66, look: [mate * 0.95, 1 + 4 * wave(f, 1.6, s)], arms: { [mate > 0 ? 'l' : 'r']: held(shift((mate > 0 ? L : R).tell, 0.03 * wave(f, 1.2, s), 0.06 * wave(f, 1.6, s), 0), ch) } }),
  call: (f, s, mate, ch) => ({ v: 1.0, step: 0.62, look: [mate, -2], twist: mate * 0.35, arms: { [mate > 0 ? 'l' : 'r']: held(shift((mate > 0 ? L : R).hail, 0, 0.05 * wave(f, 1.9, s), 0.17 * wave(f, 1.9, s)), ch) } }),
  hurry: (f, s, mate) => ({ v: 2.1, step: 0.86, look: [mate * 0.3, -2], lean: 9, swing: 27 }),
};

/** a runner's arm thrown up and forward: come on */
export const callOn = (s, f, seed, chest) => held(shift((s === 'l' ? L : R).hail, 0, 0.04 * wave(f, 2.2, seed), 0.12 + 0.14 * wave(f, 2.2, seed)), chest);

// A group: the road it means, where its middle is as the lens sees it (degrees
// right of the middle, metres away), and who is in it. Members: who, act,
// [metres right, metres further off] from the middle, what they wear. One with
// a walk reaches that place at their first running step; the others stand there
// and face the middle of the group.
const p = (who, act, off, o = {}) => ({ who, act, off, ...o });
export const GROUPS = [
  { road: 'n', at: [0.5, 5.3], of: [p('you', 'listen', [-0.62, -0.1]), p('scout', 'urge', [0.62, 0.15], { hair: 'tail', tint: 'teal' })] },
  { road: 'w', at: [-19, 6.3], of: [p('broad', 'stroll', [-0.5, 0.3], { gear: ['pack'], tint: 'deep' }), p('child', 'hurry', [0.75, -0.25], { hair: 'bun', tint: 'rose' }), p('strong', 'chat', [0.3, 0.75], { hair: 'tail', tint: 'pale' })] },
  { road: 'ne', at: [16.5, 6.9], of: [p('gown', 'tell', [-0.6, 0.05], { tint: 'violet' }), p('lanky', 'laugh', [0.55, 0.25], { hair: 'crop', tint: 'pale' })] },
  { road: 'e', at: [29.5, 6.9], of: [p('teen', 'call', [0.95, 0.2], { hair: 'crest', tint: 'lime' }), p('small', 'hurry', [-0.45, 0.3], { tint: 'rose' })] },
  { road: 'sw', at: [-32, 7.6], of: [p('old', 'urge', [0.65, 0.1], { hair: 'bun', tint: 'violet' }), p('tall', 'listen', [-0.55, 0.2], { hair: 'tail', tint: 'teal' }), p('child', 'bounce', [0, -0.6], { hair: 'tail', tint: 'lime' })] },
  { road: 'nw', at: [-9.2, 8.4], of: [p('giant', 'stroll', [-0.45, 0.2], { hair: 'crop', tint: 'deep' }), p('round', 'chat', [0.45, 0], { hair: 'bun', tint: 'rose' })] },
  { road: 'n', at: [7.8, 9.4], of: [p('tall', 'stroll', [-0.45, 0], { hair: 'tail', tint: 'teal' }), p('scout', 'chat', [0.45, 0.1], { hair: 'bun', tint: 'plain' }), p('child', 'hurry', [0.1, -0.95], { hair: 'tail', tint: 'lime' })] },
  { road: 'ne', at: [24.5, 10.2], of: [p('strong', 'call', [0.9, 0.6], { tint: 'rose' }), p('old', 'hurry', [-0.5, 0], { gear: ['staff'], tint: 'violet' }), p('small', 'hurry', [-1.4, 0.3], { tint: 'deep' })] },
  { road: 'w', at: [-23.5, 11], of: [p('lanky', 'call', [-1, 0.1], { hair: 'crest', tint: 'lime' }), p('gown', 'hurry', [0.35, 0.1], { tint: 'pale' }), p('teen', 'hurry', [1.2, 0.5], { hair: 'tail', tint: 'deep' })] },
  { road: 'nw', at: [-1.8, 12.4], of: [p('broad', 'call', [-0.8, 0.8], { hair: 'crop', tint: 'plain' }), p('teen', 'hurry', [0.4, 0], { hair: 'crest', tint: 'teal' }), p('round', 'hurry', [1.3, 0.2], { tint: 'rose' })] },
  { road: 's', at: [-13.5, 12.6], of: [p('scout', 'chat', [-0.45, 0], { hair: 'crop', tint: 'violet' }), p('giant', 'stroll', [0.5, 0.1], { tint: 'pale' })] },
  { road: 'se', at: [13.5, 13.4], of: [p('gown', 'chat', [-0.45, 0], { hair: 'bun', tint: 'teal' }), p('lanky', 'stroll', [0.45, 0.1], { hair: 'tail', tint: 'deep' }), p('child', 'hurry', [1.2, -0.3], { tint: 'rose' })] },
  { road: 'e', at: [31, 13.2], of: [p('broad', 'stroll', [-0.4, 0], { gear: ['cape'], tint: 'plain' }), p('tall', 'chat', [0.5, 0.2], { hair: 'bun', tint: 'lime' })] },
  { road: 'sw', at: [-32.5, 13.4], of: [p('strong', 'stroll', [-0.4, 0.1], { hair: 'tail', tint: 'teal' }), p('small', 'chat', [0.45, 0], { tint: 'pale' }), p('child', 'hurry', [1.3, 0.3], { hair: 'bun', tint: 'lime' })] },
];
export const TINTS = { plain: [1, 1, 1], teal: [0.72, 1.14, 1.0], violet: [1.28, 0.82, 1.18], rose: [1.42, 0.9, 0.92], lime: [0.98, 1.16, 0.74], deep: [0.66, 0.78, 1.12], pale: [1.25, 1.2, 1.08] };
