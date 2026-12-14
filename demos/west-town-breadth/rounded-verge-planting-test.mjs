import assert from 'node:assert/strict';
import * as T from 'three';
import {buildRoundedVergePlanting} from './rounded-verge-planting.mjs';
const scene=new T.Scene(),base=new T.Group(),collider=new T.Mesh(new T.PlaneGeometry(10,10));
scene.add(base);base.add(collider);
const coords=new Float32Array([0,-.012,0,.04,.19,.017,-.04,.19,.017,.04,.19,.017,.13,.31,.08,-.04,.19,.017]);
const owners=['Low verge planting outside the gate approaches','Ground-seated bent sedges in irregular wet patches'].map((name,i)=>{
 const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(coords.slice(),3));
 const root=new T.Group();root.position.set(i*1.4,0,0);scene.add(root);
 const m=new T.Mesh(g,new T.MeshStandardMaterial());m.castShadow=false;m.name=name;root.add(m);return m;
});
scene.updateMatrixWorld(true);
const saved=owners.map(m=>m.geometry);const r=buildRoundedVergePlanting(scene,base);
assert.equal(r.receipt.layers.length,2);assert.equal(r.receipt.drawBatches,2);assert.equal(r.receipt.nativeCollidersAdded,0);
assert.equal(base.children[0],collider);
for(const [i,m] of owners.entries()){
 assert(!m.visible);assert.equal(m.geometry,saved[i]);
 const c=m.parent.children.find(a=>a!==m);
 assert(c?.visible&&!c.castShadow&&c.receiveShadow);
 assert(c.matrix.equals(m.matrix));assert(c.geometry.index.count>80);
 assert(c.geometry.boundingBox.max.y<.31);assert(c.geometry.boundingBox.min.y<0);
 assert(r.receipt.layers[i].ribbons>=2);
 for(const v of c.geometry.attributes.position.array)assert(Number.isFinite(v));
}
r.toggle(false);assert(owners.every(o=>o.visible&&o.parent.children.every(c=>c===o||!c.visible)));
r.toggle(true);assert(owners.every(o=>!o.visible));assert.equal(base.children.length,1);
console.log(JSON.stringify(r.receipt));
