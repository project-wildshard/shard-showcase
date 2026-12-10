import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
import {crossRoof,wardCrossProfiles,stackBay,shapeStackBay} from './ward-cross-roofs.mjs';
import {workCut} from './outer-work-bays.mjs';
const lots=JSON.parse(readFileSync(new URL('../baseline/town-lots.json',import.meta.url)));
const R=k=>{const x=Math.sin(k*127.731+.31)*43758.5453123;return x-Math.floor(x);};
function probe(){
 const bounds=new T.Box3();let count=0;
 const add=(_kind,g,_color,m)=>{
  if(m)g.applyMatrix4(m);
  const a=g.attributes.position;
  for(let i=0;i<a.count;i++){
   const v=new T.Vector3().fromBufferAttribute(a,i);
   assert(v.toArray().every(Number.isFinite));bounds.expandByPoint(v);
  }
  count++;g.dispose();
 };
 return {bounds,records:()=>count,add,
  box:(k,w,h,l,x,y,z,c,t)=>add(k,new T.BoxGeometry(w,h,l).translate(x,y,z),c,t),
  bar:(k,a,b,w,l,c,t)=>{
   const p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p),m=p.clone().lerp(q,.5);
   assert(v.length()>.005);
   const g=new T.BoxGeometry(w,v.length(),l);
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
   add(k,g.translate(...m.toArray()),c,t);
  }};
}
const fits=[];
for(const [id,hipFraction,height] of [[35,.11,2.39],[41,.23,3.05]]){
 const l=lots[id-1],y=l.h,w=l.x1-l.x0-.8,k=l.z1-l.z0-.8;
 const radius=(w+.42)/2,lo=-(k+.32)/2,hi=-lo,ridgeY=y+height,ridgeZ=-.15+R(id*17)*.31;
 const t=new T.Matrix4().makeTranslation((l.x0+l.x1)/2,0,(l.z0+l.z1)/2),d=probe();
 const r=crossRoof({d,t,s:{id},y,w,k,radius,lo,hi,ridgeY,ridgeZ,hip:hipFraction*w,surf,prism,style:wardCrossProfiles[id]});
 const b=d.bounds;
 assert(b.min.x>l.x0&&b.max.x<l.x1&&b.min.z>l.z0&&b.max.z<l.z1);
 assert(b.max.y<ridgeY&&b.min.y>y-1.51&&r.shingles>30&&r.valleyRun>1.5);
 fits.push({id,count:d.records(),min:b.min.toArray(),max:b.max.toArray(),ridgeY});
}
const l=lots[40],d=probe(),w=l.z1-l.z0-.8,q=stackBay(w);
const t=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(l.x0+.40,0,(l.z0+l.z1)*.5);
const bay=shapeStackBay({d,t,q,s:{id:41},prism,workCut});
assert(d.bounds.min.y>2.9&&d.bounds.max.y<l.h-.6);
assert(d.bounds.min.x>l.x0&&d.bounds.max.x<l.x0+1.5&&d.bounds.min.z>l.z0&&d.bounds.max.z<l.z1);
assert(bay.recess>.8&&bay.existingUpperOuterWindowsKept);
console.log(JSON.stringify({fits,westLoft:{...bay,min:d.bounds.min.toArray(),max:d.bounds.max.toArray(),parts:d.records()}},null,2));
