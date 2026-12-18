import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {ringAt} from './garment-cuff.mjs';
import {raglanCut} from './vesper-bias-raglan.mjs';
import {sew} from './sewn-stitch.mjs';

export const COPPERGATE='mirror-duelist-body-coppergate',COPPERGATE_OPEN='mirror-duelist-body-coppergate-open';
export const COPPERGATE_IDS=[COPPERGATE,COPPERGATE_OPEN];
export const COPPER_SERGE=0x74382f;
const TAU=2*Math.PI,{sin,cos,PI}=Math;
const lines=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function coppergateSleeveCut(x,y,z,arm,wrist,L,layeredCuff=false){
 const front=Math.max(0,Math.min(1,(z+.017)/.084));
 const shoulder=Math.min((Math.abs(x)-(.047+.026*front))*9,(y-.273*L)*11,(.392*L-y)*12);
 return Math.min(Math.max(raglanCut(x,y,z,arm,wrist+(layeredCuff?.019*L:0),L),shoulder),(wrist+(layeredCuff?.219:.199)*L)*11.2);
}
export function coppergateFork(v,cinched){
 const m=cinched?.0085:.022;
 return m*(.69+.31*sin(v*PI*.77))+.0046*v**5;
}
export function fitCoppergate({spine,b,L,arms,pattern,cinched,layeredCuff=false},{surface,strip,ball}){
 const serge=finish(COPPER_SERGE,'linen'),madder=finish(0x5e332e,'wool'),grain=finish(0x854c3d,'linen');
 const ink=finish(0x4b2f2a,'linen'),turned=finish(0xa58a65,'linen'),vellum=finish(0xc2ac86,'linen');
 const lace=finish(0xb19569,'linen'),hardware=finish(0x82604e,'bronze');
 const fitted=fittedFieldShell(L,b,pattern,.122,{chestBridge:true});
 const coat=(u,v,d=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),fore=Math.max(0,c),rear=Math.max(0,-c);
  const hem=.338+.016*rear-.012*fore;
  const neck=.969-.069*fore**3-.068*Math.abs(s)**2-.045*rear**3;
  const [x,y,z]=fitted(u,hem+(neck-hem)*v);
  const tension=.0019*sin(12*a-5*v)*sin(PI*v)**2+.0016*cos(32*a+v*6)*(1-v)**3;
  const waistIntake=-(cinched?.0111:.0071)*(1-v)**3;
  return [x+(d+tension+waistIntake)*s,y,z+(d+tension+waistIntake)*c];
 };
 for(const [a,b,m] of [[0,.132,madder],[.132,.263,serge],[.263,.392,madder],[.392,.458,grain],[.458,.542,serge],[.542,.607,grain],[.607,.737,madder],[.737,.868,serge],[.868,1,madder]])
  surface(spine,m,(u,v)=>coat(a+(b-a)*u,v),22,47).name='Coppergate / cut serge body';
 for(const r of [.132,.263,.392,.607,.737,.868])sew(spine,lace,lines(61,v=>coat(r,v,.00152)),{pitch:.0078,length:.00226,width:.00045,lift:.00037});

 const throat=(u,v,d=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),fore=Math.max(0,c),rear=Math.max(0,-c);
  const [x,y,z]=coat(u,.992,.0017+d);
  // Shape from the outside shoulder neck seam towards a much
  // smaller collar band. The inner radius stays proud of the neck,
  // while the split fore-ends descend along rather than over the throat.
  const taper=v**.84,wave=.0022*sin(PI*v);
  const height=(.337+.017*rear+.004*Math.abs(s)-.019*fore**2)*L;
  const aimX=(.052+.004*rear)*L*s,aimZ=.015+(.061-.007*rear)*L*c;
  return [x+(aimX-x)*taper+s*wave,y+(height-y)*v,z+(aimZ-z)*taper+c*wave];
 };
 for(const [A,B] of [[0,.458],[.542,1]]){
  surface(spine,madder,(u,v)=>throat(A+(B-A)*u,v),54,21).name='Coppergate / cropped standing collar';
  surface(spine,turned,(u,v)=>throat(A+(B-A)*u,.84+.156*v,.0014),54,8);
  sew(spine,lace,lines(70,u=>throat(A+(B-A)*u,.80,.00155)),{pitch:.0060,length:.0017,width:.00046,lift:.00049});
 }
 const seam=(u,v)=>{
  const q=2*u-1,reach=coppergateFork(v,cinched);
  const [x,y,z]=coat(.50+q*(reach+.012),.026+.955*v,.00273+.00113*sin(PI*u));
  return [x,y,z];
 };
 surface(spine,vellum,seam,30,62).name='Coppergate / visible vellum underlap';
 for(const u of [.055,.948])sew(spine,turned,lines(67,v=>seam(u,v)),{pitch:.0059,length:.0020,width:.00055,lift:.00114});
 // Underlap width visibly changes between wardrobe settings. Each loop
 // and toggled button remains sewn to the same curved closure surface.
 for(const v0 of [.225,.418,.603,.78]){
  for(const u of [.194,.806]){
   const [x,y,z]=seam(u,v0);ball(spine,hardware,x,y,z+.0021,.0039,.0019,.00183);
  }
  strip(spine,ink,lines(33,u=>{
   const [x,y,z]=seam(.19+.63*u,v0+.021*sin(PI*u));
   return [x,y,z+.0031+.0022*sin(PI*u)];
  }),.0012);
 }
 const hem=(u,v)=>coat(u,.008+.039*v,.00131+.0010*sin(PI*v));
 surface(spine,ink,hem,89,8).name='Coppergate / turned crop hem';
 sew(spine,lace,lines(114,u=>hem(u,.52)),{pitch:.0069,length:.0021,width:.00054,lift:.00059});
 for(const arm of layeredCuff?[]:arms){
  const roll=(u,v,d=0)=>{
   const a=TAU*u,y=(-.214+.025*v+.0015*cos(a)*arm.s)*L;
   const [rx,rz,z,x]=ringAt(arm.forearm,y),h=.0018+.00195*sin(PI*v)+d;
   return [x+sin(a)*(rx+h),y,z+cos(a)*(rz+h)];
  };
  surface(arm.fore,ink,roll,56,13).name='Coppergate / bound cuff';
  surface(arm.fore,turned,(u,v)=>roll(u,.62+.10*v,.00110),56,6);
  sew(arm.fore,lace,lines(72,u=>roll(u,.77,.00123)),{pitch:.0056,length:.0018,width:.00043,lift:.00044});
 }
}
