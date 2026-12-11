import * as T from 'three';
import {dyeSampleCurtains} from './street-working-fronts.mjs';

const C=n=>new T.Color(n);
const noise=k=>{const t=Math.sin(k*36.741+.13)*33255.71;return t-Math.floor(t);};
const tone=(n,k,a=.2)=>C(n).multiplyScalar(1+(noise(k)-.5)*a);
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const vec=p=>p.map(v=>new T.Vector2(...v));
function writer(d,t,prism,surf){
 const solid=(m,v,a,b,c)=>d.add(m,prism(v,a,b),c,t,.022);
 const beam=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const sheet=(m,a,b,c,e,n)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),n,t,.018);
 return {solid,beam,box,sheet};
}

export function dyeWorkhouseWest({d,t,w,h,prism,surf,returnCorner=false,sampleCurtains=false}){
 if(Math.abs(w-12.2)>.002||h!==9) throw Error('Dye-house west geometry no longer registered');
 const {solid,beam,box}=writer(d,t,prism,surf);
 const base='#938471',mortar='#837362',lime='#b09c80',stave='#695847',oak='#554536';
 const ports=[{u:-3.45,w:2.46,b:1.69,h:4.07},{u:.12,w:2.89,b:1.73,h:4.28},{u:3.58,w:2.03,b:1.74,h:4.02}];
 const caps=[{u:-3.10,w:2.02,b:5.62,h:7.19},{u:.13,w:2.57,b:5.62,h:7.56},{u:3.23,w:1.93,b:5.62,h:7.10}];
 const cut=q=>[[q.u-q.w/2,q.b],[q.u+q.w/2,q.b],[q.u+q.w/2,q.h-.25],[q.u+q.w*.37,q.h],[q.u-q.w*.37,q.h],[q.u-q.w/2,q.h-.25]];
 // The wash workfloor is masonry; the upper drying store is lighter infill.
 for (const [a,b,n,qs] of [[0,4.73,mortar,ports],[4.73,h,lime,caps]]){
  const shape=new T.Shape(vec(rect(-w*.5,a,w*.5,b)));
  for(const q of qs)shape.holes.push(new T.Path(vec(cut(q))));
  d.add(a?'plaster':'limestone',new T.ExtrudeGeometry(shape,{depth:.44,bevelEnabled:false}).translate(0,0,-.44),C(n),t,.022);
 }
 let blocks=0;
 for(let j=0;j<12;j++){
  const y=.022+j*.388,head=y+.365;
  let x=-w/2+.02;
  const runs=[];
  for(const q of ports){
   if(head<=q.b||y>=q.h)continue;
   runs.push([x,q.u-q.w*.5-.07]);x=q.u+q.w*.5+.07;
  }
  runs.push([x,w/2-.02]);
  for(const [a,b] of runs){
   for(let x=a,i=0;x<b-.11;i++){
    const k=84*j+23*i+a,L=Math.min(b,x+.39+.45*noise(k));
    solid('limestone',[[x+.013,y+.018],[L-.012,y+.007],[L-.004,head-.034],[x+.007,head]],-.023,.031+.033*noise(k+22),tone(base,k,.32));blocks++;x=L+.008;
   }
  }
 }
 const curtains=[];
 for(const [i,q] of ports.entries()){
  const p=cut(q);
  solid('oak',p,-.62,-.557,tone('#454239',i));
  solid('limestone',[[q.u-q.w*.58,q.b-.126],[q.u+q.w*.58,q.b-.126],[q.u+q.w*.55,q.b+.062],[q.u-q.w*.55,q.b+.062]],-.23,.199,tone(base,i+37));
  for(let j=2;j<p.length;j++){
   const A=p[j],B=p[(j+1)%p.length];
   beam('limestone',[...A,.028],[...B,.028],.194,.225,tone(base,j+i*8));
  }
  if(sampleCurtains&&i<2)curtains.push({bay:i,...dyeSampleCurtains({d,t,q,surf,i})});
  else for(let j=0;j<9;j++){
   const u=q.u+((j+.5)/9-.5)*(q.w-.18);
   box('oak',u,(q.b+q.h-.27)/2,-.393,.088,q.h-q.b-.30,.119,tone(stave,j*77+i));
  }
  if(!sampleCurtains||i>=2)for(const y of [q.b+.4,q.h-.52])box('oak',q.u,y,-.328,q.w-.187,.093,.158,tone(oak,i+2));
 }
 for(const [i,q] of caps.entries()){
  solid('oak',cut(q),-.479,-.415,tone('#3f3d33',i));
  for(let j=0;j<11;j++){
   const x=q.u+(j-5)*q.w/12,y=q.b+.14,z=-.29;
   beam('oak',[x,y+.03,z-.14],[x,y+.12,z+.093],.10,.082,tone(stave,i*73+j));
   box('oak',x,(q.b+q.h-.25)/2,-.338,.057,q.h-q.b-.285,.093,tone(stave,j+i));
  }
  box('oak',q.u,q.b-.028,-.055,q.w+.28,.144,.341,tone(oak,i));
  box('oak',q.u,q.h+.02,.008,q.w+.19,.124,.183,tone(oak,i+1));
 }
 for(const y of [4.762,8.857])box('oak',0,y,.027,w-.008,.166,.179,tone(oak,y*83));
 for(const x of [returnCorner?-5.03:-5.82,-1.72,1.88,5.82]){
  const side=x<0?1:-1;
  box('oak',x,6.804,.028,.185,4.004,.162,tone(oak,x*23));
  beam('oak',[x,4.87,.062],[x+side*.60,5.56,.064],.131,.119,tone(stave,x*56));
  beam('oak',[x,8.75,.061],[x+side*.51,8.16,.062],.111,.118,tone(stave,x*78));
 }
 return {lot:28,face:'west',...(curtains.length?{curtains}:{}),stoneBlocks:blocks,groundVents:ports.map(cut),upperVents:caps.map(cut),recess:.557,maxProjection:.20,originalRoofAndGroundUnchanged:true};
}

export const dryingLoftCut=[[-5.02,8.095],[.91,8.095],[.91,9.822],[.53,10.13],[-2.68,10.51],[-4.62,10.21],[-5.02,9.89]];
export function dryingLoftNorth({d,t,prism,surf}){
 const {solid,beam,box,sheet}=writer(d,t,prism,surf),P=dryingLoftCut;
 const oak='#4b4436',warmed='#6e6048',sill='#a49578';
 solid('oak',P,-.644,-.591,tone('#3d3a2f',1));
 for(let i=1;i<P.length;i++){
  const q=P[i],b=P[(i+1)%P.length];
  sheet('oak',[...q,.029],[...b,.029],[...b,-.591],[...q,-.591],tone(oak,i));
  beam('oak',[...q,.053],[...b,.053],.143,.185,tone(oak,i+6));
 }
 // Each framed bay has a different function: boarded left, screened right,
 // and a recessed loading stage at center with the lintel carried to the jambs.
 const ext=[[-4.83,-3.56],[-3.52,-1.18],[-1.14,.72]];
 for(const [i,[a,b]] of ext.entries()){
  for(const x of [a,b])box('oak',x,9.064,-.081,.124,1.795,.244,tone(oak,x));
  if(i===1)continue;
  for(let j=0;j<8;j++){
   const u=T.MathUtils.lerp(a,b,(j+.5)/8),w=(b-a)/8;
   if(i===0)box('oak',u,9.01,-.353,w-.012,1.614,.093,tone(warmed,71*j,.38));
   else{
    box('oak',u,9.16,-.304,.078,1.24,.121,tone(warmed,33*j));
    box('oak',u,8.398,-.277,w-.011,.279,.083,tone(oak,j*13));
   }
  }
 }
 box('oak',-2.42,9.52,-.448,2.21,.112,.148,tone(warmed,3));
 for(const [i,x] of [-3.19,-2.73,-2.22].entries()){
  const p=rect(x-.163,8.51+i*.055,x+.196,9.49);
  solid('plaster',p,-.467,-.414,tone(['#837b56','#6e7a69','#7c6351'][i],3+i));
 }
 const z=.189;
 beam('oak',[-5.123,8.052,z],[1.003,8.052,z],.183,.183,tone(oak,7));
 for(const x of [-4.57,-3.49,-1.15,.497])beam('oak',[x,7.815,-.027],[x,8.079,z],.124,.138,tone(warmed,x+13));
 solid('limestone',rect(-5.11,7.981,.99,8.129),-.21,.207,tone(sill,17));
 return {lot:30,face:'north',cut:P,recess:.591,framedBays:3,maxProjection:.29,originalDoorsAndLowerWorkLightsUnchanged:true};
}
