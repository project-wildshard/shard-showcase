import assert from 'node:assert/strict';
import {ford} from './wayfarer-arches.mjs';
import {bridgeEntry,bridgeCanAdvance,rampY,HALF_ROUTE,RAMP,WALK_Y} from './wayfarer-traversal.mjs';
import {groundAtWalk,move} from './world.mjs';
let state={...bridgeEntry,y:rampY(bridgeEntry.x,bridgeEntry.z),vy:0},max=0;
const start=state.x,inputs={forward:true,back:false,left:false,right:false,fast:true,jump:false};
for(let i=0;i<360;i++){
 const next=move(state,inputs,1/60,rampY,bridgeCanAdvance);
 assert(next.x>state.x);max=Math.max(max,Math.abs(next.y-state.y));state=next;
 if(state.x>ford.east+RAMP+.25)break;
}
assert(state.x>ford.east+RAMP&&state.x-start>156&&max<.73);
assert.equal(rampY(ford.x,ford.z),WALK_Y);
assert(rampY(ford.x,ford.z+HALF_ROUTE+.5)===groundAtWalk(ford.x,ford.z+HALF_ROUTE+.5));
assert.equal(bridgeCanAdvance({x:ford.x,z:ford.z,y:WALK_Y},ford.x,ford.z+3),false);
assert.equal(bridgeCanAdvance({x:ford.x,z:ford.z,y:WALK_Y-8},ford.x,ford.z+3),true);
console.log(JSON.stringify({deck:WALK_Y,xStart:start,xEnd:state.x,crossed:state.x-start,maxStep:max,sideRailGuard:true}));
