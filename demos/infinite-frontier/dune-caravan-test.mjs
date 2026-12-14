import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {caravanStart,caravanSeat,caravanSegments,caravanLength,caravanNearest} from './dune-caravan-route.mjs';
import {buildDuneCaravan} from './dune-caravan-look.mjs';
let minimum=Infinity,grade=0,points=0,previous=groundAtWalk(caravanStart.x,caravanStart.z);
for(let i=1;i<=Math.ceil(caravanLength);i++){
 const m=Math.min(caravanLength,i),s=caravanSeat(m),y=groundAtWalk(s.x,s.z);
 assert(caravanNearest(s.x,s.z).distance<.004);
 minimum=Math.min(minimum,y);grade=Math.max(grade,Math.abs(y-previous));previous=y;points++;
}
assert(grade<.55&&minimum>WATER+5.9&&caravanLength>800&&caravanLength<850,JSON.stringify({grade,minimum,caravanLength}));
const t=buildDuneCaravan();
assert(t.receipt.shadeShelters===3&&t.receipt.wayposts===11&&caravanSegments.length===5);
console.log(JSON.stringify({walkMetres:caravanLength,minimumGround:minimum,steepestMetre:grade,sampledPoints:points,...t.receipt}));
