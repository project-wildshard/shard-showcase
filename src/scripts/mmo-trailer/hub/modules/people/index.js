// The people of the village. Options:
//   elder: true        the elder at the stone table
//   cast: 'walk-in'    a list from casts.js, or your own array
//   crowd: [...]       many more, for far off (crowd.js)
import { CASTS } from './casts.js';
import { buildCrowd } from './crowd.js';
import { buildElder } from './elder.js';
import { buildVillagers } from './villagers.js';

export default {
  async build(root, ctx) {
    const { elder = false, cast, crowd } = ctx.options, live = [];
    if (elder) live.push(await buildElder(root, ctx));
    if (cast) live.push(await buildVillagers(root, ctx, typeof cast === 'string' ? CASTS[cast](ctx) : cast));
    if (crowd) live.push(await buildCrowd(root, ctx, crowd));
    ctx.options.live = live;
    return { live };
  },
  update(f, ctx) { for (const p of ctx.options.live) p.update(f); },
};
