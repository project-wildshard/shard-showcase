import assert from 'node:assert/strict';
import {EMBER_RED_MASSIF,emberSeat,emberAxis,emberRimPoint,emberBranches,EMBER_DESCENT_LENGTH,emberDescentPoint} from './emberbraid-fan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const h=p=>groundAtWalk(p.x,p.z),m=EMBER_RED_MASSIF.map(q=>h(emberSeat(q.s,emberAxis(q.s)+q.v)));
assert(m.filter(y=>y>200).length>=4&&Math.max(...m)>270,JSON.stringify(m));
for(let s=-1900;s<=2100;s+=35){
 for(const q of emberBranches(s))if(q.w>19)assert(h(emberSeat(s,q.v))<WATER-2);
 assert(h(emberRimPoint(s))>94);
}
for(let t=0;t<EMBER_DESCENT_LENGTH;t+=6)assert(h(emberDescentPoint(t))>WATER+5);
console.log(JSON.stringify({freeStandingKnuckles:m.length,peakMetres:Math.max(...m),fourPeaksAbove200:true,riverAndTrailUnchanged:true}));
