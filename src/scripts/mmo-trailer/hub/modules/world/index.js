// Several worlds under one lens, joined (../../../world/README.md): each
// recorded square and each hero put back where they stood, under one sky that
// goes over from the first world's to the second's. The ground and the roads
// between them are ../roads.
// options: sheet (../../../world/sheets), layers (the recordings' folder),
// grades: { zone: { gain, gamma, sat, tint } }, sky: [[frame, 0..1], ...]
// (0: the first world's, 1: the second's), air: { density, ... } (air.js),
// salt: { zone: 0..1 } (its white ground takes the colour of sand, and cracks),
// fill: { zone: [[frame, 0..1], ...] } (light from the lens on a hero, most on his face),
// border: {...} (border.js), trail: {...} (trail.js),
// own: { zone: {...} } (own.js: a game's own air and sky take the picture over),
// spark: {...} (spark.js: the spirit from far off), warm: [[frame, [r, g, b]], ...] (the light on the lands),
// low: { zone: the same } (only what stands lower than 26 m: the forest without its giants),
// lamps: [[frame, 0..1], ...] (the far light of ../grid/line.js), rim: number or [[frame, 0..1], ...],
// bitten: { zone: 0..1 } (how much of the bites in ../grid/zones.js its land takes)
import { finisher } from '../grid/finish.js';
import { ground, json } from '../grid/files.js';
import { ZONES } from '../grid/zones.js';
import { sea } from '../grid/sea.js';
import * as THREE from 'three';
import runner from '../runner/index.js';
import { wake } from '../grid/wake.js';
import { air } from './air.js';
import { border } from './border.js';
import { layer } from './layers.js';
import { own } from './own.js';
import { spark } from './spark.js';
import { trail } from './trail.js';
import { line } from '../spirit/motion.js';
import { figure, lines } from './wipe.js';

export default {
  async build(root, ctx) {
    const o = ctx.options, live = [], finish = finisher(ctx.look), S = o.sheet, parts = {};
    if (o.air) live.push(await air(root, ctx, finish));
    const lands = await Promise.all(ZONES.map((Z) => ground(Z.zone)));
    if (o.sea !== false) sea(root, ctx);
    for (const zone of Object.keys(S.rooms)) live.push(parts[zone] = await layer(root, ctx, finish, { name: zone, range: S.rooms[zone], land: lands[ZONES.findIndex((Z) => Z.zone === zone)] }));
    for (const h of S.heroes) if (!h.spirit) live.push(parts[h.zone + '-hero'] = await layer(root, ctx, finish, { name: h.zone + '-hero', hero: true, range: [(h.frame ?? -6) - (S.change.before ?? 4), h.until ? S.change.frame + (S.change.after ?? 4) : S.frames - 1] }));
    for (const [zone, how] of Object.entries(o.own ?? {})) live.push(own(root, ctx, parts[zone + '-hero'].parts, parts[zone].parts, how));
    if (o.spark) live.push(await spark(root, ctx));
    if (o.lamps) { let lamp; live.push((f) => { lamp ??= root.parent.getObjectByName('lamp-light'); if (lamp) lamp.material.uniforms.uPower.value = line(o.lamps, f); }); }
    if (o.column !== false) live.push(wake(root, ctx, { column: [-60, 1e5], high: 620 })); // the village's light
    live.push(border(root, ctx), await trail(root, ctx));
    if (o.spirit !== false) { // the one who goes over: the spirit, in full run, between the two bodies
      const g = new THREE.Group(), own = { ...ctx, options: { size: 1.06, loop: 25, glance: [[0, 0]], face: { smile: 0.3 }, ...o.spirit } }; root.add(g); await runner.build(g, own);
      const C = S.change, show = figure(g), { walk } = await json(`${o.layers}/camera.json`);
      live.push((f) => { const n = Math.round(f), l = { ...lines(n - C.frame), ...(S.heroes[0].spirit && { one: 1e4 }) }, y = walk[n < C.frame ? 0 : 1][n]?.[1] ?? 0; g.visible = l.one > 0 && l.two < 2.9; show(l.two > 0 ? y + l.two : -1e4, l.one < 2.4 ? y + l.one : 1e4); if (g.visible) runner.update(f, own); });
    }
    o.live = live;
  },
  update(f, ctx) { for (const u of ctx.options.live) u?.(f); },
};
