import assert from 'node:assert/strict';
import {EMBER_QUARRY_LENGTH,emberQuarryAtDistance} from './emberbraid-fan-field.mjs';
import {groundAtWalk} from './world.mjs';
import {buildEmberHoist} from './emberbraid-quarry-hoist.mjs';
const h=buildEmberHoist(),a=h.update(0),b=h.update(4);
assert(h.receipt.minGroundClearance>4.9&&h.receipt.cableMetres>46);
assert(h.receipt.towers===2&&h.receipt.groundedFeet===8&&b-a>.23&&h.carrierPhase()===b);
for(let n=0;n<EMBER_QUARRY_LENGTH;n+=2){
 const p=emberQuarryAtDistance(n);assert(h.clear({y:groundAtWalk(p.x,p.z)},p.x,p.z));
}
console.log(JSON.stringify({...h.receipt,carrierMoved:b-a,pathClear:true}));h.dispose();
