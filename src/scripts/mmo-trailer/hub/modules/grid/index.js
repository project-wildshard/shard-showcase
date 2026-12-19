// The eight zones round the village, as they were recorded (../../../grid).
// options: take (the folder of recorded layers), relief: true (stand-ins from
// the top views, to find a path), zones: [names], stones: true (it starts on
// the elder's table), trails: true, birds: [flocks], door: [from, to]
// (the first border's light comes up), border: [from, to, power] (the same,
// as the crossings have it, on the road's middle), wake: {...} (./wake.js), dawn: [how
// much, sun], shadows: [depth, m/s, last frame, from] (of clouds, drifting; from
// that frame to the last they part),
// sea: {...}, or false for any of rims, sea; roads: true (the module `roads` is
// in the shot: the squares are whole and there is ground between them, ./edge.js)
import { hub } from '../../core/chunks.js';
import { smooth } from '../../core/rng.js';
import { birds } from './birds.js';
import { door } from './door.js';
import { edges } from './edge.js';
import { finisher } from './finish.js';
import { ground } from './files.js';
import { pane } from './panes.js';
import { relief } from './relief.js';
import { rims } from './rim.js';
import { sea } from './sea.js';
import { stones } from './stones.js';
import { trails } from './trails.js';
import { wake } from './wake.js';
import { PITCH, ZONES } from './zones.js';
import { border } from '../world/border.js';

export default {
  async build(root, ctx) {
    const o = ctx.options, live = [], finish = finisher(ctx.look), lands = await Promise.all(ZONES.map((Z) => ground(Z.zone)));
    for (const [i, Z] of ZONES.entries()) {
      if (o.zones && !o.zones.includes(Z.zone)) { if (o.relief) await relief(root, Z, lands[i], finish); continue; }
      if (o.relief === 'all') await relief(root, Z, lands[i], finish); else live.push(await pane(root, ctx, Z, finish, o.take, lands[i]));
    }
    if (o.sea !== false) sea(root, ctx);
    if (o.roads) { edges(root, ctx, lands); const top = root.parent ?? root; live.push(() => { for (const name of ['shards', 'gap-light']) { const m = top.getObjectByName(name); if (m) m.visible = false; } }); } // what hangs in the village's gaps
    else if (o.rims !== false) rims(root, ctx, lands);
    if (o.birds) live.push(birds(root, ctx, o.birds));
    if (o.door) live.push(door(root, ctx, o.door));
    if (o.border) { // the first crossing's own sheet of light (../world/border.js), as the next shot has it
      const [from, to, power] = o.border; border(root, { options: { sheet: { change: { at: [0, -PITCH / 2], frame: 1e9 } }, border: { power } } });
      const m = root.getObjectByName('world-border'), tint = m.material.uniforms.uTint.value, full = tint.clone(); live.push((f) => { tint.copy(full).multiplyScalar(smooth(from, to, f)); m.visible = f > from; });
    }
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
