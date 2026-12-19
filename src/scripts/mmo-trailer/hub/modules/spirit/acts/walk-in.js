// 19.8-23.4 s: down the footpath to the village, ahead of the lens. A hand
// trails through the heads of the grass; they look at the woman who looks at
// them, and then, once, back at you.
import * as THREE from 'three';
import { walk } from '../../people/body.js';
import { Figure, V } from '../figure.js';
import { Pool } from '../glow.js';
import { clamp, drift, line, spring, trail, ypr } from '../motion.js';
import { WALK } from '../score.js';
import { Drift, History } from '../wisps.js';

const A = -30, B = 114;

export default function walkIn(root, ctx) {
  const g = new Figure(ctx.set, root, { own: true, hair: 0.0010 }), { body } = g, r = ctx.rng('walk-in'), S = (keys, hz = 2, damp = 0.85) => spring((f) => line(keys, f), A, B, hz, damp);
  // [head, nod] and how much of it the shoulders take: the village, the woman by the path, the lens
  const turn = S([[0, 2], [16, 6], [28, 36], [52, 44], [62, 50], [77, 126], [B, 128]], 2.1, 0.9), nod = S([[0, -4], [26, 2], [56, 4], [76, 5], [96, 2], [B, 0]]);
  const reach = S([[0, 0.4], [14, 1], [58, 1], [78, 0.35], [B, 0.5]], 1.8), glad = S([[30, 0.3], [56, 0.6], [80, 1], [B, 0.9]], 2, 1), lids = (f) => line([[0, 0.04], [24, 0.04], [27, 1], [31, 0.04], [60, 0.04], [64, 1], [70, 0.03], [B, 0.03]], f);
  const w = { from: WALK.from, dir: WALK.dir, speed: WALK.speed, step: 0.80, phase: 0.18, lean: 5, swing: 24, twist: 1.2, toes: 5, ground: ctx.heightAt, arms: {} };
  let now = 0;
  w.arms.l = (sway, tw) => { // out to the side, the fingers let the stalks go by one after another
    const k = reach(now), q = -tw * 19; if (k < 0.02) return { ahead: 2 + q, out: 5.5, bend: 16 };
    return { hand: V(0.08 + 0.24 * k, -0.47 + 0.075 * k + 0.012 * Math.sin(now * 0.23), 0.04 + 0.15 * tw * (1 - 0.65 * k) * -1 - 0.04 * k), pole: V(0.6, -0.3, -1), point: V(0.45 * k, -1 + 0.45 * k, 0.12 - 0.5 * k).normalize(), palm: V(-0.9 * (1 - k), -0.95 * k, -0.2 - 0.2 * k).normalize(), curl: [0.2, 0.18, 0.2, 0.24, 0.3], spread: 0.14 * k, wave: (i) => 0.14 * k * Math.sin(now * 0.34 - i * 0.9) + 0.05 * drift(now, i) };
  };
  w.arms.r = (sway, tw) => ({ ahead: 3 + tw * 21, out: 6, bend: 17 + Math.max(0, tw) * 16, curl: [0.25, 0.3, 0.36, 0.42, 0.48], wave: (i) => 0.06 * drift(now, i + 7) });
  body.then = (o) => {
    const y = turn(now), over = Math.max(0, y - 30), c = y * 0.16 + over * 0.10; // what is past the neck's own reach the shoulders and hips give
    o.pelvis.q.premultiply(ypr(over * 0.10)); o.chest.premultiply(ypr(c)); o.neck = ypr(c + (y - c) * 0.45, 4 + nod(now) * 0.5, over * 0.03); o.head = ypr(clamp(y, -30, c + 78) + 1.5 * drift(now, 3), 2 + nod(now) + drift(now, 4), over * 0.05 - 1.5 * drift(now, 8)); return o;
  };
  const pose = (f) => { now = f; walk(body, w, f / 30); };
  const was = new History(g, pose, A, B), lag = trail((f) => { pose(f); return V(0, 0.12, 0).add(body.p.head).applyMatrix4(body.world); }, A, B, { most: 0.12 });
  const off = new Drift(root, g, was, r, { count: 700, size: 0.0018, life: 1.5, wind: [0.2, -0.09], rise: 0.12 }), lamp = new THREE.PointLight(0xffc37a, 1.1, 4), pool = new Pool(root, ctx.heightAt, { cover: 0.55, warm: 0.8, reach: 1.5 }), alone = ctx.options.holdout; root.add(lamp);
  return { update(f) {
    pose(f); const eye = ctx.camera(f).p, k = clamp((turn(f) - 60) / 30), woman = V(-55, ctx.heightAt(-55, 67.3) + 1.5, 67.3), near = clamp((turn(f) - 12) / 14), far = body.where('head').add(V(WALK.dir[0] * 12, -1, WALK.dir[1] * 12)), look = far.lerp(woman, near).lerp(eye, k);
    g.settle({ t: f / 30, look, lag: lag(f), pulse: Math.sin(f / 30 * 2.2), face: { blink: lids(f), smile: glad(f), browIn: 0.3, part: 0.2 } });
    g.cast(ctx.sample); off.update(f); const at = g.heart(); lamp.position.copy(at); pool.update(at.x, at.z, 1.0);
    if (alone) { const e = 0.5, h = ctx.heightAt, up = V(h(at.x - e, at.z) - h(at.x + e, at.z), 2 * e, h(at.x, at.z - e) - h(at.x, at.z + e)).normalize(); g.shadeOn(root, V(at.x, h(at.x, at.z), at.z), up, ctx.sun.dir, 0.24); }
  } };
}
