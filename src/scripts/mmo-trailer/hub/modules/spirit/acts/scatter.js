// 81-84 s, dawn: three dozen of them where the roads cross, in groups, talking,
// walking, waving one another along. Then one goes, and the going spreads from
// there, along the eight ways out. Each takes on the colour of the world at the
// end of its road, the near ones flicker into that world's hero, and they turn
// to light as they run. What they leave is the star the next shot begins with.
import * as THREE from 'three';
import { heightAt } from '../../../core/ground.js';
import { walk } from '../../people/body.js';
import { run } from '../../people/villagers.js';
import { GODS } from '../../gods/score.js';
import { ACTS, callOn, GROUPS, pump, stance, TINTS, WALKS } from '../crowd.js';
import { Figure, V } from '../figure.js';
import { Pool } from '../glow.js';
import { clamp, drift, step, trail, ypr } from '../motion.js';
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
  const seen = ([a, m]) => { const b = sight - a / DEG; return [lx + Math.sin(b) * m, lz + Math.cos(b) * m]; };
  const who = GROUPS.flatMap((G, g) => { const c = seen(G.at), b = Math.atan2(c[0] - lx, c[1] - lz), n = G.of.length; return G.of.map((o, k) => ({ ...o, g, c, road: ROADS.indexOf(G.road), mate: k ? -k : 1, n, spot: [c[0] - Math.cos(b) * o.off[0] + Math.sin(b) * o.off[1], c[1] + Math.sin(b) * o.off[0] + Math.cos(b) * o.off[1]] })); });
  if (who.length !== CROWD.count) throw new Error(`the groups have ${who.length} people, the score ${CROWD.count}`);
  const spots = who.map((o) => o.spot), way = who.map((o) => o.road);
  // the going runs out from the first as a ring does in water, a group at a time, no two together
  const off0 = spots.map((_, i) => Math.hypot(who[i].c[0] - spots[0][0], who[i].c[1] - spots[0][1]) + r.range(-0.5, 0.5)), order = spots.map((_, i) => i).slice(1).sort((a, b) => off0[a] - off0[b]), turnAt = spots.map(() => CROWD.go); order.forEach((i, k) => { turnAt[i] = CROWD.next[0] + (CROWD.next[1] - CROWD.next[0]) * (k / (order.length - 1)) ** 0.85; });

  spots.forEach((at, i) => {
    const one_ = who[i], size = i ? r.range(0.96, 1.05) : 1, seed = i * 1.37 + r(), w = ways[way[i]]; let s0 = 0, best = 1e9;
    for (let s = 0; s < 24; s += 0.1) { const q = w(s), d = Math.hypot(q[0] - at[0], q[1] - at[1]); if (d < best) { best = d; s0 = s; } }
    const q0 = w(s0), off = [at[0] - q0[0], at[1] - q0[1]], lane = r.range(-1, 1) * 1.1, fast = r.range(0.9, 1.12), go = turnAt[i], ant = i ? r.range(4.5, 9) : 12;
    const place = (f) => { const d = far((f - go) / 30 * fast), k = Math.exp(-d / 6), p = w(s0 + d), q = w(s0 + d + 0.4), n = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + off[0] * k - (q[1] - p[1]) / n * lane * (1 - k), p[1] + off[1] * k + (q[0] - p[0]) / n * lane * (1 - k), d]; };
    const a0 = place(go + 4), a1 = place(go + 13), road = Math.atan2(a1[0] - a0[0], a1[1] - a0[1]) * DEG, W = WALKS[one_.act], friend = spots[i + one_.mate], toward = (p, q = at) => Math.atan2(p[0] - q[0], p[1] - q[1]) * DEG;
    const face = W ? road : toward(one_.c), to = bend(road - face), mate = clamp(bend(toward(friend) - road), -75, 75), v = W ? W(0, seed, 0, ypr(0)).v : 0, colour = GODS.find((z) => z.zone === CROWD.worlds[way[i]]).color, hero = one_.g < 7 || i === 0 ? CROWD.heroes[CROWD.worlds[way[i]]].filter((k) => !(k === 'staff' && one_.gear?.includes('staff'))) : [];
    const g = new Figure(ctx.set, root, { name: one_.who, size, own: i === 0, hair: i ? 0.0021 : 0.0013, shade: 0.3, style: one_.hair, wears: one_.gear, hero, tint: TINTS[one_.tint] }), { body } = g, act = ACTS[one_.act], beck = i % 4 === 1 ? (i % 8 === 1 ? 'l' : 'r') : null;
    g.U.uWorld.value.set(...colour, 0);
    // those who walk are still on their way to the place they run from
    const before = (f) => { const d = v * Math.min(0, f - go) / 30; return [at[0] + Math.sin(road / DEG) * d, at[1] + Math.cos(road / DEG) * d]; };
    const pose = (f) => {
      const k = step(go - 2, go + 8, f), low = step(go - ant, go - 1, f), [x0, z0, d] = place(f), b = before(f), x = x0 + b[0] - at[0], z = z0 + b[1] - at[1], p = place(f - 0.6), q = place(f + 0.6), heading = Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.02 ? Math.atan2(q[0] - p[0], q[1] - p[1]) * DEG : road;
      const D = bend(heading - face), turned = W ? step(go - 2, go + 6, f) : step(go - ant - 2, go + 5, f), yaw = face + D * turned; let one; const y = heightAt(x, z);
      if (k < 1 && W) {
        const ch = ypr(0, 4), w = W(f, seed, mate * (1 - low), ch);
        body.then = (o) => { const n = yaw / DEG; for (const s of 'lr') { const q = o.feet[s]; q.at.y += heightAt(x + (q.at.x * Math.cos(n) + q.at.z * Math.sin(n)) * size, z + (q.at.z * Math.cos(n) - q.at.x * Math.sin(n)) * size) - y; } if (w.twist) o.chest.premultiply(ypr(w.twist * (1 - low))); return (one = o); };
        walk(body, { from: [0, 0], dir: [0, 1], speed: w.v, step: w.step, phase: (seed * 0.37) % 1, lean: (w.lean ?? 3) + 8 * low, swing: w.swing ?? 18, look: w.look, arms: Object.fromEntries(['l', 'r'].map((s) => [s, (_, tw) => { const a = pump(body, s, (s === 'l' ? -1 : 1) * tw, ch, { ahead: 2, swing: w.swing ?? 18, bend: 18, curl: 0.4 }); return w.arms?.[s] ? mix(w.arms[s], a, low) : a; }])) }, (f - go) / 30);
      } else if (k < 1) {
        body.then = (o) => { // turning round is done in three steps: one foot, the other, the first again
          const u = clamp((f - go + ant + 2) / (ant + 7)), part = (a) => step(a, a + 1, u * 3), air = (a) => Math.sin(Math.PI * clamp(u * 3 - a)) * clamp(Math.abs(D) / 50), to_ = { l: D * (0.6 * part(0) + 0.4 * part(2)), r: D * part(1) }, up = { l: air(0) + air(2), r: air(1) };
          for (const s of 'lr') { const q = o.feet[s], by = clamp(to_[s] - D * turned, -75, 75); q.at.applyAxisAngle(V(0, 1, 0), by / DEG).y += 0.07 * up[s]; q.yaw += by; q.pitch += 24 * up[s]; const c = Math.cos(yaw / DEG), n = Math.sin(yaw / DEG); q.at.y += heightAt(x + (q.at.x * c + q.at.z * n) * size, z + (q.at.z * c - q.at.x * n) * size) - y; } return (one = o); };
        const ahead = clamp(bend(road - yaw), -65, 65), o = mix({ ...REST, tilt: 2 * drift(f, seed + 12), ...act(f, seed, to) }, { ...REST, ...SET, look: [ahead, -7] }, low); body.pose(stance(body, f, seed, o));
      }
      const t = (f - go) / 30; if (k > 0) {
        body.then = (o) => { const tw = Math.cos((o.feet.l.u - 0.03) * 6.283); o.chest.premultiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), (0.10 + 0.10 * ((seed * 0.77) % 1)) * clamp(t * 1.4))); for (const s of 'lr') o.arms[s] = pump(body, s, (s === 'l' ? -1 : 1) * tw, o.chest);
          if (beck) { const a = step(2, 8, f - go) * (1 - step(15, 24, f - go)); if (a > 0) o.arms[beck] = mix(o.arms[beck], callOn(beck, f, seed, o.chest), a); } return one ? mix(one, o, k) : o; };
        run(body, { from: [0, 0], dir: [0, 1], speed: 1, step: 0.94 + 0.16 * ((seed * 1.3) % 1) + 0.5 * clamp(d / 9), phase: (seed * 0.61) % 1, look: [0, 0] }, d / size);
      }
      body.push(V(x, y, z), yaw, size);
    };
    const was = new History(g, pose, A, B), lag = trail((f) => { pose(f); return body.where('head'); }, A, Math.min(B, go + LAST), { most: 0.16 });
    const off_ = new Drift(root, g, was, r, { count: i ? 240 : 700, size: i ? 0.0032 : 0.002, life: 1.2, wind: [0.2, -0.09], rise: 0.14 });
    const hue = i ? r.pick([0.95, 0.8, 0.6, 0.3, 0.1]) : 1, ribbons = [new Trails(root, was, g, r, { width: 0.016, glow: 0.55, hue, least: 0.0005 }), new Trails(root, was, g, r, { bones: ['spine_01'], width: 0.14, glow: 0.42, hue, least: 0.0016 }), new Trails(root, was, g, r, { bones: ['pelvis'], width: 1.5, glow: 0.09, hue: 0.9, least: 0.012, order: 3980, ground: true })];
    for (const t of ribbons) { t.U.uStart.value = go; t.U.uWorld.value.set(...colour, 0.92); t.glow = t.U.uBright.value; t.hue = t.U.uHue.value; }
    all.push({ hero: hero.length > 0, flick: (seed * 0.37) % 1, g, pose, place, go, lag, off: off_, ribbons, seed, pool: new Pool(root, heightAt, { cells: 10, reach: 1.3, lift: 0.03 }), own: i === 0, blink: i ? r() * 80 : 30, lit: i ? r.range(0.58, 0.82) : 0.8 });
  });

  return { update(f) {
    const high = step(10, 120, ctx.camera(f).p.y);
    const flies = root.parent?.getObjectByName('butterflies'); if (flies) flies.visible = false; // too early in the day
    const eye = ctx.camera(f).p; all.forEach((s) => { s.pose(f); s.d = s.g.body.where('head').distanceTo(eye); });
    [...all].sort((a, b) => b.d - a.d).forEach((s, i) => {
      const { g, go } = s, t = f - go, gone = step(24, LAST, t), here = t < LAST, [x, z] = s.place(f); g.rank(i);
      // the colour comes with the first steps; the hero in three or four flashes, each longer than the last
      const world = 0.86 * step(-5, 9, t), u = t - 3 - 3 * s.flick, flash = s.hero && u > 0 && (u > 12 || [1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1][Math.floor(u)]), edge = s.hero && u > 0 && u < 13 ? 1 : 0; g.U.uWorld.value.w = world; g.show(here, flash);
      for (const l of s.ribbons) { l.update(f); l.U.uBright.value = l.glow * (1 - 0.84 * high) * step(...(s.own ? [2, 16] : [7, 24]), t);  } s.off.update(f, 9); s.off.U.uStop.value = go + LAST; s.pool.update(x, z, 0.17 * (1 - step(6, 22, t)));
      if (!here) return; const b = (f + s.blink) % 88, look = null;
      g.settle({ t: f / 30 + s.seed, look, lag: s.lag(f), gone: gone * 0.95, gain: s.lit * (1 + 0.7 * step(8, 26, t) + (flash && edge ? 0.45 : 0)), pulse: Math.sin(f / 30 * 2 + s.seed), face: s.own ? { blink: Math.exp(-(((b - 60) / 2) ** 2)), smile: 1, browIn: 0.2, part: 0.2 } : undefined }); g.cast(ctx.sample);
    });
  } };
}
