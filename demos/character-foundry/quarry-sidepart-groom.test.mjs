import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group,Mesh,MeshPhysicalMaterial,SphereGeometry} from 'three';
import {quarryLine,quarryLift,addQuarrySidepart,QUARRY_SIDEPART} from './quarry-sidepart-groom.mjs';
import {HAIR} from './appearance.mjs';
test('Quarry defines temple recession, short back taper and raised front section independently',()=>{
 assert(HAIR.includes(QUARRY_SIDEPART));
 assert(quarryLine(.055,.051)>quarryLine(0,.088)+.008);
 assert(quarryLine(0,-.088)<-.030);
 assert(quarryLift(.021,.080,.062,.040)>quarryLift(.005,.041,-.060,.006)+.004);
});
test('Quarry places one fitted shared-index scalp with an edge taper and no loose motion',()=>{
 const m=new MeshPhysicalMaterial({color:0x3c312b}),face=new Mesh(new SphereGeometry(.075,24,21),m),parent=new Group();
 addQuarrySidepart(parent,face,m);
 const obj=parent.getObjectByName('Quarry / tapered combed side-part');
 assert.equal(parent.children.length,1);assert(!parent.userData.fitGroom);
 const geo=obj.geometry;assert(geo.attributes.position.array.every(Number.isFinite));
 assert(geo.index.count>geo.attributes.position.count*2);
 assert([...geo.attributes.uv.array].some((x,i)=>i%2===1&&x===0));
});
