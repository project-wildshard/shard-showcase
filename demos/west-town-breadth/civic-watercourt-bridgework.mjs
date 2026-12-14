import * as T from 'three';
import {prism} from './rebuilt-block.mjs';
const v=(x,y,z)=>new T.Vector3(x,y,z),c=s=>new T.Color(s),L=T.MathUtils.lerp;
const oak=c('#695039'),endgrain=c('#967956'),dark=c('#493b2f'),brass=c('#9e764a'),iron=c('#655b46');
const cap=[[-.045,.014],[-.082,-.008],[-.075,-.052],[-.045,-.069],[.045,-.069],[.075,-.052],[.082,-.008],[.045,.014]];
function sweep(at,profile,count){
 const P=[],I=[],m=profile.length;
 for(let k=0;k<=count;k++){
  const t=k/count,p=at(t),a=at(Math.max(t-.001,0)),b=at(Math.min(t+.001,1));
  const dx=b.x-a.x,dy=b.y-a.y,s=Math.hypot(dx,dy)||1;
  for(const [z,h] of profile)P.push(p.x-dy/s*h,p.y+dx/s*h,p.z+z);
  if(k>0)for(let i=0;i<m;i++){
   const f=k*m+i,n=k*m+(i+1)%m;I.push(f-m,f,n-m,f,n,n-m);
  }
 }
 for(let i=1;i<m-1;i++)I.push(0,i,i+1,count*m,count*m+i+1,count*m+i);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
 return g;
}
function bowedArm(d,a,b,z,curve,s=1){
 const [x0,y0]=a,[x1,y1]=b;
 const p=t=>v(L(x0,x1,t),L(y0,y1,t)+curve*Math.sin(Math.PI*t),z);
 d.add('oak',sweep(p,[[-.035*s,.028*s],[-.05*s,.005*s],[-.042*s,-.049*s],[.042*s,-.049*s],[.05*s,.005*s],[.035*s,.028*s]],18),dark,null,.026);
}
// The verified deck y(x) and edge z are passed in from the crossing itself.
// All timbers and rings stay on or just outside the original edge line.
export function carveCivicCrossingRails(d,{x0,x1,y,z0,z1,seed}){
 const screws=[ -.054,.054 ];
 const centers=[0,.22,.5,.78,1].map(t=>L(x0,x1,t));let rings=0,braces=0,bolts=0;
 for(const [side,z] of [[-1,z0],[1,z1]]){
  const at=(t,h)=>v(L(x0,x1,t),y(L(x0,x1,t))+h,z+side*.019);
  const top=t=>at(t,.94+.086*Math.sin(Math.PI*t)+.025*Math.sin(3*Math.PI*t));
  d.add('oak',sweep(top,cap,58),oak,null,.021,seed+side*11);
  const end=(h,w)=>[[-w,0],[w,0],[w*.82,.32],[w*.77,h-.16],[w*.48,h],[ -w*.48,h],[-w*.77,h-.16],[-w*.82,.32]];
  for(const [i,x] of centers.entries()){
   const h=top((x-x0)/(x1-x0)).y-y(x)-.044,w=(i===0||i===4)?.122:.080;
   d.add('oak',prism(end(h,w),z-.087,z+.087).translate(x,y(x),0),oak.clone().lerp(endgrain,.17+.045*i),null,.027,seed+i*19);
   const band=y(x)+.203;
   d.box('iron',w*1.59,.074,.19,x,band,z,iron);
   for(const p of screws){
    d.add('iron',new T.SphereGeometry(.026,11,7).scale(1,.78,.49).translate(x+p,band,z+side*.102),brass,null,.017,seed+bolts);
    bolts++;
   }
  }
  const beam=t=>at(t,-.08-.15*Math.sin(Math.PI*t)**.87);
  d.add('oak',sweep(beam,[[-.115,0],[-.094,-.117],[.094,-.117],[.115,0],[.091,.017],[-.091,.017]],42),oak,null,.029,seed+18);
  const off=side*.064;
  for(const [i,x] of centers.slice(1).entries()){
   const a=centers[i],m=(x+a)/2,w=x-a,h=y(m)+.54;
   bowedArm(d,[a+.047,y(a)+.14],[m,h-.101],z+off,.052,.92);
   bowedArm(d,[x-.047,y(x)+.14],[m,h-.101],z+off,.052,.92);
   // Open round ironwork keeps the reflection and far bank legible.
   const metal=new T.TorusGeometry(Math.min(.123,w*.245),.020,8,30).scale(1,1.09,1);
   d.add('iron',metal.translate(m,h,z+off),iron.clone().lerp(brass,.25+(i%2)*.12),null,.017,seed+76+i);
   d.bar('iron',[m,h+.123,z+off],[m,top((m-x0)/(x1-x0)).y-.055,z+off],.035,.031,iron);
   d.bar('oak',[a+.06,y(a)+.15,z],[x-.06,y(x)+.15,z],.073,.091,dark);
   rings++;braces+=2;
  }
 }
 return {endpoints:[x0,x1,z0,z1],topRails:2,additionalColliders:0,unchangedDeck:true,rings,braces,bolts};
}
