import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
import {draftOpenTrade} from './main-street-open-trades.mjs';

const floor=new T.Vector3(0,-1,0);
for(const [id,width,y,top] of [[3,2.76,.49,2.17],[4,2.75,.30,2.88],[4,3.32,.86,2.88],[5,2.65,.42,2.82]]){
 for(const i of [0,2]){
  const x=i===0?-3.2:3.4,lo=x-width/2,hi=x+width/2;
  const path=[[lo,y],[hi,y],[hi,top]];
  if(id===3)for(let j=1;j<=22;j++)path.push([x+width*.5*Math.cos(Math.PI*j/22),top+width*.35*Math.sin(Math.PI*j/22)]);
  else path.push([lo,top]);
  const q={x,width,foot:y,top,path,door:false};
  const run=()=>{
   const d=drafter(),group=new T.Group();
   const proof=draftOpenTrade({d,t:new T.Matrix4(),q,id,i,prism});
   const triangles=d.attach(group);group.updateMatrixWorld(true);
   return {proof,triangles,group};
  };
  const a=run(),b=run();
  assert.deepEqual(a.proof,b.proof);assert.deepEqual(a.triangles,b.triangles);
  assert.throws(()=>draftOpenTrade({d:drafter(),q:{...q,door:true},id,i,prism}),/never replace/);
  for(const [n,m] of a.group.children.entries()){
   for(const attr of ['position','normal','color']){
    const v=m.geometry.getAttribute(attr).array;
    assert(v.every(Number.isFinite));assert.deepEqual(v,b.group.children[n].geometry.getAttribute(attr).array);
   }
  }
  const vol=new T.Box3().setFromObject(a.group);
  assert(vol.max.z<.036&&vol.min.z>=-1.281&&a.proof.displayPieces>=7&&!a.proof.nativeCollisionChanged);
  const r=new T.Raycaster();
  for(const p of [-.38,-.26,0,.26,.38]){
   r.set(new T.Vector3(x+width*p,y+1.2,.155),floor);r.far=1.4;
   assert(!r.intersectObject(a.group,true).length,'display casts no new walking obstacle');
   r.set(new T.Vector3(x+width*p,y+(top-y)*.5,1),new T.Vector3(0,0,-1));r.far=3;
   const hit=r.intersectObject(a.group,true)[0];
   assert(hit&&hit.point.z<=.035&&hit.point.z>=-1.23,'opening has real recessed visible geometry');
  }
 }
}
console.log('All open-trade profiles: deterministic, recessed, street clearance unchanged.');
