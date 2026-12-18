import * as T from 'three';
import {strideTarget} from './gait.mjs';
const TAU=2*Math.PI,clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
const ease=u=>{u=clamp(u);return u*u*u*(10+u*(-15+6*u));};
// Read the actual drafted outsole in ankle-local metres. Using a small
// lower envelope rather than the boot tip prevents pitched ground clipping.
export function bootProfile(ankle){
 ankle.updateWorldMatrix(true,true);
 const inverse=ankle.matrixWorld.clone().invert(),mat=new T.Matrix4(),v=new T.Vector3(),records=[];
 ankle.traverse(part=>{
  const pos=part.isMesh&&part.geometry?.getAttribute('position');if(!pos)return;
  mat.multiplyMatrices(inverse,part.matrixWorld);
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(mat);
   if(v.y<-.046&&Number.isFinite(v.y+v.z))records.push([v.y,v.z]);
  }
 });
 if(!records.length)return [[-.072,-.035],[-.072,.038],[-.071,.085],[-.063,.122]];
 let near=Infinity,far=-Infinity;
 for(const [,z] of records){near=Math.min(z,near);far=Math.max(z,far);}
 const rows=Array(63);
 for(const q of records){
  const i=Math.min(62,Math.max(0,Math.floor(62*(q[1]-near)/Math.max(.01,far-near))));
  if(!rows[i]||q[0]<rows[i][0])rows[i]=q;
 }
 return rows.filter(Boolean);
}
export function ankleRollAngle(phase,side,duty){
 const time=((phase/TAU+(side?0:.5))%1+1)%1;
 const heel=-.176,toe=.213;
 if(time<duty){
  const u=time/duty;
  return heel*(1-ease(u/.275))+toe*ease((u-.70)/.30);
 }
 const u=(time-duty)/(1-duty);
 return mix(toe,heel,ease(u))-.017*Math.sin(Math.PI*u)**2;
}
export function rockerOffset(profile,pitch){
 const s=Math.sin(pitch),c=Math.cos(pitch);
 let y=Infinity,pivot=profile[0];
 for(const v of profile){const n=v[0]*c-v[1]*s;if(n<y){y=n;pivot=v;}}
 let flat=Infinity;for(const p of profile)flat=Math.min(flat,p[0]);
 return {y:flat-y,z:pivot[1]-(pivot[0]*s+pivot[1]*c),flat};
}
export function rolledStride(phase,side,L,floor,style,profile){
 const base=strideTarget(phase,side,L,floor,style);
 const pitch=ankleRollAngle(phase,side,style.duty);
 const lift=rockerOffset(profile,pitch);
 return {...base,pitch,y:base.y+lift.y,z:base.z+lift.z};
}
