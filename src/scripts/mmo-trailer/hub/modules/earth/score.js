// Who does what, and when. T is seconds since the first Earth frame (90 in the
// film), so the crossing (0-2.4) and the puddle (2.4-6.0) are one stretch of time.
import * as THREE from 'three';
import { turn, vec } from './people.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t;
export const P0 = 72 / 30, pf = (T) => (T - P0) * 30; // frames into the puddle shot
export const PUDDLE = [1.0, 0, 0, 0.70];              // where it lies, and how big

/** from a (moving at va a second) to rest at b, in n frames: so the look down carries on from the walk */
const settle = (g, n, a, va, b) => { const u = clamp(g / n), w = 1 - u; return a * w * w * (1 + 2 * u) + va * n / 30 * u * w * w + b * u * u * (3 - 2 * u); };

/** how the hub takes the picture at night: none of its own sun or sky, a slow lens, more glow */
export const NIGHT = { sun: { base: 'day', power: 0 }, sky: { base: 'day', light: 0, exposure: 1.12, bloom: 0.15 }, near: 0.06, far: 420, shutter: 0.5, shadow: { near: 1, far: 2 } };

// ---- the strangers: from [x, z], dir, speed, and the hand with the umbrella
const BLACK = { tint: [0.10, 0.10, 0.115], through: 0.10, r: 0.60 }, NAVY = { tint: [0.10, 0.16, 0.30], through: 0.35 }, RED = { tint: [0.62, 0.06, 0.05], through: 0.65, r: 0.55 }, PALE = { tint: [0.78, 0.82, 0.86], through: 0.95, r: 0.52 }, TEAL = { tint: [0.08, 0.36, 0.36], through: 0.55 };
export const CROWD = [
  { who: 'suit', from: [0.0, -5.75], dir: [-0.045, 1], speed: 1.32, step: 0.76, phase: 0.1, hold: 'l', carry: 'r', umbrella: BLACK, tilt: [7, 4], look: [5, 6] },
  { who: 'coat', from: [2.55, -0.3], dir: [-0.06, 1], speed: 1.26, step: 0.67, phase: 0.55, hold: 'l', umbrella: PALE, coat: true, tilt: [8, 3], look: [-6, 8], lift: 0.04 },
  { who: 'jacket', from: [3.7, -1.9], dir: [-0.10, -1], speed: 1.12, step: 0.71, phase: 0.3, look: [-14, 3], swing: 12 },
  { who: 'skirt', from: [3.05, -1.75], dir: [-0.10, -1], speed: 1.12, step: 0.64, phase: 0.72, hold: 'r', umbrella: RED, coat: true, tilt: [5, 3], look: [10, 2] },
  { who: 'old', from: [-6.3, -8.4], dir: [1, 0.02], speed: 1.02, step: 0.6, phase: 0.2, hold: 'r', umbrella: BLACK, coat: true, lean: 6, look: [0, 8] },
  { who: 'woman', from: [4.9, -9.0], dir: [-1, -0.03], speed: 1.35, step: 0.68, phase: 0.8, hold: 'r', umbrella: TEAL, look: [0, 4] },
  { who: 'young', from: [6.4, -7.5], dir: [-1, 0.06], speed: 2.0, step: 0.86, phase: 0.05, lean: 8, swing: 26, look: [0, 12] },
  { who: 'coat', from: [-1.9, -9.8], dir: [1, 0], speed: 1.22, step: 0.67, phase: 0.45, hold: 'l', umbrella: NAVY, coat: true, tint: [0.55, 0.6, 0.75], look: [0, 5] },
  { who: 'suit', from: [-5.2, -6.9], dir: [0.55, 1], speed: 1.36, step: 0.77, phase: 0.62, hold: 'r', carry: 'l', umbrella: NAVY, tint: [1.3, 1.1, 0.9], tilt: [8, 3], look: [4, 5] },
];

/** the rain's own clock: it runs, slows, and stops in the air. Returns [clock, speed] */
const STOP = P0 + 30 / 30, HANG = 13 / 30;
export function rainClock(T) {
  const u = clamp((T - STOP) / HANG), drift = Math.max(0, T - STOP - HANG) * 0.004;
  return [Math.min(T, STOP) + HANG * (u - u ** 3 + u ** 4 / 2) + drift, 1 - u * u * (3 - 2 * u)];
}

// ---- your eyes
const STEP = 18 / 30;
/** the knock of a heel through the body: down fast, up slow */
const knock = (T, at) => { const a = T - at; return a < 0 ? 0 : Math.exp(-a * 13) * Math.sin(Math.min(a * 26, Math.PI)); };
export function eye(T) {
  const g = pf(T), p = vec(1.02, 1.64, 0);
  const still = 1 - ease(4, 34, g), beat = (T - 0.3) / STEP; // heels at 9, 27, 45, 63 and, in the puddle shot, 9
  p.z = g < 0 ? 4.75 - 1.25 * T : settle(g, 24, 1.75, -1.25, 0.66);
  let pitch = g < 0 ? lerp(-2.5, -31, ease(1.15, 2.75, T) * 1.0) : settle(g, 26, -27.5, -18.3, -64), yaw = g < 0 ? lerp(5.5, 0.5, ease(0.2, 2.3, T)) : lerp(0.5, 0, ease(0, 20, g)), roll = 0;
  let fov = lerp(47, 56, ease(0, 26, g));
  // weight: up over the standing leg, down between steps, and a lean from foot to foot
  p.y += still * (0.021 * -Math.cos(beat * 2 * Math.PI) - 0.004); p.x += still * 0.019 * Math.cos(beat * Math.PI); roll += still * 0.55 * Math.cos(beat * Math.PI + 0.4); yaw += still * 0.45 * Math.sin(beat * Math.PI + 0.3);
  for (const k of [9, 27, 45, 63, 81]) { const n = knock(T, k / 30); p.y -= n * 0.011; pitch -= n * 0.55; roll += n * 0.2 * (k % 4 === 1 ? 1 : -1); }
  // a breath, never quite still
  p.y -= 0.14 * ease(2, 32, g); p.y += 0.004 * Math.sin(T * 1.9); p.x += 0.006 * Math.sin(T * 1.13 + 1); pitch += 0.22 * Math.sin(T * 1.7 + 0.4); yaw += 0.25 * Math.sin(T * 1.27);
  // the crack makes you start; then the ground is gone
  const hit = T - (P0 + 54 / 30); if (hit > 0) { pitch += 1.6 * Math.exp(-hit * 6) * Math.sin(hit * 17); p.y += 0.03 * ease(0, 0.25, hit) * (1 - ease(0.3, 1.1, hit)); p.z += 0.05 * ease(0, 0.3, hit); }
  const shake = ease(72, 90, g) * (1 - ease(91, 96, g)); p.x += 0.005 * shake * Math.sin(T * 71); p.y += 0.005 * shake * Math.sin(T * 83 + 1); roll += 0.35 * shake * Math.sin(T * 63);
  const d = drop(T); p.y -= d; p.z -= 0.10 * ease(90, 102, g) + d * 0.10; pitch -= 17 * ease(90, 106, g); roll += 9 * ease(91, 108, g) ** 1.4; fov += 12 * ease(91, 107, g);
  const q = turn(vec(0, 1, 0), yaw).multiply(turn(vec(1, 0, 0), pitch)).multiply(turn(vec(0, 0, 1), roll));
  return { p, q, fov };
}
/** how far you have fallen */
export const drop = (T) => { const a = Math.max(0, pf(T) - 90.5) / 30; return 0.5 * 25 * a * a; };

/** what the eye is sharp on: the people, then, as you notice it, the puddle; after the drop, what lies below */
export function focus(T) {
  const g = pf(T), { p } = eye(Math.min(T, P0 + 3)), reach = Math.hypot(p.y, p.z);
  return g < 95 ? lerp(6.6 - T * 0.9, reach, ease(44, 70, T * 30)) : reach + (g - 95) ** 2 * 0.25;
}

/** a shot's camera as a list the hub can read */
export const frames = (from, count) => [...Array(count + 1)].map((_, f) => { const { p, q, fov } = eye((from + f) / 30); return { p: p.toArray(), q: q.toArray(), fov }; });

// ---- your own body, for your shoes and for the mirror
export function you(body, T) {
  const g = pf(T); if (g < 0) return { seen: false, cut: 0 };
  const a = clamp((g + 4) / 13), y0 = body.h('foot_l').y, s = a * a * (3 - 2 * a), still = ease(-2, 16, g), d = drop(T);
  const swing = vec(-0.10, y0 + 0.11 * Math.sin(Math.PI * a) ** 1.3 * (1 - a * 0.5), lerp(-0.62, 0.0, s)), lean = lerp(5, 17, ease(0, 30, g)), q = (x, y = 0, z = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180, 'YXZ'));
  const b = clamp((g - 9) / 12), sb = b * b * (3 - 2 * b); // the left foot comes up beside the right one
  const k = ease(90, 104, g), kick = Math.sin(T * 9) * k;
  const feet = { l: { at: vec(0.10, y0 + 0.05 * k + 0.07 * Math.sin(Math.PI * b), lerp(-0.60, -0.05, sb) - 0.16 * k), pitch: 24 * k + 22 * (1 - sb), yaw: 9 }, r: { at: swing.add(vec(0, 0.1 * k, 0.02 - 0.05 * k + 0.05 * kick)), pitch: lerp(lerp(35, -16, ease(0.1, 0.75, a)), 0, ease(0.93, 1, a)) + 18 * k, yaw: -8 } };
  const pel = body.h('pelvis').clone().add(vec(0.02 * (1 - still), -0.02 - 0.03 * (1 - still) - 0.03 * k, lerp(-0.33, -0.03, still)));
  const arm = { ahead: 8 + 30 * k, out: 11 + 35 * k, bend: 24, curl: [0.3, 0.3, 0.35, 0.4, 0.45] };
  body.pose({ pelvis: { p: pel, q: q(3) }, feet, back: q(0), chest: q(lean), neck: q(lean + 14), head: q(lean + 30), arms: { l: { ...arm }, r: { ...arm, ahead: 4 + 34 * k } } });
  body.push(vec(1.0, -d, 0.87 + 0.75 * k), 180);
  return { seen: true, cut: 0.62 - d };
}

/** you, leaning over the water, as the water sees you: from below and in front, the head over the shoulders */
export function reflected(body, from, T) {
  const q = (x, y = 0, z = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x * Math.PI / 180, y * Math.PI / 180, z * Math.PI / 180, 'YXZ')), g = pf(T), sway = Math.sin(T * 5.2) * (1 - ease(4, 34, g)), gasp = ease(54, 60, g) * (1 - ease(70, 90, g));
  const arm = (o) => ({ ahead: 6, out: 12 + o, bend: 14, curl: [0.3, 0.3, 0.35, 0.4, 0.45] }), y = body.h('foot_l').y;
  body.pose({ pelvis: { p: body.h('pelvis').clone(), q: q(0) }, feet: { l: { at: vec(0.1, y, 0), pitch: 0 }, r: { at: vec(-0.1, y, 0), pitch: 0 } }, back: q(2), chest: q(8, 0, sway * 1.5), neck: q(18, 3), head: q(26 - 5 * gasp, 8 + 2 * Math.sin(T * 0.9), 3 + sway * 2), arms: { l: arm(0), r: arm(3) } });
  body.push(vec(0, 0, 0), 0);
  const h = body.where('head'); from.position.set(h.x + 0.05, h.y - 0.75, h.z + 2.2); from.lookAt(h.x, h.y - 0.17, h.z - 0.02); from.fov = 30; from.updateProjectionMatrix(); from.updateMatrixWorld(true);
  return { at: h.add(vec(0, 0.062, 0.038)), turn: body.r.head };
}

// ---- the puddle and the nine squares
const r01 = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
export function puddleState(T) {
  const g = pf(T), tiles = [];
  const run = (at, len = 6) => ease(at, at + len, g) * 1.06;
  for (let i = 0; i < 9; i++) {
    const cx = i % 3 - 1, cz = Math.floor(i / 3) - 1, s = (k) => r01(i + 1, k) * 2 - 1;
    const loose = ease(74 + r01(i, 5) * 8, 88, g), a = Math.max(0, g - 89 - r01(i, 6) * 3.2 - (cz === 1 ? 1.4 : 0)) / 30;
    const p = vec(PUDDLE[0] + cx * 0.5, -0.035 - loose * (0.006 + 0.022 * r01(i, 1)) - 0.5 * 29 * a * a, PUDDLE[2] + cz * 0.5);
    p.x += (cx * 0.55 + s(7) * 0.25) * a * a * 4; p.z += (cz * 0.45 + s(8) * 0.25) * a * a * 4;
    // then the air gets under them, one after another, and they come up past you (in the next shot), never through you
    const b = Math.max(0, g - 103 - 9 * ((i * 5 + 2) % 9) / 9) / 30;
    if (b > 0) {
      const e = eye(T).p; p.y += 0.5 * 34 * b * b; const dx = p.x - e.x, dz = p.z - e.z, r = Math.hypot(dx, dz) + 1e-3, out = Math.hypot(r, 1.5 * ease(0, 0.5, b)) / r;
      p.x = e.x + dx * out; p.z = e.z + dz * out;
    }
    const tip = loose * 2.4 + (a < 0.6 ? a * a : 0.36 + 1.2 * (a - 0.6)) * 260, q = new THREE.Quaternion().setFromAxisAngle(vec(s(2), s(3) * 0.4, s(4)).normalize(), tip * (0.5 + 0.5 * r01(i, 9)) * Math.PI / 180);
    tiles.push({ p, q });
  }
  const glow = 0.16 * ease(54, 57, g) + 0.22 * ease(60, 72, g) + 0.40 * ease(72, 88, g) + 0.10 * ease(88, 93, g), lightUp = glow + 0.10;
  const step = Math.max(0, T - (P0 + 9 / 30));
  return {
    rip: 1 - ease(34, 48, g), step: [1.08, 0, 0.60, step * (g < 34 ? 1 : 1)], lines: [run(54), run(60), run(66), run(69)], frame: run(71, 8), glow, broken: g > 73.5, show: 1,
    light: [1.0, 0.74, 0.42].map((c) => c * (0.16 + 1.5 * lightUp)), tiles,
    up: [T * 10, 900, -T * 16], ...mirrorOf(T), me: [PUDDLE[0] + lerp(0.10, 0.06, ease(1.2, 3.2, T)) + 0.012 * Math.sin(T * 5.2) * (1 - ease(4, 34, g)), PUDDLE[2] + 0.60 + 0.46 * (1 - ease(1.0, 2.75, T)), 0.60, 1 - ease(86, 89, g)], down: [-150, fallen(108 - g), 430],
    sky: (k) => goldenSky(k, T),
  };
}

/** From far off a puddle shows a sliver of sky, and a sliver of sky is a flat colour. This one shows as much as it will
 * when you stand over it: `wide` is how much its picture is opened up, `tip` which way up that picture is */
function mirrorOf(T) {
  const { p } = eye(T), h = p.y + drop(T), z = Math.max(0.05, p.z - PUDDLE[2]), g = pf(T), across = Math.atan(PUDDLE[3] / Math.hypot(h, z));
  return { tip: Math.atan2(h, z) + lerp(0.035, 0.02, ease(1.6, 3.0, T)), wide: lerp(Math.max(1, Math.tan(0.46) / Math.tan(across)), 1, ease(20, 72, g)) };
}

/** how high you seem to be over the lands, n frames before the fall: it gathers speed until the fall carries on with it */
const fallen = (n) => 4300 + (n < 16 ? 29 * n - 23 * n * n / 32 : 184 + 6 * n);

export const GOLDEN = { uSunC: [6.0, 3.9, 2.0], uTop: [0.10, 0.34, 0.78], uLow: [0.98, 0.66, 0.40], uGold: [1.9, 1.05, 0.42] };
/** late light: what the puddle holds, and what you drop into */
export function goldenSky(k, T) {
  k.uSunD.value.set(0.821, 0.438, -0.366).normalize(); k.uSunC.value.set(...GOLDEN.uSunC);
  for (const n of ['uTop', 'uLow', 'uGold']) k[n].value.set(...GOLDEN[n]);
  k.uDeck.value.set(60, 1020, 0.50, 0.022); k.uDrift.value.set(T * 42 + 2410, 0, -T * 20 + 6140); k.uAir.value = 0.00006; k.uDeep.value = 1;
  const isles = [[-40, 905, -330, 52], [150, 950, -560, 56], [-190, 985, -640, 44], [330, 900, -900, 70], [-420, 900, -1000, 84], [60, 1010, -1250, 60]];
  isles.forEach(([x, y, z, r], i) => k.uIsle.value[i].set(x + T * (14 - i * 5), y + Math.sin(T * 0.6 + i) * 3, z + T * 4, r)); k.uIsles.value = isles.length;
}
