import assert from 'node:assert/strict';
import {planWestJunctionWalk} from './west-junction-approach-walk.mjs';
import {makeWestJunctionCopperReveal} from './west-junction-copper-reveal.mjs';
const old=planWestJunctionWalk(()=>0),r=makeWestJunctionCopperReveal(old,[-168.6,-107.4]);
assert(r.receipt.nativeRouteMetres===45.38&&r.receipt.nativeFloorSamples===208&&r.receipt.newColliders===0);
assert.deepEqual(r.frame(0).aim,old.view(0).aim);
for(let j=0;j<=201;j++){
 const t=j/201,q=r.frame(t);assert.deepEqual(q.eye,old.view(t).eye);assert(q.aim.every(Number.isFinite));assert.equal(q.clock,t*12);
}
console.log(JSON.stringify(r.receipt));
