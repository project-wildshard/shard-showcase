import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {terraceLeaf,oakCoreInfo,isOakCrownCore} from './oak-leaf.mjs';
import {buildSluiceTerrace} from './sluice-terrace.mjs';
const leaf=terraceLeaf([0,3.8,0],.53,.233,.052,31);
assert.equal(leaf.attributes.position.count,15);
assert.equal(leaf.index.count/3,16);
assert.ok([...leaf.attributes.position.array,...leaf.attributes.normal.array].every(Number.isFinite));
const width=(row)=>{
 const p=leaf.attributes.position,i=row*3;
 return Math.hypot(p.getX(i+2)-p.getX(i),p.getY(i+2)-p.getY(i),p.getZ(i+2)-p.getZ(i));
};
assert.ok(width(2)>width(0)*12&&width(2)>width(4)*20);
const archived=buildSluiceTerrace(),refined=buildSluiceTerrace(true);
const c=o=>o.getObjectByName('Sluice terrace crown').geometry;
const base=c(archived).attributes.position.count/3,repl=c(refined).attributes.position.count/3;
assert.equal(refined.userData.oakLeaves,1848);
assert.equal(repl,1848*16);
assert.ok(repl-base<19000);
for(const o of archived.children.filter(o=>o.name!=='Sluice terrace crown')){
 const match=refined.getObjectByName(o.name);
 assert.deepEqual(o.geometry.attributes.position.array,match.geometry.attributes.position.array);
}
assert.deepEqual(archived.position.toArray(),refined.position.toArray());
assert.deepEqual(archived.scale.toArray(),refined.scale.toArray());
const a=archived.userData.terrace,b=refined.userData.terrace;
for(const label of ['streetOnly','wallLegs','arcadeBays','espalier'])assert.equal(a[label],b[label]);
assert.ok(b.bounds[0][0]>=7.55&&b.bounds[1][2]<=-1.30);
assert.ok(b.bounds[1][1]<a.bounds[1][1]+.23);
const stub=new T.Group();
const objs=['Distant · Oak • flared trunk and tapering forks','Distant · Oak • individual folded broadleaf geometry','Distant · Oak • layered asymmetric crown cores'].map((n,i)=>{
 const mesh=new T.Mesh(new T.BoxGeometry(.8,.9,1),new T.MeshBasicMaterial());
 mesh.position.set(i*.14,i*.19,0);mesh.name=n;stub.add(mesh);return mesh;
});
const cooked=oakCoreInfo(stub);
assert.deepEqual(cooked,{coreNodes:1,coreMeshes:1});
assert.equal(stub.children.length,3);
for(const [i,o] of stub.children.entries())assert.equal(isOakCrownCore(o),i===2);
const file=new URL('../../public/assets/wildshard-art/wsc-prop-012-deciduous-tree-far.glb',import.meta.url);
const bytes=await readFile(file);
const actual=(await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'./')).scene;
const pared=oakCoreInfo(actual);
assert.deepEqual(pared,{coreNodes:1,coreMeshes:4});
const count={core:0,other:0};
actual.traverse(o=>{if(o.isMesh)count[isOakCrownCore(o)?'core':'other']++;});
assert.deepEqual(count,{core:4,other:11});
console.log(JSON.stringify({leaves:refined.userData.oakLeaves,oldCrownTriangles:base,crownTriangles:repl,oldTerrace:a,refinedTerrace:b,preservedShell:true,coreNodes:pared.coreNodes,coreMeshes:pared.coreMeshes}));
