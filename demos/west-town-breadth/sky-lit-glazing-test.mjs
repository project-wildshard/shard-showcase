import assert from 'node:assert/strict';
import * as T from 'three';
import {fitSkyLitGlazing,glazingDistricts,paneZone} from './sky-lit-glazing.mjs';
const scene=new T.Scene(),panes=[],material=new T.MeshStandardMaterial();
for(const q of glazingDistricts){
 const m=q.min.map((v,i)=>(v+q.max[i])/2);
 assert.equal(paneZone(...m),q.name);
 const pane=new T.Mesh(new T.BoxGeometry(.1,.2,.1),material);
 pane.name='Rebuilt block glass';pane.position.set(...m);panes.push(pane);scene.add(pane);
}
assert.equal(paneZone(-57,2,0),null);
const trim=new T.Mesh(new T.BoxGeometry(.1,.2,.1),material);trim.position.copy(panes[0].position);trim.name='Rebuilt block oak';scene.add(trim);
const points=panes.map(o=>o.geometry.attributes.position.array.slice());
const r=fitSkyLitGlazing(scene);
assert.deepEqual(Object.values(r.counts),[24,24,24]);
assert.equal(r.meshes,3);
assert.equal(r.variants,1);
assert.equal(trim.material,material);
for(const [i,pane] of panes.entries()){
 assert.notEqual(pane.material,material);
 assert.deepEqual(pane.geometry.attributes.position.array,points[i]);
}
console.log(JSON.stringify(r));
