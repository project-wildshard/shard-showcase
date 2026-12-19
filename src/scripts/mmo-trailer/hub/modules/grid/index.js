// The eight zones round the village, as they were recorded (../../../grid).
// options: take (the folder of recorded layers), relief: true (stand-ins from
// the top views, to find a path), zones: [names], stones: true (it starts on
// the elder's table), trails: true, birds: [flocks], door: [from, to]
// (the first border's light comes up), wake: {...} (./wake.js), dawn: [how
// much, sun], shadows: [depth, m/s, last frame, from] (of clouds, drifting; from
// that frame to the last they part),
// sea: {...}, or false for any of rims, sea
import { hub } from '../../core/chunks.js';
import { smooth } from '../../core/rng.js';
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
import { wake } from './wake.js';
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
    if (o.wake) live.push(wake(root, ctx, o.wake));
    // they end where the village's own shots have them
    if (o.shadows) { const v = hub.uCloudShade.value, [deep, speed, last, part = last] = o.shadows, x = v.z; live.push((f) => { v.x = deep * (part < last ? 1 - smooth(part, last, f) : 1); v.z = x + (last - f) / 30 * speed * v.y; }); }
    if (o.trails) live.push(trails(root, ctx, lands));
    if (o.stones) live.push(await stones(root, ctx, finish, o.take));
    o.live = live;
    return { lands };
  },
  update(f, ctx) { for (const u of ctx.options.live) u(f); },
};
