// A crossing from the air to the sea (../../shots/world-sky-driftwood.js): the
// recorded lands and heroes put back as ../world does it, and what this one
// shot needs of its own: a shore (shore.js) and what a body in the air leaves
// on the ground (marks.js). Options as ../world: sheet, layers, grades, fill,
// air, sea, spirit; and shore, marks.
import * as THREE from 'three';
import { edges } from '../grid/edge.js';
import { ground, json } from '../grid/files.js';
import { finisher } from '../grid/finish.js';
import { ZONES } from '../grid/zones.js';
import { sea } from '../grid/sea.js';
import { wake } from '../grid/wake.js';
import runner from '../runner/index.js';
import { air } from '../world/air.js';
import { layer } from '../world/layers.js';
import { figure } from '../world/wipe.js';
import { marks } from './marks.js';
import { shore } from './shore.js';

/** takes down the sign that stands at [x, z]: its dark back would be behind the hero */
function unsign(scene, [x, z]) {
  const m = scene.getObjectByName('roads-signs'), solid = scene.getObjectByName('roads-posts') ?? null; let n = 0;
  for (const o of [m, solid]) { const p = o?.geometry.attributes.position; if (!p) continue; for (let i = 0; i < p.count; i++) if (Math.hypot(p.getX(i) - x, p.getZ(i) - z) < 2.6) { p.setXYZ(i, x, -300, z); n++; } p.needsUpdate = true; }
  if (!n) throw new Error('flight: no sign there');
}

// One body at a time, k frames from the moment the spirit's feet touch the road:
// her board goes first, then she, from the ground up; the spirit alone drops;
// the boy comes up out of its feet. Heights over the ground, as ../world/wipe.js.
const on = (a, b, k) => Math.max(0, Math.min(1, (k - a) / (b - a)));
const lines = (k) => ({ deck: 1 - on(-18, -12, k), lit: on(-16, -12, k), one: k < -11 ? -1 : 0.01 + 2.6 * on(-11, -5, k), two: k < 1 ? -1 : 0.01 + 2.1 * on(1, 8, k) + (k > 8 ? 9 : 0), own: on(1.5, 10, k) });

export default {
  async build(root, ctx) {
    const o = ctx.options; o.lines ??= lines; const live = [], finish = finisher(ctx.look), S = o.sheet, C = S.change;
    live.push(await air(root, ctx, finish));
    if (o.sea !== false) sea(root, ctx);
    for (const zone of Object.keys(S.rooms)) live.push(await layer(root, ctx, finish, { name: zone, range: S.rooms[zone] }));
    for (const h of S.heroes) live.push(await layer(root, ctx, finish, { name: h.zone + '-hero', hero: true, range: [(h.frame ?? -6) - 4, h.until ? C.frame + 4 : S.frames - 1] }));
    live.push(wake(root, ctx, { column: [-60, 1e5], high: 620 })); // the village's light
    edges(root, { ...ctx, options: { roads: {}, ...o } }, await Promise.all(ZONES.map((Z) => ground(Z.zone)))); // rock where the ground by the roads ends in the air
    if (o.shore !== false) shore(root, ctx);
    live.push(await marks(root, ctx)); if (o.without) unsign(root.parent, o.without);
    if (o.spirit !== false) {
      const g = new THREE.Group(), own = { ...ctx, options: { size: 0.96, loop: 25, glance: [[0, 0]], face: { smile: 0.3 }, ...o.spirit } }; root.add(g); await runner.build(g, own);
      const show = figure(g), { walk } = await json(`${o.layers}/camera.json`);
      live.push((f) => { const n = Math.round(f), l = lines(n - C.frame), y = walk[n < C.frame ? 0 : 1][n]?.[1] ?? 0; g.visible = l.one > 0 && l.two < 2.2; show(l.two > 0 ? y + l.two : -1e4, l.one < 2.4 ? y + l.one : 1e4); if (g.visible) runner.update(f, own); });
    }
    o.live = live;
  },
  update(f, ctx) { for (const u of ctx.options.live) u?.(f); },
};
