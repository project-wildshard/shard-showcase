import assert from 'node:assert/strict';
import * as T from 'three';
import {buildWatercourtKeepersCeramics} from './watercourt-keepers-ceramics.mjs';
const s=new T.Scene(),g=new T.Group();g.name='Range watercourt, five lots and fitted stone gutters';
const meshes=[];
for(const z of [37.91,45.63]){
 const m=new T.Mesh(new T.BoxGeometry(.25,1.62,2.83,1,10,16),new T.MeshStandardMaterial());
 m.position.set(-42.525,2.83,z);m.name='Rebuilt block plaster';meshes.push(m);g.add(m);
}
s.add(g);const geo=meshes.map(m=>m.geometry),a=buildWatercourtKeepersCeramics(s),r=a.receipt;
assert.equal(r.ceramicPanels.length,2);
assert.equal(r.glazedTesserae,528);assert.equal(r.addedColliders,0);assert.equal(r.drawBatches,2);
assert.ok(r.sceneryOnly&&r.originalWallSlotsAndRoutesUnchanged&&r.wallProofRays>=50);
assert(a.root.children.every(m=>m.geometry.boundingBox.min.y>2.30));
a.toggle(false);assert.equal(a.root.visible,false);
a.toggle(true);assert.equal(a.root.visible,true);
assert.deepEqual(meshes.map(m=>m.geometry),geo);
console.log(JSON.stringify(r));
