import assert from 'node:assert/strict';
import {buildGypsumScrub,seedGypsumScrub} from './emberbraid-gypsum-scrub.mjs';
import {emberSeat,gypsumRouteV} from './emberbraid-fan-field.mjs';
import {groundAtWalk} from './world.mjs';
const all=Array.from({length:11},(_,i)=>i).flatMap(seedGypsumScrub);
assert(all.length>610&&new Set(all.map(x=>x.type)).size===2);
for(const r of all){
 const p=emberSeat(r.s,r.v),miss=Math.abs(r.v-gypsumRouteV(r.s));
 assert(miss>8.39&&r.y<groundAtWalk(p.x,p.z)&&r.y>groundAtWalk(p.x,p.z)-.14);
}
const a=buildGypsumScrub(5);assert(a.receipt.rootedShrubs<310&&a.receipt.rootedShrubs>130&&a.receipt.draws===2);a.dispose();
console.log(JSON.stringify({routeWideShrubs:all.length,nearby:a.receipt,bothPlantProfilesPresent:true,rootsGrounded:true}));
