import assert from 'node:assert/strict';
import * as T from 'three';
import {buildWorkshop} from './workshop.mjs';
import {benchLegs,benchTool,quenchRest} from './repair-bench.mjs';
const old=buildWorkshop(true,true,true,true,true);
const room=buildWorkshop(true,true,true,true,true,true);
assert.deepEqual(room.userData.openRoom,old.userData.openRoom);
assert.deepEqual(room.userData.bellows,old.userData.bellows);
assert.deepEqual(room.userData.vault,old.userData.vault);
assert.equal(room.userData.nearBench.forwardM,1.32);
assert.equal(room.userData.nearBench.workPieces,3);
assert.equal(buildWorkshop(true,true,true,true,false,true).userData.nearBench,undefined);
old.updateMatrixWorld(true);room.updateMatrixWorld(true);
const ray=new T.Raycaster(),v=(...a)=>new T.Vector3(...a);
const p=v(...benchTool),rays=[],depth=[],oldRays=[];
const oldP=p.clone();oldP.x-=.08;oldP.z-=1.32;
for(const x of [-3.1,-2.7,-2.3,-1.9,-1.5,-1.05,-.62,-.13,.40,.80]){
 const eye=v(x,1.604,4.72);
 ray.set(eye,oldP.clone().sub(eye).normalize());
 const archived=ray.intersectObject(old,true)[0];
 if(archived?.object.name==='Rook bay: black iron'&&archived.point.distanceTo(oldP)<.19)oldRays.push(x);
 ray.set(eye,p.clone().sub(eye).normalize());
 const hit=ray.intersectObject(room,true)[0];
 if(hit?.object.name==='Rook bay: black iron'&&hit.point.distanceTo(p)<.19){
  rays.push(x);depth.push(hit.point.z);
 }
}
assert.ok(rays.length>=6,{rays,depth});
const floor=room.getObjectByName('Rook bay: soot-darkened rubble'), y=[];
for(const [x,z] of benchLegs){
 ray.set(v(x,.165,z),v(0,-1,0));
 const point=ray.intersectObject(floor)[0]?.point;
 assert.ok(point&&point.y>.113&&point.y<.189,{x,z,y:point?.y});
 y.push(point.y);
}
assert.ok(quenchRest[1]<-2.4&&oldP.z<p.z);
console.log(JSON.stringify({bench:room.userData.nearBench,visibleFrom:rays,oldVisibleFrom:oldRays,visibleSurfaceZ:[Math.min(...depth),Math.max(...depth)],legFloorY:y,
 sameWorkshopBounds:true,sameVault:true,sameBellows:true}));
