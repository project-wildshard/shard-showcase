import assert from 'node:assert/strict';
import * as T from 'three';
import {map,terrain} from '../east-gate-verge/terrain.mjs';
import {buildEastIronwoodFolds} from './east-ironwood-folds.mjs';

const scene=new T.Scene(),donor=terrain();
donor.name='Untouched East donor';
scene.add(donor);
const original=donor.geometry.attributes.position.array.slice(),originalIndices=donor.geometry.index.array.slice();
const groundEdge=-map.depthFar;
const built=buildEastIronwoodFolds({scene,groundEdge});
assert.equal(scene.children.length,2);
assert.deepEqual(donor.geometry.attributes.position.array,original);
assert.deepEqual(donor.geometry.index.array,originalIndices);
const group=scene.children[1];
assert.equal(group.children.length,5);
assert.ok(built.bands.every(v=>v.minimumX>=112&&v.highest>=24&&v.triangles>8000));
assert.ok(built.bands[0].trees>20&&built.bands[1].trees>40);
assert.throws(()=>buildEastIronwoodFolds({scene,groundEdge:114}));
const N=new T.Vector3(),P=new T.Vector3();
for(const mesh of group.children){
 const p=mesh.geometry.attributes.position,n=mesh.geometry.attributes.normal;
 let upward=0;
 for(let i=0;i<p.count;i++){
  P.fromBufferAttribute(p,i);N.fromBufferAttribute(n,i);
  assert.ok(P.x>groundEdge+1&&P.x<=219&&P.y>=-1.5&&P.y<60);
  assert.ok(Number.isFinite(P.lengthSq())&&Number.isFinite(N.lengthSq()));
  upward+=N.y>.15;
 }
 if(!mesh.name.endsWith('oak coppice'))assert.ok(upward>.94*p.count,mesh.name+' upward normals');
 assert.equal(mesh.castShadow,false);assert.equal(mesh.receiveShadow,false);
}
const other=new T.Scene();
assert.deepEqual(buildEastIronwoodFolds({scene:other,groundEdge}),built);
assert.deepEqual(other.children[0].children.map(m=>m.geometry.attributes.position.array),
 group.children.map(m=>m.geometry.attributes.position.array));
console.log(JSON.stringify({...built,upwardNormals:true,sourceBuffersExact:true,deterministic:true}));
