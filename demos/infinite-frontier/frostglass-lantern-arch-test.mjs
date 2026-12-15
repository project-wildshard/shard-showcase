import assert from 'node:assert/strict';
import * as T from 'three';
import {groundAtWalk} from './world.mjs';
import {frostglassSeat,LANTERN_ARCH_MARK} from './frostglass-inlet-field.mjs';
import {LANTERN_ARCH_FEET} from './frostglass-lantern-arch-field.mjs';
import {buildFrostglassLanternArch} from './frostglass-lantern-arch.mjs';
const centre=frostglassSeat(403,104),g=buildFrostglassLanternArch(),b=new T.Box3().setFromObject(g.root);
assert(groundAtWalk(centre.x,centre.z)<0&&b.max.y>116&&b.min.y<0&&g.receipt.triangles<3000&&g.receipt.obliqueStoneBeds&&LANTERN_ARCH_MARK.x===centre.x);
for(const z of LANTERN_ARCH_FEET){let a=frostglassSeat(z.s,z.v);assert(groundAtWalk(a.x,a.z)>25);}
console.log(JSON.stringify({arch:g.receipt,upper:b.max.y,passageBed:groundAtWalk(centre.x,centre.z)}));g.dispose();
