import assert from 'node:assert/strict';
import * as T from 'three';
import {buildWorkshop} from './workshop.mjs';

const archive=buildWorkshop(true), room=buildWorkshop(true,true);
room.updateMatrixWorld(true);
const rays=new T.Raycaster(), rear=[], floor=[];
for(const x of [-.86,-.55,-.11,.36,.79])for(const y of [1.21,1.54,1.94,2.26]){
 rays.set(new T.Vector3(x,y,.40),new T.Vector3(0,0,-1));
 const hits=rays.intersectObject(room,true);
 assert.ok(hits.at(-1)?.point.z< -3.20,'Rear wall must close the view');
 rear.push(hits.at(-1).point.z);
}
for(const x of [-.72,-.25,.26,.72])for(const z of [.061,-.356,-.773,-1.19,-1.607,-2.024,-2.441,-2.858]){
 rays.set(new T.Vector3(x,.23,z),new T.Vector3(0,-1,0));
 const hit=rays.intersectObject(room,true).find(h=>h.object.name==='Rook bay: soot-darkened rubble'&&h.point.y<.195);
 assert.ok(hit&&hit.point.y>.05&&hit.point.y<.195,'Expected fitted floor along interior');
 floor.push(hit.point.y);
}
const a=archive.userData.bellows,b=room.userData.bellows;
assert.equal(a.period,b.period);assert.deepEqual(a.angleSpan,b.angleSpan);
for(const [axis,offset] of [['X',0],['Y',-.16],['Z',-.65]])for(const end of ['min','max']){
 const k=end+axis;assert.ok(Math.abs(b.swept[k]-a.swept[k]-offset)<1e-10);
}
console.log(JSON.stringify({rearSamples:rear.length,rearZ:[Math.min(...rear),Math.max(...rear)],
 floorSamples:floor.length,floorY:[Math.min(...floor),Math.max(...floor)],
 workroom:room.userData.openRoom,bellows:b},null,2));
