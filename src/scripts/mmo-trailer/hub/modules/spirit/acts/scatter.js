// 81-84 s, dawn: forty of them where the roads cross. They look about, then
// one goes, and then all do, along the eight ways out, and turn to light as
// they run. What they leave behind is the star the next shot begins with.
import * as THREE from 'three';
import { heightAt } from '../../../core/ground.js';
import { run, stand } from '../../people/villagers.js';
import { Figure, V } from '../figure.js';
import { Pool } from '../glow.js';
import { clamp, drift, step, trail } from '../motion.js';
import { CROWD } from '../score.js';
import { Drift, History, Trails } from '../wisps.js';

const A = -20, B = 96, DEG = 180 / Math.PI, LAST = 42; // frames from the first step till there is only light
const bend = (d) => ((d + 540) % 360 + 360) % 360 - 180;
const mix = (a, b, k) => (a == null || b == null ? (k < 0.5 ? a ?? b : b ?? a) : typeof a === 'number' ? a + (b - a) * k : a.isQuaternion ? a.clone().slerp(b, k) : a.isVector3 ? a.clone().lerp(b, k) : Array.isArray(a) ? a.map((x, i) => mix(x, b[i], k)) : Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((n) => [n, mix(a[n], b[n], k)])));

/** a road as a line you can ask for the place so many metres along */
function route(pts) {
  const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const raw = (s) => { let i = 0; while (i < pts.length - 2 && s > at[i + 1]) i++; const k = (s - at[i]) / (at[i + 1] - at[i]); return [0, 1].map((c) => pts[i][c] + (pts[i + 1][c] - pts[i][c]) * k); };
  return (s) => { const o = [0, 0]; for (const d of [-3, -1.5, 0, 1.5, 3]) raw(Math.max(0, s + d * Math.min(1, s / 4))).forEach((v, c) => { o[c] += v / 5; }); return o; }; // corners are cut as a runner cuts them
}
/** metres run, t seconds after the first step: a push, a run, and then more than a run */
const far = (t) => (t <= 0 ? 0 : 1.7 * t + 3.4 * t * t / (1 + 0.16 * t) + 75 * Math.max(0, t - 0.6) ** 2.5);

export default function scatter(root, ctx) {
  const r = ctx.rng('scatter'), names = ['tall', 'small', 'broad', 'child', 'old', 'strong'], ways = CROWD.ways.map(route), all = [], spots = [];
  // places: a loose ring of knots, never on top of each other, and clear of the lens
  for (let n = 0; spots.length < CROWD.count && n < 20000; n++) { const a = r() * 6.283, d = CROWD.radius * Math.sqrt(r()), p = [CROWD.at[0] + Math.cos(a) * d, CROWD.at[1] + Math.sin(a) * d]; if (spots.length === 0) { spots.push(CROWD.you.slice()); continue; } if (Math.hypot(p[0] - CROWD.lens[0], p[1] - CROWD.lens[1]) > 3.4 && !(Math.abs(p[0] - 2.4) < 1.3 && p[1] < CROWD.you[1]) && spots.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > (n < 9000 ? 1.45 : 1.1))) spots.push(p); }
  // each takes the road that lies nearest to where they stand, five to a road
  const room = ways.map(() => Math.ceil(CROWD.count / ways.length)), way = spots.map(() => -1); way[0] = CROWD.first; room[CROWD.first]--;
  const wants = spots.flatMap((p, i) => (i ? ways.map((w, j) => { const q = w(11); return [Math.hypot(p[0] - q[0], p[1] - q[1]), i, j]; }) : [])).sort((a, b) => a[0] - b[0]);
  for (const [, i, j] of wants) if (way[i] < 0 && room[j] > 0) { way[i] = j; room[j]--; }

  spots.forEach((at, i) => {
    const name = i ? names[Math.floor(r() * names.length)] : 'you', size = i ? r.range(0.93, 1.08) : 1, seed = r() * 40, w = ways[way[i]]; let s0 = 0, best = 1e9;
    for (let s = 0; s < 14; s += 0.1) { const q = w(s), d = Math.hypot(q[0] - at[0], q[1] - at[1]); if (d < best) { best = d; s0 = s; } }
    const q0 = w(s0), off = [at[0] - q0[0], at[1] - q0[1]], lane = r.range(-1, 1) * 1.1, fast = r.range(0.9, 1.12), go = i ? Math.max(CROWD.go + 4, CROWD.go + 3 + 13 * (0.25 * r() + 0.75 * clamp(Math.hypot(at[0] - CROWD.you[0], at[1] - CROWD.you[1]) / 11))) : CROWD.go;
    const place = (f) => { const d = far((f - go) / 30 * fast), k = Math.exp(-d / 6), p = w(s0 + d), q = w(s0 + d + 0.4), n = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + off[0] * k - (q[1] - p[1]) / n * lane * (1 - k), p[1] + off[1] * k + (q[0] - p[0]) / n * lane * (1 - k), d]; };
    const a0 = place(go + 4), a1 = place(go + 13), road = Math.atan2(a1[0] - a0[0], a1[1] - a0[1]) * DEG, toLens = Math.atan2(CROWD.lens[0] - at[0], CROWD.lens[1] - at[1]) * DEG;
    const mood = r(), face = i === 0 ? toLens - 8 : mood < 0.4 ? toLens + r.range(-38, 38) : mood < 0.72 ? road + r.range(-30, 30) : r.range(-180, 180), hip = r() < 0.14 ? (r() < 0.5 ? 'l' : 'r') : null;
    const still = { apart: r.range(0.07, 0.15), weight: r.range(-1.3, 1.3), stride: r.range(-0.11, 0.13), lean: r.range(-1, 6), tip: r.range(-3, 3), twist: r.range(-17, 17) }, peer = [r.range(-34, 34), r.range(-12, 8)], notice = r.range(-6, 12);
    const arms = Object.fromEntries(['l', 'r'].map((s) => [s, hip === s ? { ahead: -16, out: 38, bend: 82, curl: [0.4, 0.7, 0.7, 0.7, 0.7] } : { ahead: r.range(-4, 14), out: r.range(5, 12), bend: r() < 0.15 ? r.range(60, 88) : r.range(8, 34), curl: [0.25, 0.3, 0.36, 0.42, 0.48].map((c) => c * r.range(0.7, 1.4)) }]));
    const g = new Figure(ctx.set, root, { name, size, own: i === 0, hair: i ? 0.0021 : 0.0013, shade: 0.3 }), { body } = g;
    const pose = (f) => {
      const k = step(go - 3, go + 9, f), low = step(go - 12, go - 1, f) * (1 - k), [x, z, d] = place(f), p = place(f - 0.6), q = place(f + 0.6), heading = Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.02 ? Math.atan2(q[0] - p[0], q[1] - p[1]) * DEG : road;
      const turned = step(go - 13, go + 5, f), yaw = face + bend(heading - face) * turned, seen = step(notice, notice + 11, f), ahead = clamp(bend(road - yaw), -70, 70), look = [(peer[0] * (1 - seen) + clamp(bend(toLens - yaw), -60, 60) * 0.35 * seen) * (1 - step(go - 22, go - 10, f)) + ahead * step(go - 22, go - 10, f) * (1 - k), (peer[1] * (1 - 0.6 * seen) + 2 * drift(f, seed)) * (1 - k)];
      let one; if (k < 1) { body.then = (o) => { // turning round is done in three steps: one foot, the other, the first again
        const u = clamp((f - go + 13) / 18), D = bend(heading - face), part = (a) => step(a, a + 1, u * 3), air = (a) => Math.sin(Math.PI * clamp(u * 3 - a)) * clamp(Math.abs(D) / 50), to = { l: D * (0.6 * part(0) + 0.4 * part(2)), r: D * part(1) }, up = { l: air(0) + air(2), r: air(1) };
        for (const s of 'lr') { const q = o.feet[s], by = clamp(to[s] - D * turned, -75, 75); q.at.applyAxisAngle(V(0, 1, 0), by / DEG).y += 0.07 * up[s]; q.yaw += by; q.pitch += 24 * up[s]; } return (one = o); }; const lift = { l: { ...arms.l }, r: { ...arms.r } }; for (const s of 'lr') lift[s].ahead += 2.5 * drift(f, seed + (s === 'l' ? 3 : 5)) + (s === 'l' ? -22 : 14) * low; stand(body, f, seed, { ...still, bend: 0.055 * low, lean: still.lean + 13 * low, look, arms: lift }); }
      const t = (f - go) / 30; if (k > 0) { body.then = (o) => { o.arms.l.ahead *= 1.05; if (d > 1) { o.chest.premultiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.14 * clamp(t))); } return one ? mix(one, o, k) : o; }; run(body, { from: [0, 0], dir: [0, 1], speed: 1, step: 1.02 + 0.5 * clamp(d / 9), phase: seed % 1, look: [0, 0] }, 0.35 * 0 + d / size); }
      body.push(V(x, heightAt(x, z), z), yaw, size);
    };
    const was = new History(g, pose, A, B), lag = trail((f) => { pose(f); return body.where('head'); }, A, Math.min(B, go + LAST), { most: 0.16 });
    const off_ = new Drift(root, g, was, r, { count: i ? 240 : 700, size: i ? 0.0032 : 0.002, life: 1.2, wind: [0.2, -0.09], rise: 0.14 });
    const hue = i ? r.pick([0.95, 0.8, 0.6, 0.3, 0.1]) : 1, ribbons = [new Trails(root, was, g, r, { width: 0.016, glow: 0.55, hue, least: 0.0005 }), new Trails(root, was, g, r, { bones: ['spine_01'], width: 0.14, glow: 0.42, hue, least: 0.0016 }), new Trails(root, was, g, r, { bones: ['pelvis'], width: 1.5, glow: 0.09, hue: 0.9, least: 0.012, order: 3980, ground: true })];
    for (const t of ribbons) { t.U.uStart.value = go; t.glow = t.U.uBright.value; t.hue = t.U.uHue.value; }
    all.push({ g, pose, place, go, lag, off: off_, ribbons, seed, pool: new Pool(root, heightAt, { cells: 10, reach: 1.3, lift: 0.03 }), own: i === 0, blink: i ? r() * 80 : 30, lit: i ? r.range(0.58, 0.82) : 0.8 });
  });

  return { update(f) {
    const high = step(10, 120, ctx.camera(f).p.y);
    const flies = root.parent?.getObjectByName('butterflies'); if (flies) flies.visible = false; // too early in the day
    const eye = ctx.camera(f).p; all.forEach((s) => { s.pose(f); s.d = s.g.body.where('head').distanceTo(eye); });
    [...all].sort((a, b) => b.d - a.d).forEach((s, i) => {
      const { g, go } = s, t = f - go, gone = step(24, LAST, t), here = t < LAST, [x, z] = s.place(f); g.rank(i); g.show(here);
      for (const l of s.ribbons) { l.update(f); l.U.uBright.value = l.glow * (1 - 0.84 * high); l.U.uHue.value = l.hue + (1.25 - l.hue) * 0.75 * high; } s.off.update(f, 9); s.off.U.uStop.value = go + LAST; s.pool.update(x, z, 0.17 * (1 - step(6, 22, t)));
      if (!here) return; const b = (f + s.blink) % 88, look = t > -14 ? null : eye;
      g.settle({ t: f / 30 + s.seed, look, lag: s.lag(f), gone: gone * 0.95, gain: s.lit * (1 + 0.7 * step(4, 22, t)), pulse: Math.sin(f / 30 * 2 + s.seed), face: s.own ? { blink: Math.exp(-(((b - 60) / 2) ** 2)), smile: 0.8, browIn: 0.2, part: 0.2 } : undefined }); g.cast(ctx.sample);
    });
  } };
}
