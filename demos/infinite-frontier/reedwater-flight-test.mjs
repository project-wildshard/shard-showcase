import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {reedFlockHomes,reedFlightPose,activeFlock} from './reedwater-flight.mjs';
import {buildReedwaterFlock} from './reedwater-crane.mjs';
const f=buildReedwaterFlock(),home=reedFlockHomes[0];
assert(!activeFlock(0,0)&&activeFlock(home.x,home.z));
assert.equal(f.state().flying,0);
f.tick(.01,{...home,y:8.13});
assert(f.state().triggered);
assert.equal(f.state().flying,0);
f.tick(3,{...home,y:8.13});
assert.equal(f.state().flying,9);
const k=f.state().first;
assert(Math.hypot(k.x-home.x,k.z-home.z)>17&&k.y>home.y+6);
let measured=0;
for(const p of reedFlockHomes){
 const a=reedFlightPose(p,p.lag-.00001,0),b=reedFlightPose(p,p.lag+.00001,0);
 assert(Math.hypot(a.x-b.x,a.z-b.z)<.00001);
 for(let t=1;t<11.1;t+=.29){
  const q=reedFlightPose(p,t,2.88);
  assert(q.y>groundAtWalk(q.x,q.z)-.4);
  assert(q.flightFraction>=0&&q.flightFraction<=1&&Number.isFinite(q.wing));measured++;
 }
}
let meshes=0;f.root.traverse(o=>{if(o.isMesh)meshes++;});
assert(meshes<=100);
console.log(JSON.stringify({birds:reedFlockHomes.length,measuredNativePathSamples:measured,geometryMeshes:meshes,species:'procedural wading crane',takeoffInputs:'distance to real player'}));
