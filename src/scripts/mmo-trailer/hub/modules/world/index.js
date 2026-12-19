// Several worlds under one lens, joined (../../../world/README.md): each
// recorded square and each hero put back where they stood, under one sky that
// goes over from the first world's to the second's, with the road between.
// options: sheet (../../../world/sheets), layers (the recordings' folder),
// grades: { zone: { gain, gamma, sat, tint } }, sky: [[frame, 0..1], ...]
// (0: the first world's, 1: the second's), air: { density, ... } (air.js),
// road: {...} (road.js), border: {...} (border.js), trail: {...} (trail.js),
// bitten: { zone: 0..1 } (how much of the bites in ../grid/zones.js its land takes)
import { finisher } from '../grid/finish.js';
import { ground } from '../grid/files.js';
import { ZONES } from '../grid/zones.js';
import { rims } from '../grid/rim.js';
import { sea } from '../grid/sea.js';
import * as THREE from 'three';
import runner from '../runner/index.js';
import { wake } from '../grid/wake.js';
import { air } from './air.js';
import { border } from './border.js';
import { layer } from './layers.js';
import { road } from './road.js';
import { trail } from './trail.js';

export default {
  async build(root, ctx) {
    const o = ctx.options, live = [], finish = finisher(ctx.look), S = o.sheet;
    live.push(await air(root, ctx, finish));
    const lands = await Promise.all(ZONES.map((Z) => ground(Z.zone)));
    if (o.sea !== false) sea(root, ctx);
    if (o.rims !== false) { rims(root, ctx, lands); const a = root.getObjectByName('grid-wisps').geometry.attributes.aAt; for (let k = 0; k < a.count; k++) a.setY(k, a.getY(k) - 46); } // made for a lens high up: for one in the land the banks of mist lie deeper
    for (const zone of Object.keys(S.rooms)) live.push(await layer(root, ctx, finish, { name: zone, range: S.rooms[zone], land: lands[ZONES.findIndex((Z) => Z.zone === zone)] }));
    for (const h of S.heroes) live.push(await layer(root, ctx, finish, { name: h.zone + '-hero', hero: true, range: [(h.frame ?? -6) - (S.change.before ?? 4), h.until ? S.change.frame + (S.change.after ?? 4) : S.frames - 1] }));
    if (o.column !== false) live.push(wake(root, ctx, { column: [-60, 1e5], high: 620 })); // the village's light
    live.push(road(root, ctx), border(root, ctx), await trail(root, ctx));
    if (o.spirit !== false) { // the one who goes over: the spirit, in full run, between the two bodies
      const g = new THREE.Group(), own = { ...ctx, options: { size: 1.06, loop: 25, glance: [[0, 0]], face: { smile: 0.3 }, ...o.spirit } }; root.add(g); await runner.build(g, own);
      const C = S.change; live.push((f) => { g.visible = f > C.frame - 2.5 && f < C.frame + 8.5; if (g.visible) runner.update(f, own); });
    }
    o.live = live;
  },
  update(f, ctx) { for (const u of ctx.options.live) u?.(f); },
};
