import * as T from 'three';
import assert from 'node:assert/strict';
import {shapeStablePasture} from './stable-lane-and-pasture.mjs';
import {buildStablePastureSightlines} from './stable-pasture-sightlines.mjs';
const scene=new T.Scene(),base=new T.Group(),ground=new T.Mesh(new T.BoxGeometry(250,.7,230)),road=new T.Mesh(new T.BoxGeometry(9,.06,60));
scene.add(base);base.add(ground,road);ground.name='WIP_precinct_ground';road.name='Stable_to_paddock_approach';
const original=[ground.geometry,road.geometry,ground.material];const f=()=>0;
shapeStablePasture({scene,base,floorY:f});
const berms=scene.getObjectByName('Stable paddock scalloped turf banks beyond the hoof track');
const native=berms.children.map(o=>o.geometry);
const r=buildStablePastureSightlines(scene,base,f);
assert(r.receipt.keptNativePathGeometry&&r.receipt.sceneryOnly&&r.receipt.newDraws===0&&r.receipt.newColliderCount===0);
for(const [i,o] of berms.children.entries()){
 assert.notEqual(o.geometry,native[i]);const a=o.geometry.attributes.position,b=native[i].attributes.position;
 assert.deepEqual(o.geometry.index.array,native[i].index.array);
 for(let j=0;j<a.count;j++){
  assert.equal(a.getX(j),b.getX(j));assert.equal(a.getZ(j),b.getZ(j));assert(a.getY(j)<b.getY(j)+.004);
 }
}
r.toggle(false);
assert(berms.children.every((o,i)=>o.geometry===native[i]));assert(ground.geometry===original[0]&&road.geometry===original[1]&&ground.material===original[2]);
r.toggle(true);assert(r.receipt.reshapedPastureBanks.every(o=>o.newCrest<o.oldCrest-.70));
console.log(JSON.stringify(r.receipt));
