import test from 'node:test';import assert from 'node:assert/strict';
import {shapeLowerLeg} from './leg-shape.mjs';
test('calf anatomy mirrors across the legs without moving the knee or ankle sockets',()=>{
 const l={x:.018,y:-.157,z:-.043},r={x:-.018,y:-.157,z:-.043};
 shapeLowerLeg(l,1,1);shapeLowerLeg(r,-1,1);
 assert.equal(l.x,-r.x);assert.equal(l.z,r.z);assert(l.z<-.047);
 for(const y of [0,-.020,-.388]){
  const v={x:.02,y,z:.014};shapeLowerLeg(v,1,1);
  assert.deepEqual(v,{x:.02,y,z:.014});
 }
});
