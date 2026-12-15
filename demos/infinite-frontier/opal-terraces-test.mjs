import assert from 'node:assert/strict';
import {opalBasins,opalSeat,opalArrival,opalZone,opalBasinOffset} from './opal-terraces.mjs';
import {groundAtWalk} from './world.mjs';
import {buildOpalLakes} from './opal-lakes.mjs';
const sample=(s,t)=>{const p=opalSeat(s,t);return groundAtWalk(p.x,p.z);};
const q=opalArrival(),m=buildOpalLakes();
assert(opalZone(q.x,q.z)>.9&&m.receipt.opalPools===7);
for(const b of opalBasins){
 const floor=sample(b.s,b.t),south=sample(...opalBasinOffset(b,1.5,1.03)),north=sample(...opalBasinOffset(b,4.75,1.03));
 assert(b.y-floor>25&&south>b.y+.2&&north>b.y+.2,JSON.stringify({b:b.i,floor,south,north,y:b.y}));
}
m.tick(4,q.x,q.z);assert(m.state().opalPoolsLive>=3&&m.state().opalPoolsLive<7);
console.log({...m.receipt,...m.state(),span:opalBasins.at(-1).s-opalBasins[0].s});m.dispose();
