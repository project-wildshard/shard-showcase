import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Group,Mesh,MeshPhysicalMaterial,SphereGeometry} from 'three';
import {harborHairline,harborPath,addHarborBraid,HARBOR_BRAID} from './nari-harbor-braid.mjs';
import {HAIR} from './appearance.mjs';
test('Harbor has a low continuous asymmetric part and descends behind the collar',()=>{
 assert(HAIR.includes(HARBOR_BRAID));
 assert.notEqual(harborHairline(-.025,.075),harborHairline(.025,.075));
 assert(harborHairline(0,.08)-harborHairline(0,-.08)>.06);
 assert(harborPath(1)[1]<-.30&&harborPath(1)[2]<-.06);
});
test('Harbor clips the source surface with shared vertices and pins the running braid root',()=>{
 const material=new MeshPhysicalMaterial({color:0x392b25}),geo=new SphereGeometry(.077,34,28);
 geo.scale(.96,1.21,1.1);const group=new Group(), head=new Mesh(geo,material);
 addHarborBraid(group,head,material);
 const scalp=group.getObjectByName('Harbor / clipped scalp with asymmetric cut').geometry;
 assert(scalp.index.count>scalp.attributes.position.count*2);
 assert(scalp.attributes.position.array.every(Number.isFinite));
 const braid=group.getObjectByName('Harbor / three interlocking tapering locks').geometry.attributes.position;
 const before=braid.array.slice();
 group.userData.fitGroom(1.9,true);
 assert.deepEqual(before.slice(0,51),braid.array.slice(0,51));
 assert.notDeepEqual(before.slice(-51),braid.array.slice(-51));
});
