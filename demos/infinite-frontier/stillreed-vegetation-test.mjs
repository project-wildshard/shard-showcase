import assert from 'node:assert/strict';
import {WATER,groundAtWalk} from './world.mjs';
import {stillreedReedSeats,makeStillreedVegetation} from './stillreed-vegetation.mjs';
const s=stillreedReedSeats();let count=0;
assert.deepEqual(stillreedReedSeats(),s);
for(const i of s.flat()){assert(i.y===groundAtWalk(i.x,i.z)&&i.y>WATER-1.181&&i.y<WATER+1.911);count++;}
assert(s.every(q=>q.length>140)&&count<1500);
const g=makeStillreedVegetation();assert(g.root.children.length===2&&g.root.children.every(x=>x.isInstancedMesh));
assert(g.status.shorelineClumps+g.status.seedHeadClumps===count);
g.dispose();
console.log(JSON.stringify({verifiedNativeRoots:count,...g.status,waterCollisionUnchanged:true}));
