import assert from 'node:assert/strict';
import * as T from 'three';
import {hangWatercourseGardens} from './watercourse-hanging-gardens.mjs';
const scene=new T.Scene(),base=new T.Group(),wallGroup=new T.Group(),floor=new T.Mesh(new T.PlaneGeometry(300,300));
floor.name='WIP_precinct_ground';floor.rotation.x=-Math.PI/2;base.add(floor);
wallGroup.name='Range watercourt, five lots and fitted stone gutters';scene.add(base,wallGroup);
for(const x of [-42.2,-30.55]){
 const m=new T.Mesh(new T.BoxGeometry(.22,9,33),new T.MeshStandardMaterial());
 m.position.set(x,4.5,21.5);m.name='Original limestone wall';wallGroup.add(m);
}
const states=Array.from({length:190},(_,i)=>({x:-36.65,y:0,z:10+i/10}));
const w=hangWatercourseGardens(scene,base,{states}),r=w.receipt;
assert(r.wallGardens.length>=4&&r.wallGardens.length<=6&&r.wallGardens.every(x=>x.wallSeats===7&&x.minDistanceFromNativeWalk>2.1)&&r.modeledPlantLeaves===290*r.wallGardens.length);
assert(r.renderBatches===4&&r.addedColliders===0&&r.nativeWalkUnchanged);
w.toggle(false);assert(!w.root.visible);w.toggle(true);assert(w.root.visible);
console.log(JSON.stringify(r,null,2));
