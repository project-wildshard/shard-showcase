import * as T from 'three';
import {finish} from './garment-finish.mjs';

export function fitTide(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const canvas=finish(0xa7a697,'linen'),teal=finish(0x2d5554,'linen'),apron=finish(0x416968,'hide'),wet=finish(0x2e4246,'hide'),edge=finish(0xa99a73,'linen');
 const gilt=material(0xbfa570,.41,.47),glass=material(0x405764,.25,.14),amber=material(0xaf7045,.31,.09),dark=material(0x343d3f,.94);
 const seam=(p,m,fn,v,weight=.0021)=>strip(p,m,Array.from({length:25},(_,i)=>fn(i/24,v)),weight);
 const field=(u,v,back=false)=>{
  const q=2*u-1,a=q*1.63,r=b.waist+.041+.044*Math.sin(v*2.1);
  const folds=.0043*Math.cos(21*a+4*v)*Math.sin(Math.PI*v);
  return [(r+folds)*Math.sin(a),(-.085+.422*v+(.030*q*q-.019*(1-q*q))*v)*L,(back?-1:1)*(.016+(.154+folds)*Math.cos(a))];
 };
 function bottle(p,x,y,z,rot,kind=0){
  const vial=new T.Group();vial.position.set(x,y,z);vial.rotation.z=rot;vial.scale.setScalar(kind?1.09:.88);p.add(vial);
  loft(vial,kind?amber:glass,[row(-.033,.010,.010),row(-.021,.016,.012),row(.008,.016,.012),row(.016,.011,.010),row(.026,.008,.007)]);
  loft(vial,gilt,[row(.020,.009,.008),row(.027,.010,.009),row(.030,.009,.008)]);
  loft(vial,wet,[row(-.029,.014,.013),row(-.020,.017,.014)]);
  strip(vial,edge,[[-.009,-.017,.011],[-.004,.009,.014],[.003,.022,.008]],.00155);
 }
 if(slot==='body'){
  loft(spine,canvas,fit(trunk.slice(0,-1),.019,.021));surface(spine,teal,field,43,26);
  for(const a of arms){
   loft(a.arm,canvas,fit(a.bicep.slice(1),.011,.014));
   loft(a.fore,teal,fit(a.forearm.slice(0,-1),.012,.014));
   loft(a.fore,edge,[row(-.215*L,b.arm*.60,.034),row(-.176*L,b.arm*.83,.045)]);
  }
  const bib=(u,v)=>{
   const q=2*u-1,wide=(.65+.32*Math.sin(v*1.94))*(.99-.097*v**4);
   const [x,y,z]=field(.50+q*.47*wide,v*.85);
   return [x,y-.026*(1-v)*L,z+.009+.011*Math.sin(Math.PI*u)*v];
  };
  surface(spine,apron,bib,46,24);for(const v of [.07,.91])seam(spine,edge,bib,v,.0024);
  const sling=(u,v)=>{
   const [x,y,z]=field(.30+.50*v+(u-.5)*(.092+.039*Math.sin(Math.PI*v)),.08+.87*v);
   return [x,y,z+.022+.004*Math.sin(Math.PI*u)];
  };
  surface(spine,wet,sling,16,26);
  for(const u of [.1,.9])strip(spine,edge,Array.from({length:21},(_,i)=>sling(u,i/20)),.0016);
  const [sx,sy,sz]=sling(.5,.57);
  const lock=ball(spine,gilt,sx,sy,sz+.003,.013,.017,.0045);lock.rotation.z=-.43;
  const pocket=(u,v)=>{
   const [x,y,z]=bib(.14+.282*u,.46+.21*v);
   return [x,y-.008*(1-v)*Math.cos((u-.5)*2.4),z+.004+.008*Math.sin(Math.PI*u)*Math.sin(v*2.1)];
  };
  surface(spine,canvas,pocket,20,14);seam(spine,edge,pocket,.94,.0023);
  const [px,py,pz]=pocket(.76,.72);ball(spine,gilt,px,py,pz+.003,.0044,.0044,.0025);
  const belt=loft(spine,wet,[row(-.066*L,b.hip+.030,.134),row(-.031*L,b.hip+.041,.158),row(.014*L,b.waist+.058,.155)]);
  belt.rotation.z=-.041;
  bottle(spine,.049,-.018*L,.165,-.19);bottle(spine,.080,-.024*L,.160,-.11,1);bottle(spine,.111,-.030*L,.144,.13);
  const fold=(u,v)=>{const q=2*u-1;return [-.089+q*.046,(-.063+.061*v-.010*q*q)*L,.148+.014*Math.sin(Math.PI*u)];};
  surface(spine,wet,fold,23,12);seam(spine,edge,fold,.86,.0023);
 }else if(slot==='shoulders'){
  for(const a of arms){
   const mantle=(u,v)=>{
    const q=2*u-1,t=q*1.89,r=b.arm*(1.24+.48*Math.sin(Math.PI*v));
    return [a.s*.020+r*Math.sin(t),(.081-.137*v-.037*q*q+.026*a.s*q*v)*L,.084*Math.cos(t)+.013*Math.sin(Math.PI*v)];
   };
   surface(a.arm,a.s<0?apron:teal,mantle,38,22);
   for(const v of [.15,.925])seam(a.arm,edge,mantle,v,.0028);
   const [x,y,z]=mantle(.56,.55);
   if(a.s>0){
    const wrap=(u,v)=>{const q=2*u-1;return [x+q*.034,y+(.087*v-.025)*L,z+.006+.018*Math.cos(q*1.44)];};
    surface(a.arm,canvas,wrap,20,13);seam(a.arm,wet,wrap,.27,.0026);seam(a.arm,wet,wrap,.70,.0026);
   }else{
    ball(a.arm,gilt,x,y,z+.006,.017,.025,.006);
    strip(a.arm,dark,[[x-.008,y,z+.011],[x+.010,y,z+.011],[x+.010,y+.006,z+.011]],.0016);
   }
  }
 }else if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,dark,[row(-.071,.051,.110,.052),row(-.060,.055,.112,.052),row(-.051,.053,.111,.054)]);
   loft(l.foot,wet,[row(-.058,.055,.111,.053),row(-.029,.050,.103,.051),row(.018,.045,.070,.029),row(.042,.039,.051,.008)]);
   loft(l.lower,teal,[row(-.394*L,.044,.052,.003),row(-.328*L,.047,.055,.005),row(-.257*L,.056,.065,.003),row(-.221*L,.058,.067,.004)]);
   loft(l.lower,canvas,[row(-.244*L,.057,.067,.004),row(-.214*L,.061,.070,.004),row(-.189*L,.058,.067,.005)]);
   const lacing=(u,v)=>{const t=(2*u-1)*1.27;return[(.051-.014*v)*Math.sin(t),-.034+.071*v-.009*t*t,.052+(.113-.063*v)*Math.cos(t)];};
   surface(l.foot,apron,lacing,28,17);
   for(const t of [.28,.49,.70])seam(l.foot,edge,lacing,t,.00245);
   for(const x of [-.025,.025])ball(l.foot,gilt,x,.014,.100,.005,.005,.003);
  }
 }
}
