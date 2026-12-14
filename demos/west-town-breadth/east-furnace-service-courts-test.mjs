import * as T from 'three';
import assert from 'node:assert/strict';
import {terrain,groundY} from '../east-gate-verge/terrain.mjs';
import {buildEastFurnaceServiceCourts} from './east-furnace-service-courts.mjs';
const scene=new T.Scene(),parent=new T.Group();parent.rotation.y=-Math.PI/2;parent.name='W0a East outdoor art continuation east of x=3';
const floor=terrain();floor.name='Clipped existing East road terrain';parent.add(floor);scene.add(parent);
const models=[];
for(const [x,z] of [[-24,-46],[24,-53]]){
 const a=new T.Group(),m=new T.Mesh(new T.BoxGeometry(2.9,3.55,3.02).translate(0,1.78,0));
 m.name='Coked_firebox';a.position.set(x,groundY(x,z)-.08,z);a.add(m);parent.add(a);models.push([m,m.geometry,m.material]);
}
const road=floor.geometry;const r=buildEastFurnaceServiceCourts(scene,scene);
assert(r.receipt.protectedEastRoad&&r.receipt.originalFurnaces===2&&r.receipt.pavingPieces>100);
for(const [m,g,mat] of models)assert(m.geometry===g&&m.material===mat);
assert.equal(r.root.children.length,2);assert.equal(floor.geometry,road);
r.toggle(false);assert(!r.root.visible);
console.log(JSON.stringify(r.receipt));
