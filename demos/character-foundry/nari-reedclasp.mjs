import * as T3 from 'three';
import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';

const P=Math.PI,T=2*P,S=Math.sin,C=Math.cos;
export const REEDCLASP='frost-shepherd-reedclasp';
export function reedCuff(rows,L,u,v,d=0){
 const a=(u-.5)*T,x=S(a),z=C(a);
 const y=(-.216+.032*v-.0037*x*v+.0014*C(2*a)*v)*L;
 const [rx,rz,cz,cx]=ringAt(rows,y);
 const roll=Math.max(0,(v-.67)/.33);
 const ease=.00115+.00069*S(P*v)**2-.0045*roll**1.7-.0011*(1-v)**4+d;
 // The authored forearm loft is deliberately roomy at the sleeve end.
 // This wrap sits on the narrower anatomical wrist under that loft.
 return [cx+x*(.765*rx+ease),y,cz+z*(.722*rz+ease)];
}
function reedSilk(){
 const m=finish(0x6b4a3d,'silk');
 m.roughness=.68;m.sheen=.15;m.specularIntensity=.20;m.userData.surfaceUV=true;
 const base=m.onBeforeCompile;
 m.customProgramCacheKey=()=>'reedclasp silk warp and alternating crossings';
 m.onBeforeCompile=(sh,...args)=>{
  base.call(m,sh,...args);
  sh.vertexShader='varying vec2 reedUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nreedUV=uv;');
  sh.fragmentShader='varying vec2 reedUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 rw=vec2(58.*reedUV.x+19.*reedUV.y,27.*reedUV.y-12.*reedUV.x);
    vec2 ant=1.-smoothstep(vec2(.22),vec2(.91),fwidth(rw));
    vec2 wav=.5+.5*cos(6.283*rw);
    float reedTw=.71+.18*wav.x*ant.x+.08*wav.y*ant.y;
    diffuseColor.rgb*=reedTw;
  `);
 };
 return m;
}
export function fitReedclasp({arms,L,clothFrames},{surface,strip}){
 const arm=arms.find(a=>a.s===1);if(!arm)return;
 const {fore,forearm}=arm,tag='Reedclasp / ';
 const at=(u,v,d=0)=>reedCuff(forearm,L,u,v,d);
 const path=(f,n=63)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const add=(m,name,fn,c,r)=>{const obj=surface(fore,m,fn,c,r);obj.name=tag+name;return obj;};
 const lining=finish(0x382d29,'hide'),silk=reedSilk(),braid=finish(0x9f7953,'linen');
 const taupe=finish(0x855a46,'linen'),copper=finish(0x806746,'bronze');
 const shadow=finish(0x493820,'forged');shadow.roughness=.78;copper.roughness=.76;copper.metalness=.45;
 add(lining,'thin rolled underside',at,72,24);
 add(lining,'turned inner lip',(u,v)=>at(u,1-.016*v,-.00195*S(P*.5*v)),72,8);
 for(const j of [.10,.459]){
  const bias=(u,v,d=0)=>at(u,j+.382*v+.086*S(T*(u-.37)),.00058+.00071*S(P*v)+d);
  add(silk,'tied bias silk strake',bias,72,12);
  strip(fore,taupe,path(u=>bias(u,.925,.00034)),.00037);
 }
 const pos=[],idx=[];
 for(const v of [.064,.921])for(let i=0;i<43;i++){
  const mid=(i+.52)/43,du=.0057*(.91+.13*S(1.75*i)),rise=.009+.005*S(2.1*i);
  const start=pos.length/3;
  for(const [u,w] of [[mid-du,v-rise],[mid-du,v+rise],[mid+du,v-rise],[mid+du,v+rise]])
   pos.push(...at(u,w,.00076));
  idx.push(start,start+1,start+2,start+1,start+3,start+2);
 }
 const stitches=new T3.BufferGeometry().setAttribute('position',new T3.Float32BufferAttribute(pos,3));
 stitches.setIndex(idx);stitches.computeVertexNormals();
 const sewn=new T3.Mesh(stitches,braid);sewn.name=tag+'radial running stitches';sewn.receiveShadow=true;fore.add(sewn);

 // A cast reed-shaped bowed plate sits locally against the lateral wrist.
 // The strips are modeled groove relief, not floating stickers.
 const plate=(u,v,d=0)=>{
  const bend=S(P*v)**.71,w=.020+.068*bend;
  return at(.748+.027*(v-.5)+(u-.5)*w,.194+.67*v+.090*(u-.5),.0011+.00125*S(P*u)*bend+d);
 };
 add(copper,'cast reed-fitting',plate,36,35);
 strip(fore,shadow,path(v=>plate(.088,v,.00051),37),.00056);
 for(const u of [.36,.63])strip(fore,shadow,path(v=>plate(u+.04*S(P*v),.15+.68*v,.00048),37),.00043);
 strip(fore,braid,path(v=>plate(.90,.035+.91*v,.00049),36),.00046);
 const knot=(u,v,d=0)=>at(.674+.047*v+(u-.5)*(.014+.037*S(P*v)),
  .761-.307*v+.07*S(P*u)*S(P*v),.0013+.0021*S(P*v)+d);
 const tail=add(silk,'silk knot return',knot,20,22);
 const rest=tail.geometry.attributes.position.array.slice();
 clothFrames.push((phase,walk)=>{
  const a=tail.geometry.attributes.position;
  for(let j=1;j<=22;j++)for(let i=0;i<=20;i++){
   const v=j/22,e=(walk?1:.30)*v*v,k=j*21+i;
   a.setXYZ(k,rest[3*k]+.0037*e*S(phase+v*.80),rest[3*k+1]+.0019*e*S(phase-v*1.5),rest[3*k+2]+.0010*e*C(phase+v));
  }
  a.needsUpdate=true;tail.geometry.computeVertexNormals();
 });
}
