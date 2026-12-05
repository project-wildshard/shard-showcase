import assert from 'node:assert/strict';
import * as T from 'three';
import {fitTerraceWall} from './terrace-coursing.mjs';
import {buildSluiceTerrace} from './sluice-terrace.mjs';

const a=buildSluiceTerrace(true,true),b=buildSluiceTerrace(true,true,true);
assert.equal(a.userData.terraceWall,undefined);
const {bounds:oldBounds,...oldMeta}=a.userData.terrace;
const {bounds:newBounds,...newMeta}=b.userData.terrace;
assert.deepEqual(newMeta,oldMeta);
for(let i=0;i<3;i++){
 assert.ok(newBounds[0][i]>=oldBounds[0][i]);
 assert.ok(newBounds[1][i]<=oldBounds[1][i]);
}
assert.deepEqual(b.userData.oakFooting,a.userData.oakFooting);
assert.equal(b.userData.oakLeaves,a.userData.oakLeaves);
assert.deepEqual(b.children.map(x=>x.name),a.children.map(x=>x.name));
for(const m of b.children){
 if(/ (stone|mortar)$/.test(m.name))continue;
 const prev=a.getObjectByName(m.name);
 for(const key of Object.keys(m.geometry.attributes))
  assert.deepEqual(m.geometry.attributes[key].array,prev.geometry.attributes[key].array,m.name+key);
}

const meshes=[];
const path=[[23.89,-4.08],[26.53,-3.66],[30.12,-4.30],[34.13,-6.01],[35.18,-9.78]];
const wall=fitTerraceWall(path,[.42,.67,.93,1.04],(g,type,k)=>meshes.push({g,type,k}));
assert.deepEqual(wall,b.userData.terraceWall);
assert.equal(wall.straightRuns,4);
assert.equal(meshes.length,4+wall.copingPieces+wall.fieldStones);
for(const course of wall.joints)for(let i=1;i<course.rows;i++){
 const [prev,cur]=course.joints.slice(i-1,i+1);
 assert.ok(Math.abs(cur[0]-prev[0])>.16,'Break joints at the return');
}
const shells=meshes.filter(x=>x.type==='mortar');
const p=(attr,i)=>new T.Vector3().fromBufferAttribute(attr,i);
const lower=(attr)=>new Set(Array.from({length:attr.count},(_,idx)=>p(attr,idx)).filter(v=>v.y<0).map(v=>v.toArray().join('/')));
for(let i=1;i<shells.length;i++){
 const lo=lower(shells[i-1].g.attributes.position),hi=lower(shells[i].g.attributes.position);
 assert.equal([...lo].filter(k=>hi.has(k)).length,2,'Footing corners miter without cracks');
}
for(const {g,k} of meshes){
 const attr=g.attributes.position;
 for(let i=0;i<attr.count;i+=3){
  const x=p(attr,i), y=p(attr,i+1), z=p(attr,i+2);
  assert.ok(y.sub(x).cross(z.sub(x)).lengthSq()>1e-14,'Nondegenerate stone face '+k);
 }
}
console.log(JSON.stringify({wall,insetBounds:newBounds,originalBounds:oldBounds,unchangedNonWallMeshes:true}));
