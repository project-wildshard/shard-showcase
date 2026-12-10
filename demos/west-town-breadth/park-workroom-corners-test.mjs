import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {laneChamfer,buildMasonryReturn} from './park-lane-massing.mjs';
import {buildParkWorkroomCorner,dyeNorthWestCorner} from './park-workroom-corners.mjs';

const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const controls=[];
function make(id){
 const l=lots[id-1],shape=id===28?dyeNorthWestCorner(l):laneChamfer(l);
 const d=drafter(),group=new T.Group();
 const fit=()=>buildParkWorkroomCorner({d,l,shape,surf,floorY:()=>.061,id});
 const r=id===28?fit():buildMasonryReturn({d,l,surf,floorY:()=>.061,rebuildFace:fit});
 const batches=d.attach(group);group.updateMatrixWorld(true);
 return {shape,group,r,batches,l};
}
for(const id of [28,30]){
 const b=make(id),q=make(id);
 assert.deepEqual(b.r,q.r);
 assert.deepEqual(b.group.children.map(m=>m.geometry.attributes.position.array),q.group.children.map(m=>m.geometry.attributes.position.array));
 const {shape,group,r,batches,l}=b;
 const report=id===28?r:r.workroomCorner;
 assert.equal(report.lot,id);
 assert(report.rows>=8);
 for(const h of [.14,.82,2.73,3.08,5.62,8.32]){
  for(const u of [.03,.34,.69,.97]){
   const pt=new T.Vector3(...shape.point(u,h));
   assert(Math.abs(shape.signed(...pt.toArray()))<1e-6);
   if(id===30&&h>=1.54&&h<=2.84&&u>.15&&u<.84)continue;
   const origin=new T.Vector3(...shape.point(u,h,.93)),dir=pt.clone().sub(origin).normalize();
   const hit=new T.Raycaster(origin,dir,0,1.48).intersectObject(group,true)[0];
   assert(hit&&Math.abs(hit.point.distanceTo(pt))<.15,[id,u,h,hit?.point.toArray()]);
   assert(hit.face.normal.dot(dir)<-.23,[id,u,h,hit.face.normal.dot(dir)]);
  }
 }
 if(id===30){
  const start=new T.Vector3(...shape.point(.5,2.41,.92)),o=new T.Vector3(...shape.point(.5,2.41));
  const hit=new T.Raycaster(start,o.clone().sub(start).normalize(),0,1.8).intersectObject(group,true)[0];
  assert(hit&&hit.distance>start.distanceTo(o)+.056);
  assert.equal(r.soffitClosure,true);
 }
 const bounds=new T.Box3().setFromObject(group);
 assert(bounds.min.x>l.x0&&bounds.max.x<l.x1&&bounds.min.z>l.z0&&bounds.max.z<l.z1);
 assert(bounds.min.y>=-.003&&bounds.max.y<=l.h+.024,JSON.stringify([id,bounds]));
 controls.push({id,batches,receipt:r,bounds:[bounds.min.toArray(),bounds.max.toArray()]});
}
console.log(JSON.stringify({isolatedCorners:controls,sourceBoundaryAndFacing:true,repeatable:true}));
