import * as T from 'three';
import assert from 'node:assert/strict';
import {drafter,prism,surf,frontWall} from './rebuilt-block.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import {buildRearTradeUpper} from './two-trade-rear-walls.mjs';

const identity=new T.Matrix4();
const stable={id:26,oak:'#504333',trim:'#a69a7e',sets:[4.55]};
const cloth={id:27,oak:'#514735',wall:'#b6a788',base:'#938978',trim:'#9d8980',door:'#704f39',sets:[4.28],front:1,bay:4};
const group=(draw)=>{
 const d=drafter(),mesh=new T.Group(),proof=draw(d);
 d.attach(mesh);mesh.updateMatrixWorld(true);
 return {mesh,proof};
};
const ray=new T.Raycaster();
const inspect=(g,x,y)=>{
 ray.set(new T.Vector3(x,y,2.1),new T.Vector3(0,0,-1));
 return ray.intersectObject(g,true)[0]?.point.z;
};
let through=0,buckets=0,protectedRays=0;
for(const [id,face,w,h,split] of [[26,'south',20.2,6,3.39],[26,'west',10.2,6,3.39],[27,'north',14.2,7.5,3.37]]){
 const upper=d=>buildRearTradeUpper({d,t:identity,w,h,split,face,prism,surf,id});
 const a=group(d=>id===26?tradeWall(d,w,h,identity,stable,face,prism):frontWall(d,w,h,identity,cloth,{doors:true,back:true}));
 const b=group(d=>{
  if(id===26)return tradeWall(d,w,h,identity,stable,face,prism,()=>upper(d)).gallery;
  frontWall(d,w,split,identity,{...cloth,sets:[]},{doors:true,back:true});return upper(d);
 });
 const bounds=new T.Box3().setFromObject(b.mesh,true);
 assert(bounds.max.y<=h+.001&&bounds.min.y>=-.002&&bounds.max.z<.44,JSON.stringify([id,face,bounds]));
 for(const q of b.proof.apertures){
  const [u,s,lo,hi]=q;
  for(const f of [-.31,-.23,-.17,-.085,.067,.16,.23,.31]){
   const depth=inspect(b.mesh,u+s*f,lo+(hi-lo)*.61);
   assert(depth!==undefined&&depth<-.055,[id,face,u,f,depth]);through++;
  }
  const edge=inspect(b.mesh,u+s*.5+.28,lo+.36);
  assert(edge!==undefined&&edge>-.02,[id,face,edge]);buckets++;
 }
 for(const x of [-1.3,-.79,0,.39,.79,1.3])for(const y of [.67,1.22,1.58,2.01]){
  const old=inspect(a.mesh,x,y),now=inspect(b.mesh,x,y);
  assert(old!==undefined&&now!==undefined&&Math.abs(old-now)<.0001,[id,face,x,y,old,now]);protectedRays++;
 }
}
console.log(JSON.stringify({apertureDepthRays:through,wallBearingRays:buckets,retainedGroundFloorRays:protectedRays}));
