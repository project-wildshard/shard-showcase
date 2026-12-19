// 81-84 s, dawn: three dozen of them where the roads cross, each at something
// of their own. Then one goes, and the going spreads from there, along the eight ways out, and turn to light as
// they run. What they leave behind is the star the next shot begins with.
import * as THREE from 'three';
import { heightAt } from '../../../core/ground.js';
import { run } from '../../people/villagers.js';
import { ACTS, FRONT, MORE, pump, stance, TINTS } from '../crowd.js';
import { Figure, V } from '../figure.js';
import { Pool } from '../glow.js';
import { clamp, drift, step, trail } from '../motion.js';
import { CROWD } from '../score.js';
import { Drift, History, Trails } from '../wisps.js';

const A = -20, B = 96, DEG = 180 / Math.PI, LAST = 42, ROADS = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
const hung = (s) => [0.04 * s, -0.36, 0.16, 0.4 * s, -0.3, -1, 0, -0.5, 0.85, -s, 0, 0, 0.4, 0.6, 0.6, 0.6, 0.6, 0];
const REST = { on: 0, apart: 0.1, stride: 0, toe: [11, 12], heel: { l: 0, r: 0 }, hop: 0, crouch: 0, lean: 2, tip: 0, twist: 0, fore: 0, look: [0, 2], tilt: 0 }, SET = { on: 0.3, apart: 0.09, stride: 0.13, heel: { l: 0, r: 18 }, crouch: 0.075, lean: 17, arms: { l: hung(1), r: hung(-1) } };
// frames from the first step till there is only light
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
  const r = ctx.rng('scatter'), ways = CROWD.ways.map(route), all = [], [lx, lz] = CROWD.lens, sight = Math.atan2(CROWD.aim[0] - lx, CROWD.aim[1] - lz); // a place is so many degrees right of the middle, so many metres off
  const seen = ([a, m]) => { const b = sight - a / DEG; return [lx + Math.sin(b) * m, lz + Math.cos(b) * m]; }, who = FRONT.map((o) => ({ ...o, spot: seen(o.at) }));
  for (let n = 0; who.length < CROWD.count && n < 20000; n++) { // behind them the rest, each where there is room to be seen
    const a = r.range(-35, 36), m = 10.6 + 9 * Math.sqrt(r()), spot = seen([a, m]), i = who.length - FRONT.length, pick = (k, by = 1) => MORE[k][(i * by) % MORE[k].length];
    if (who.every((q) => Math.hypot(q.spot[0] - spot[0], q.spot[1] - spot[1]) > 1.25 && (n > 9000 || Math.abs(q.at[0] - a) > 1.7))) who.push({ who: pick('who', 5), act: pick('acts'), hair: pick('hair'), gear: pick('gear'), tint: pick('tint'), at: [a, m], spot, face: r.range(-100, 100) });
  }
  const spots = who.map((o) => o.spot);
  // each takes the road that lies nearest to where they stand, five to a road
  const room = ways.map(() => Math.ceil(who.length / ways.length)), way = spots.map(() => -1); way[0] = CROWD.first; room[CROWD.first]--;
  const wants = spots.flatMap((p, i) => (i ? ways.map((w, j) => { const q = w(11); return [Math.hypot(p[0] - q[0], p[1] - q[1]), i, j]; }) : [])).sort((a, b) => a[0] - b[0]);
  for (const [, i, j] of wants) if (way[i] < 0 && room[j] > 0) { way[i] = j; room[j]--; }
  // the going runs out from the first as a ring does in water: near ones, then far ones, no two together
  const off0 = spots.map((p, i) => Math.hypot(p[0] - spots[0][0], p[1] - spots[0][1]) + r.range(-1.3, 1.3) - (who[i].act === 'leave' ? 3 : 0)), order = spots.map((_, i) => i).slice(1).sort((a, b) => off0[a] - off0[b]), turnAt = spots.map(() => CROWD.go); order.forEach((i, k) => { turnAt[i] = CROWD.next[0] + (CROWD.next[1] - CROWD.next[0]) * (k / (order.length - 1)) ** 0.85; });

  spots.forEach((at, i) => {
    const one_ = who[i], size = i ? r.range(0.96, 1.05) : 1, seed = i * 1.37 + r(), w = ways[way[i]]; let s0 = 0, best = 1e9;
    for (let s = 0; s < 24; s += 0.1) { const q = w(s), d = Math.hypot(q[0] - at[0], q[1] - at[1]); if (d < best) { best = d; s0 = s; } }
    const q0 = w(s0), off = [at[0] - q0[0], at[1] - q0[1]], lane = r.range(-1, 1) * 1.1, fast = r.range(0.9, 1.12), go = turnAt[i], ant = i ? r.range(4.5, 9) : 12;
    const place = (f) => { const d = far((f - go) / 30 * fast), k = Math.exp(-d / 6), p = w(s0 + d), q = w(s0 + d + 0.4), n = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + off[0] * k - (q[1] - p[1]) / n * lane * (1 - k), p[1] + off[1] * k + (q[0] - p[0]) / n * lane * (1 - k), d]; };
    const a0 = place(go + 4), a1 = place(go + 13), road = Math.atan2(a1[0] - a0[0], a1[1] - a0[1]) * DEG, face = Math.atan2(lx - at[0], lz - at[1]) * DEG + one_.face;
    const meant = one_.to ? ways[ROADS.indexOf(one_.to)](40) : null, to = meant ? bend(Math.atan2(meant[0] - at[0], meant[1] - at[1]) * DEG - face) : 0;
    const g = new Figure(ctx.set, root, { name: one_.who, size, own: i === 0, hair: i ? 0.0021 : 0.0013, shade: 0.3, style: one_.hair, wears: one_.gear, tint: TINTS[one_.tint] }), { body } = g, act = ACTS[one_.act];
    const pose = (f) => {
      const k = step(go - 2, go + 8, f), low = step(go - ant, go - 1, f), [x, z, d] = place(f), p = place(f - 0.6), q = place(f + 0.6), heading = Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.02 ? Math.atan2(q[0] - p[0], q[1] - p[1]) * DEG : road;
      const D = bend(heading - face), turned = step(go - ant - 2, go + 5, f), yaw = face + D * turned; let one; const y = heightAt(x, z);
      if (k < 1) {
        body.then = (o) => { // turning round is done in three steps: one foot, the other, the first again
          const u = clamp((f - go + ant + 2) / (ant + 7)), part = (a) => step(a, a + 1, u * 3), air = (a) => Math.sin(Math.PI * clamp(u * 3 - a)) * clamp(Math.abs(D) / 50), to_ = { l: D * (0.6 * part(0) + 0.4 * part(2)), r: D * part(1) }, up = { l: air(0) + air(2), r: air(1) };
          for (const s of 'lr') { const q = o.feet[s], by = clamp(to_[s] - D * turned, -75, 75); q.at.applyAxisAngle(V(0, 1, 0), by / DEG).y += 0.07 * up[s]; q.yaw += by; q.pitch += 24 * up[s]; const c = Math.cos(yaw / DEG), n = Math.sin(yaw / DEG); q.at.y += heightAt(x + (q.at.x * c + q.at.z * n) * size, z + (q.at.z * c - q.at.x * n) * size) - y; } return (one = o); };
        const ahead = clamp(bend(road - yaw), -65, 65), o = mix({ ...REST, tilt: 2 * drift(f, seed + 12), ...act(f, seed, to) }, { ...REST, ...SET, look: [ahead, -7] }, low); body.pose(stance(body, f, seed, o));
      }
      const t = (f - go) / 30; if (k > 0) { body.then = (o) => { const tw = Math.cos((o.feet.l.u - 0.03) * 6.283); o.chest.premultiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.16 * clamp(t * 1.4))); for (const s of 'lr') o.arms[s] = pump(body, s, (s === 'l' ? -1 : 1) * tw, o.chest); return one ? mix(one, o, k) : o; }; run(body, { from: [0, 0], dir: [0, 1], speed: 1, step: 1.02 + 0.5 * clamp(d / 9), phase: (seed * 0.61) % 1, look: [0, 0] }, d / size); }
      body.push(V(x, y, z), yaw, size);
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
      for (const l of s.ribbons) { l.update(f); l.U.uBright.value = l.glow * (1 - 0.84 * high) * step(...(s.own ? [2, 16] : [7, 24]), t); l.U.uHue.value = l.hue + (1.25 - l.hue) * 0.75 * high; } s.off.update(f, 9); s.off.U.uStop.value = go + LAST; s.pool.update(x, z, 0.17 * (1 - step(6, 22, t)));
      if (!here) return; const b = (f + s.blink) % 88, look = s.own && t < -14 ? eye : null;
      g.settle({ t: f / 30 + s.seed, look, lag: s.lag(f), gone: gone * 0.95, gain: s.lit * (1 + 0.7 * step(8, 26, t)), pulse: Math.sin(f / 30 * 2 + s.seed), face: s.own ? { blink: Math.exp(-(((b - 60) / 2) ** 2)), smile: 0.8, browIn: 0.2, part: 0.2 } : undefined }); g.cast(ctx.sample);
    });
  } };
}
