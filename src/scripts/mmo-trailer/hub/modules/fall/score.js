// The fall, frame by frame (0-143): where you are, which way you face, when
// each pane breaks, when the cloud closes and opens, when your hands turn.
import * as THREE from 'three';
import { turn, vec } from '../earth/people.js';
import { eye as before, GOLDEN } from '../earth/score.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t;
export const MOTES = 5400;
export const PANES = [26, 36, 48]; // the frame each pane of glass breaks on
/** 1 where the puddle leaves off, 0 once the fall is its own: the lens, the sky and the way the picture is developed all go over together */
export const join = (f) => 1 - ease(2, 40, f);
/** how far the land below has gone over to the one with roads: the puddle still shows it without */
export const roads = (f) => ease(1, 24, f);
const DECK = [1750, 2560];

/** how high you are, in metres: a steady drop, faster as the village comes up, then the light catches you */
const RATE = 29, RUSH = 38, SEEN = 88, CAUGHT = 126;
export function height(f) {
  const g = clamp(f, SEEN, CAUGHT) - SEEN, n = CAUGHT - SEEN, m = 22, e = clamp(f - CAUGHT, 0, m);
  return 4300 - RATE * Math.min(f, SEEN) - (RATE * g + (RUSH - RATE) * g * g / (2 * n)) - (RUSH * e - (RUSH - 4) * e * e / (2 * m));
}
/** how steeply you look down, before the shaking */
const gaze = (f) => lerp(lerp(85, 66, ease(34, 90, f)), 70, ease(100, 143, f));
export function place(f) { return vec(lerp(-150, 0, ease(0, 100, f)) + 30 * Math.sin(f * 0.031) * (1 - ease(70, 110, f)), height(f), lerp(430, 12 + height(f) / Math.tan(gaze(f) * Math.PI / 180), ease(34, 92, f))); }

/** your eyes; the hub's camera stays near the origin and only shakes */
/** where the puddle left your eyes, going on as it was: its place on the road, its turn, its lens */
export const carried = (f) => before(6 + f / 30);
export function eye(f) {
  const own = steady(f), k = ease(0, 44, f); if (k >= 1) return own;
  const was = carried(f); return { p: own.p.multiplyScalar(k), q: was.q.slerp(own.q, k), fov: lerp(was.fov, own.fov, k) };
}
function steady(f) {
  const sh = 1 - 0.55 * ease(80, 125, f), n = (a, b) => Math.sin(f * a + b) * 0.6 + Math.sin(f * a * 2.3 + b * 3.1) * 0.4;
  const pitch = -gaze(f) + 2.2 * sh * n(0.13, 1), yaw = lerp(-5, 2, ease(0, 100, f)) + 2.4 * sh * n(0.11, 4), roll = lerp(11, 0, ease(0, 84, f)) + 4.2 * sh * n(0.085, 2) * (1 - 0.5 * ease(60, 90, f));
  let jolt = 0; for (const p of PANES) { const a = f - p; if (a > 0) jolt += 0.7 * Math.exp(-a * 0.35) * Math.sin(a * 1.1); }
  const buffet = ease(50, 62, f) * (1 - ease(78, 92, f));
  const p = vec(0.010 * n(0.5, 0) * sh + 0.006 * buffet * Math.sin(f * 2.3), 0.012 * n(0.43, 3) * sh - 0.008 * jolt, 0.008 * n(0.37, 5) * sh + 0.006 * buffet * Math.sin(f * 2.9 + 1));
  const q = turn(vec(0, 1, 0), yaw + 0.3 * jolt).multiply(turn(vec(1, 0, 0), pitch + 0.8 * jolt + 0.4 * buffet * Math.sin(f * 2.1))).multiply(turn(vec(0, 0, 1), roll + 0.5 * buffet * Math.sin(f * 1.7)));
  return { p, q, fov: fov(f) };
}
const fov = (f) => lerp(66, 55, ease(70, 126, f));

/** the lens the land is photographed with: where you are, without the shaking, and wider, so that the shaking stays inside it */
export function wide(f) {
  const q = turn(vec(0, 1, 0), lerp(-5, 2, ease(0, 100, f))).multiply(turn(vec(1, 0, 0), -gaze(f))).multiply(turn(vec(0, 0, 1), lerp(11, 0, ease(0, 84, f))));
  return { p: place(f).toArray(), q: q.toArray(), fov: fov(f) + 7 };
}
export const frames = (count) => [...Array(count + 1)].map((_, f) => { const { p, q, fov } = eye(f); return { p: p.toArray(), q: q.toArray(), fov }; });
/** the focus goes from your hands to the land, once you see it */
export const focus = (f) => 1.1 + 12 * ease(82, 100, f);

// ---- the panes: sheets of glass that fall with you, a little slower, until you catch them up
const AHEAD = 0.85, CATCH = 1.0; // metres in front of your eyes where it breaks; metres a frame you gain on it
export function paneAt(i, f) {
  const s = f - PANES[i], e = eye(PANES[i]), d = vec(0, 0, -1).applyQuaternion(e.q);
  const q = e.q.clone().multiply(turn(vec(1, 0, 0), [15, -13, 11][i])).multiply(turn(vec(0, 1, 0), [-13, 10, 14][i])).multiply(turn(vec(0, 0, 1), [14, -24, 38][i]));
  const hit = [[0.42, -0.30], [-0.40, -0.26], [0.36, 0.22]][i], x = vec(1, 0, 0).applyQuaternion(e.q), y = vec(0, 1, 0).applyQuaternion(e.q); // where it is struck, off to one side of what you are looking at
  return { lens: [-hit[0], -hit[1]], on: s > -9 && s < 18, s, show: ease(-9, -4, s) * (1 - ease(13, 18, s)), m: new THREE.Matrix4().compose(e.p.clone().addScaledVector(d, AHEAD + Math.max(0, -s) * CATCH).addScaledVector(x, hit[0]).addScaledVector(y, hit[1]), q, vec(1, 1, 1)) };
}

/** light: the puddle's late gold at first, the village's clear day by the time you see it */
export function look(k, f) {
  const t = ease(4, 80, f), end = { uSunC: [5.2, 4.6, 3.7], uTop: [0.10, 0.27, 0.66], uLow: [0.62, 0.76, 0.92], uGold: [0.95, 0.82, 0.60] };
  k.uSunD.value.set(0.821, 0.438, -0.366).normalize();
  for (const n in end) k[n].value.set(...GOLDEN[n].map((x, i) => lerp(x, end[n][i], t)));
  if (k.uDeep) k.uDeep.value = join(f);
  k.uDeck.value.set(DECK[0], DECK[1], 0.52, 0.028); if (k.uHeap) k.uHeap.value.set(place(66).x, place(66).z - 160, 0.55); if (k.uDeck2) k.uDeck2.value.set(250, 760, 0.45, 0.014); k.uDrift.value.set(f * 0.6 + 900, 0, 3300); k.uAir.value = lerp(0.00006, 0.00005, t) * (1 - 0.65 * ease(82, 104, f)); // the air clears as you see where you are going
  [[-420, 3350, -240, 70], [560, 3050, -420, 95], [-620, 2900, 260, 80], [300, 1500, -520, 40], [-640, 1420, 160, 46], [780, 1380, 420, 52]].forEach(([x, y, z, r], i) => k.uIsle.value[i].set(x, y, z, r)); k.uIsles.value = 6;
}

/** how far the light has come up your arms, and how bright it all is */
export function shine(f) {
  const inCloud = ease(55, 64, f) * (1 - ease(76, 88, f)), end = ease(130, 143, f);
  return {
    turn: lerp(-0.08, 0.60, clamp((f - 58) / 46)) + 0.65 * ease(98, 124, f), spark: ease(58, 72, f) * (1 - 0.7 * ease(112, 140, f)), bead: ease(0, 24, f) * (1 - ease(34, 58, f)), splint: 0.34 * ease(6, 30, f),
    fog: ease(57, 67, f) * (1 - ease(79, 91, f)), mist: 0.15 * inCloud + 0.55 * end, mistC: [lerp(1.0, 1.35, end), lerp(1.02, 1.30, end), lerp(1.06, 1.06, end)], white: 0.94 * end ** 1.6, whiteC: [1.62, 1.50, 1.24],
  };
}

/** arms out ahead of you, fingers wide against the wind */
export function hands(body, f, ctx) {
  const e = eye(f), wind = (i, k, s) => 0.05 * Math.sin(f * 0.9 + i * 1.3 + k * 0.8 + s * 2.1) * (1 - 0.6 * ease(90, 130, f)) * k;
  const reach = ease(8, 34, f), look_ = ease(86, 112, f), arm = (s) => {
    const side = s === 'l' ? 1 : -1, j = (a, b) => Math.sin(f * a + b + side) * 0.012;
    const open = vec(side * lerp(0.13, 0.07, look_) + j(0.21, 0), lerp(-0.62, 0.02, reach) - 0.015 * look_ + j(0.17, 2), lerp(0.20, 0.47, reach) - 0.03 * look_ + j(0.13, 4));
    return {
      hand: open, pole: vec(side * 0.9, -0.75, -0.15), shrug: 4, curl: [0.15, 0.10, 0.06, 0.12, 0.2].map((c) => c + 0.16 * look_), spread: lerp(0.13, 0.07, look_), wave: (i, k) => wind(i, k, side),
      point: vec(side * lerp(0.10, -0.16, look_), lerp(0.62, 0.80, look_), lerp(0.78, 0.55, look_)), palm: vec(side * lerp(-0.12, -0.35, look_), lerp(-0.72, -0.45, look_), lerp(0.66, 0.75, look_)),
    };
  };
  const id = new THREE.Quaternion();
  body.pose({ pelvis: { p: body.h('pelvis').clone(), q: id }, back: id, chest: id, neck: id, head: id, feet: { l: { at: body.h('foot_l').clone(), pitch: 0 }, r: { at: body.h('foot_r').clone(), pitch: 0 } }, arms: { l: arm('l'), r: arm('r') } });
  // hang the body from the eyes: its +z is where you look, its left is your left
  const eyes = body.h('head').clone().add(vec(0, 0.07, 0.07)), face = e.q.clone().multiply(turn(vec(0, 1, 0), 180));
  body.push(vec(), 0); const world = new THREE.Matrix4().compose(e.p, face, vec(1, 1, 1)).multiply(new THREE.Matrix4().makeTranslation(-eyes.x, -eyes.y - 0.0, -eyes.z));
  const out = body.skeleton.boneMatrices, m = new THREE.Matrix4(); for (let i = 0; i < out.length; i += 16) m.fromArray(out, i).premultiply(world).toArray(out, i);
  body.skeleton.boneTexture.needsUpdate = true; body.world = world;
}
