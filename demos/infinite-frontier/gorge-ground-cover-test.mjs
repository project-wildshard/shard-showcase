import assert from 'node:assert/strict';
import {renderedHeight,NEAR,TILE} from './world.mjs';
import {coverGorgeChunk} from './gorge-ground-cover.mjs';
const p=coverGorgeChunk(-1,-1),q=coverGorgeChunk(-1,-1);
assert(p.tufts>250&&p.slabs>5&&p.mesh.geometry.attributes.position.count>4000);
assert.equal(p.tufts,q.tufts);assert.equal(p.slabs,q.slabs);
assert.deepEqual(p.mesh.geometry.attributes.position.array,q.mesh.geometry.attributes.position.array);
const a=p.mesh.geometry.attributes.position;
for(let k=0;k<a.count;k++){
 const x=a.getX(k)-TILE,z=a.getZ(k)-TILE;
 assert(Math.abs(a.getY(k)-renderedHeight(-1,-1,x,z,NEAR))<2.25);
}
console.log(JSON.stringify({tufts:p.tufts,slabs:p.slabs,worldConvention:'absolute seeded terrain',newColliders:0}));
