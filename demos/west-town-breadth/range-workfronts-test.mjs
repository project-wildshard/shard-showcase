import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';
import {rebuildRangeWorkfront,rangeWorkfrontDoors} from './range-workfronts.mjs';

const proof=[];
for(const [id,w,h] of [[42,14.2,10.5],[43,13.2,9]]){
 const run=()=>{
  const g=new T.Group(),d=drafter();
  const r=rebuildRangeWorkfront({d,t:new T.Matrix4(),w,h,id,surf,prism});
  d.attach(g);g.updateMatrixWorld(true);return {g,r};
 };
 const a=run(),b=run();assert.deepEqual(a.r,b.r);
 for(const [i,o] of a.g.children.entries())assert.deepEqual(o.geometry.attributes.position.array,b.g.children[i].geometry.attributes.position.array);
 const bounds=new T.Box3().setFromObject(a.g);
 assert(bounds.min.x>=-w/2-.0002&&bounds.max.x<=w/2+.0002&&bounds.max.y<=h+.0002);
 assert(bounds.max.z<.205&&bounds.min.y<=-.125);
 const hit=(x,y)=>new T.Raycaster(new T.Vector3(x,y,2),new T.Vector3(0,0,-1),0,3.5).intersectObject(a.g,true)[0]?.point.z;
 let deep=0,wall=0;
 for(const q of rangeWorkfrontDoors(w))for(const dx of [-.34,0,.34])for(const t0 of [.29,.51,.72]){
  const z=hit(q.u+dx,q.lo+(q.hi-q.lo)*t0);
  assert(z<-.39&&z>-.58,[id,q,dx,t0,z]);deep++;
 }
 for(const q of a.r.bays){
  for(const dx of [-.26,0,.26])for(const y of [q.bottom+.44,(q.bottom+q.spring)*.5,q.spring-.11]){
   const z=hit(q.u+dx,y);assert(z<-.24&&z>-.56,[id,q,dx,y,z]);deep++;
  }
  const z=hit(q.u,q.crown+.36);assert(Math.abs(z)<.002,[id,q,z]);wall++;
 }
 for(const x of [-w*.48,-w*.34,w*.34,w*.48])for(const y of [.17,2.57,3.19,h-.08]){
  const z=hit(x,y);assert(z!==undefined&&z>-.075&&z<.204,[id,x,y,z]);wall++;
 }
 assert(a.r.stoneCount>=160&&a.r.voussoirs===45);
 proof.push({id,deep,wall,bounds:[bounds.min.toArray(),bounds.max.toArray()],scene:a.r});
}
console.log(JSON.stringify({repeatable:true,doorsAndRecessesChecked:true,faces:proof}));
