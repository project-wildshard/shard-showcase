import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {finish} from './garment-finish.mjs';
export const GLASSWORKER='moon-cantor-robe-glassworker';
export const GLASSWORKER_LINEN=0x566775;
const A=2*Math.PI,{sin:S,cos:C}=Math,{lerp:M,smoothstep:H}=T.MathUtils;
export function fitGlassworker({spine,b,L,legs,pattern,clothFrames},{surface,strip,fit,follow}){
 const blue=finish(GLASSWORKER_LINEN,'linen'),sand=finish(0xbbaa87,'linen'),
  hide=finish(0x493c30,'hide'),bronze=finish(0xa77e4e,'bronze'),cloth=finish(0x484840,'wool'),
  stitch=finish(0xc5bba1,'linen');
 const draft=fittedFieldShell(L,b,pattern,.05,{chestBridge:true});
 const hem=(u)=>.109+.015*C(u);
 const rim=(a)=>.985-.159*Math.abs(S(a))**4.8;
 const fold=(a,v,d=0)=>{
  const p=draft(.5+a/A,hem(a)+(.93-hem(a))*v),r=H(v,.88,1);
  const edge=.006+.016*H(Math.abs(S(a)),.38,.91)*Math.exp(-(((v-.75)/.22)**2))+
   .010*H(-C(a),.61,.91)*Math.exp(-(((v-.79)/.17)**2));
  const g=d+edge+.0014*S(11*a-7*v)*S(Math.PI*v);
  return [M(p[0],.065*S(a),r)+g*S(a),M(p[1],(.388+.020*Math.max(-C(a),0))*L,r),M(p[2],.012+.058*C(a),r)+g*C(a)];
 };
 const piece=(par,n,m,f,U=46,V=28)=>{const mesh=surface(par,m,f,U,V);mesh.name='Glassworker / '+n;};
 const seam=(par,m,f,w=.0012)=>strip(par,m,Array.from({length:36},(_,i)=>f(i/35)),w);
 const jacket=(u,v,d=0)=>{const a=(u-.5)*A;return fold(a,v*rim(a),d);};
 piece(spine,'smoke linen shell',blue,jacket,82,48);
 seam(spine,hide,u=>jacket(u,.992,.0013),.0014);
 // A bias-cut twill panel sweeps from the collar to the right hip. The underlayer
 // is closed beneath it, making this a wrap rather than a decorative split in skin.
 const path=(v)=>.50-.62*v-.20*v*v;
 const overlap=(u,v,d=0)=>{const a=path(v)+(u-.5)*(.41+.80*S(Math.PI*.84*v));return fold(a,(.10+.889*v)*rim(a),.0019+d);};
 piece(spine,'sand linen cross-wrap',sand,overlap,43,50);
 seam(spine,hide,v=>overlap(.965,v,.0008),.0014);
 seam(spine,stitch,v=>overlap(.918,v,.0014),.00053);
 for(const y of [.28,.405,.526]){
  piece(spine,'small flat copper shank',bronze,(u,v)=>overlap(.80+.14*v*S(A*u),y+.026*v*C(A*u),.0029),22,8);
 }
 const belt=(u,v)=>{const a=(u-.5)*A;return fold(a,.116+.055*v+.016*S(a-.27),.0038);};
 piece(spine,'apron anchor belt',hide,belt,64,10);
 seam(spine,stitch,u=>belt(u,.86),.0006);
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1,th=fit(leg.thigh,.0068,.007),sh=fit(leg.shin,.0055,.0060);
  clothFrames.push(fitTrouserLeg(cloth,leg,L,th,sh));
  const hang=follow(leg.upper,s,false,.63,th,true);
  const panel=fieldTail(L,b,leg,s,false,(u,v)=>fold((u-.5)*A,v+.011),i?.237:.278,.18);
  const apron=(u,v,d=0)=>{
   const [x,y,z]=panel(.26+.58*u,v);
   return [x-.0034*S(A*u)*v,y+.032*(2*u-1)**2*v*v*L,z+.004+d+.007*S(Math.PI*u)*S(Math.PI*v)];
  };
  piece(hang,'split leather work apron '+s,hide,apron,38,32);
  seam(hang,stitch,u=>apron(.03+.94*u,.946,.0016),.0009);
  if(i===0){
   const pouch=(u,v,d=0)=>apron(.16+.62*u,.20+.39*v,.0031+.0033*S(Math.PI*u)*S(Math.PI*v)+d);
   piece(hang,'stitched pocket for glass rods',sand,pouch,24,20);
   seam(hang,hide,u=>pouch(.045+.91*u,.08,.0008),.0010);
  }
 }
}
