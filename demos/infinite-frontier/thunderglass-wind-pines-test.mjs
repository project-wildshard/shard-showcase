import assert from 'node:assert/strict';
import {buildThunderPines,seedThunderPines} from './thunderglass-wind-pines.mjs';
import {thunderSeat,thunderBench,blueFaultV} from './thunderglass-basin-field.mjs';
import {groundAtWalk} from './world.mjs';
const rows=Array.from({length:8},(_,i)=>i).flatMap(seedThunderPines);
assert(rows.length>140&&new Set(rows.map(p=>p.variant)).size===3);
for(const p of rows){
 const u=thunderSeat(p.s,p.v),y=groundAtWalk(u.x,u.z);assert(Math.abs(y-p.y-.355)<.007);
 assert(!(p.s<1050&&Math.abs(p.v-thunderBench(p.s))<11.4));
 assert(!(p.s>290&&Math.abs(p.v-blueFaultV(p.s))<11.4));
}
const n=buildThunderPines(3);assert(n.root.children.length===3&&n.receipt.nearbyPines>38&&n.receipt.nearbyPines<150);
for(const q of n.root.children){assert([...q.geometry.attributes.position.array].every(Number.isFinite));}
console.log(JSON.stringify({totalRidgePines:rows.length,nearby:n.receipt,groundedAndTrailClear:true}));n.dispose();
