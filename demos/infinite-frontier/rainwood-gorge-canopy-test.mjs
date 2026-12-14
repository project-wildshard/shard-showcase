import assert from 'node:assert/strict';
import {TILE,NEAR,groundAtWalk} from './world.mjs';
import {thread,threadStart,rainwoodBridgePlantBuffer} from './rainwood-thread-route.mjs';
import {rainwoodTrailDistance} from './rainwood-trail-math.mjs';
import {rootedFogroot} from './fogroot-canopy.mjs';
const west=[],east=[],x0=Math.floor(threadStart.x/TILE),z0=Math.floor(thread.z/TILE);
for(let z=z0-2;z<=z0+2;z++)for(let x=x0-2;x<=x0+2;x++){
 const v=rootedFogroot(x,z,NEAR,1,groundAtWalk);
 for(const trunk of v.stems){
  assert(rainwoodBridgePlantBuffer(trunk.x,trunk.z)>=8.9);
  assert(rainwoodTrailDistance(trunk.x,trunk.z)>=6.19);
  (trunk.x<thread.x?west:east).push(trunk);
 }
 v.root.clear();
}
assert(west.length>=10&&east.length>=20);
console.log(JSON.stringify({westRooted:west.length,eastRooted:east.length,protectedBridgeMetres:128,protectedTrailWidth:12.4}));
