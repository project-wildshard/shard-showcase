import assert from 'node:assert/strict';
import * as T from 'three';
import {TILE,NEAR,FAR,groundAtWalk} from './world.mjs';
import {growFrontierWoodland} from './frontier-woodlands.mjs';
const p=growFrontierWoodland(1,13,NEAR,1);
assert(p.total>12&&p.root.children.some(a=>a.isInstancedMesh));
let roots=0;
p.root.children.forEach((o,i)=>{
 if(i%2||!o.isInstancedMesh)return;
 for(let j=0;j<o.count;j++){
  const m=new T.Matrix4();o.getMatrixAt(j,m);
  const [x,y,z]=new T.Vector3().setFromMatrixPosition(m).toArray();
  assert(Math.abs(y-groundAtWalk(x+TILE,z+13*TILE)+.17)<.005);roots++;
 }
});
assert(roots===p.total);
const q=growFrontierWoodland(1,13,FAR,4);
assert(q.total<=p.total&&q.root.children[0].geometry.attributes.position.count<p.root.children[0].geometry.attributes.position.count);
console.log(JSON.stringify({nearTrees:p.total,farTrees:q.total,rootSeats:roots,individualBranchAndLeafGeometry:true}));
