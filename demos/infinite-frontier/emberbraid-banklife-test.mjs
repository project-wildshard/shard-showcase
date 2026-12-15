import assert from 'node:assert/strict';
import {buildEmberBraidBankLife,emberBraidPlants} from './emberbraid-banklife.mjs';
import {emberSeat,emberDescentAt,emberDescentLocalPoint,EMBER_DESCENT_LENGTH} from './emberbraid-fan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const x=emberBraidPlants();
for(const y of [...x.roots,...x.trees]){
 const q=emberSeat(y.s,y.v);
 assert(Math.abs(groundAtWalk(q.x,q.z)-y.y)<.001&&y.y>WATER+.55);
 assert((emberDescentAt(y.s,y.v)?.dist??Infinity)>9.7);
}
const h=buildEmberBraidBankLife();assert(h.receipt.reedFans>1200&&h.receipt.willows>50&&h.receipt.draws===3);
for(let t=0;t<EMBER_DESCENT_LENGTH;t+=2){
 const p=emberDescentLocalPoint(t),q=emberSeat(p.s,p.v);
 assert(h.clear({y:p.y},q.x,q.z));
}
console.log(JSON.stringify({...h.receipt,rooted:true,dryTrail:true}));h.dispose();
