import assert from 'node:assert/strict';
import {seedEmberTalus,buildEmberTalus} from './emberbraid-quarry-talus.mjs';
import {emberSeat,emberQuarryAtDistance,EMBER_QUARRY_LENGTH} from './emberbraid-fan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const a=seedEmberTalus(),m=buildEmberTalus();
for(const q of a){const p=emberSeat(q.s,q.v);assert(Math.abs(groundAtWalk(p.x,p.z)-q.y)<.0001&&q.y>WATER+20);}
for(let j=0;j<EMBER_QUARRY_LENGTH;j+=2){const p=emberQuarryAtDistance(j);assert(m.clear({y:groundAtWalk(p.x,p.z)},p.x,p.z));}
assert(a.length>210&&m.receipt.draws===4);
console.log(JSON.stringify({...m.receipt,grounded:true,continuousRouteClear:true}));m.dispose();
