// The eight zones round the village, as they were recorded (../../../grid).
// options: take (the folder of recorded layers), relief: true (stand-ins from
// the top views, to find a path), zones: [names], stones: true (it starts on
// the elder's table), trails: true, birds: [flocks], door: [from, to]
// (the first border's light comes up), dawn: [how much, sun],
// sea: {...}, or false for any of rims, sea
import { birds } from './birds.js';
import { door } from './door.js';
import { finisher } from './finish.js';
import { ground } from './files.js';
import { pane } from './panes.js';
import { relief } from './relief.js';
import { rims } from './rim.js';
import { sea } from './sea.js';
import { stones } from './stones.js';
import { trails } from './trails.js';
import { ZONES } from './zones.js';

export default {
  async build(root, ctx) {
    const o = ctx.options, live = [], finish = finisher(ctx.look), lands = await Promise.all(ZONES.map((Z) => ground(Z.zone)));
    for (const [i, Z] of ZONES.entries()) {
      if (o.zones && !o.zones.includes(Z.zone)) { if (o.relief) await relief(root, Z, lands[i], finish); continue; }
      if (o.relief === 'all') await relief(root, Z, lands[i], finish); else live.push(await pane(root, ctx, Z, finish, o.take, lands[i]));
    }
    if (o.sea !== false) sea(root, ctx);
    if (o.rims !== false) rims(root, ctx, lands);
    if (o.birds) live.push(birds(root, ctx, o.birds));
    if (o.door) live.push(door(root, ctx, o.door));
    if (o.trails) live.push(trails(root, ctx, lands));
    if (o.stones) live.push(await stones(root, ctx, finish, o.take));
    o.live = live;
    return { lands };
  },
  update(f, ctx) { for (const u of ctx.options.live) u(f); },
};
