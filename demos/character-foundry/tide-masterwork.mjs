import * as T from 'three';
import {finish} from './garment-finish.mjs';

// Open-water surgeon's dress: layered oilcloth, hand-sewn seams, and
// small ceramic containers. No part of the field garment is reused.
export function fitTideMasterwork(slot,{spine,b,L,trunk,arms,legs,kit},{surface,loft,row,fit,strip,ball,material,follow}){
 const sail=finish(0xc6b69a,'linen'),tea=finish(0x6a5140,'hide'),salt=finish(0xddd1ad,'linen');
 const teal=finish(0x3f645d,'linen'),sole=material(0x33302c,.94),dark=finish(0x4a4539,'hide');
 const glaze=finish(0x6a9085,'pearl'),ivory=finish(0xbbac82,'pearl'),brass=material(0xa98b5a,.62,.39);
 const around=(f,v,n=28)=>Array.from({length:n},(_,j)=>f(j/(n-1),v));
 const rise=(f,u,n=24)=>Array.from({length:n},(_,j)=>f(u,j/(n-1)));
 function bottle(parent,x,y,z,t,lean){
  const g=new T.Group();g.position.set(x,y,z);g.rotation.z=lean;parent.add(g);
  loft(g,t,[row(-.027,.0115,.016),row(-.021,.0142,.018),row(.015,.0136,.017),row(.023,.0085,.0104)]);
  loft(g,ivory,[row(.018,.0095,.011),row(.027,.0106,.0114),row(.035,.0085,.0091)]);
  loft(g,tea,[row(-.011,.0152,.0189),row(-.004,.0156,.0194),row(.003,.0153,.0190)]);
  ball(g,brass,0,-.003,.020,.0034,.0044,.002);
 }
 if(slot==='body'){
  loft(spine,teal,fit(trunk.slice(0,-1),.022,.025));
  const tabard=(u,v)=>{
   const q=2*u-1,t=q*1.58,r=b.waist+.036+.054*Math.sin(2.28*v),d=.008*Math.cos(t*10+v*7)*Math.sin(Math.PI*v);
   const neck=.056*Math.exp(-((q/.33)**2))*v**7;
   const hem=.029*(q+.19)*(1-v)**3;
   return [(r+d)*Math.sin(t),(-.085+.426*v-neck+hem)*L,.017+(.147+.018*v+d)*Math.cos(t)];
  };
  surface(spine,sail,tabard,52,27);
  for(const v of [.049,.947])strip(spine,v>.9?dark:teal,around(tabard,v),.0046);
  for(const u of [.073,.89])strip(spine,tea,rise(tabard,u),.0041);
  const sash=(u,v)=>{
   const [x,y,z]=tabard(.12+.72*v+(u-.5)*(.10+.06*v),.13+.78*v);
   return [x,y,z+.010+.011*Math.sin(Math.PI*u)];
  };
  surface(spine,tea,sash,24,28);
  for(const u of [.13,.88])strip(spine,salt,rise(sash,u),.0018);
  for(let j=0;j<4;j++){
   const [x,y,z]=sash(.514,.32+.133*j);
   bottle(spine,x,y-.013*L,z+.018,j%2?ivory:glaze,-.23);
  }
  for(const s of [-1,1]){
   const sleeve=(u,v)=>{
    const t=(u-.5)*Math.PI*2,r=b.arm*(.80+.12*v)+.017;
    return [r*Math.sin(t),(-.209+.243*v+.019*Math.cos(t)*v)*L,.007+(.048+.016*v)*Math.cos(t)];
   };
   const a=arms.find(q=>q.s===s);
   surface(a.arm,teal,sleeve,38,20);
   strip(a.arm,ivory,around(sleeve,.13,35),.0026);
   strip(a.arm,tea,around(sleeve,.07,35),.0044);
  }
 }
 if(slot==='shoulders'){
  const yoke=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),r=.072+v*(b.shoulder-.043);
   const gathering=.008*Math.sin(6*t)*Math.sin(v*Math.PI);
   return [(r+gathering)*Math.sin(t),(.385-.110*v-.079*Math.max(0,c)*v+.025*v*v*Math.sin(t))*L,
    .014+(.057+.063*v+gathering)*c];
  };
  surface(spine,teal,yoke,57,23);
  for(const v of [.074,.266,.945])strip(spine,v<.9?salt:tea,around(yoke,v,45),v>.9?.0042:.0022);
  for(let n=0;n<8;n++){
   const u=.10+.095*n;strip(spine,salt,rise(yoke,u,16),.0018);
  }
  const [x,y,z]=yoke(.46,.83);
  ball(spine,brass,x,y,z+.006,.010,.014,.0046);
  const a=arms[0];
  const fold=(u,v)=>{
   const t=(2*u-1)*1.52,r=b.arm*1.43+.017+.012*Math.sin(Math.PI*v);
   return [r*Math.sin(t),(.075-.127*v-.043*Math.sin(t)**2)*L,.007+(.080+.018*v)*Math.cos(t)];
  };
  surface(a.arm,salt,fold,32,22);
  for(const v of [.12,.49,.915])strip(a.arm,v>.9?dark:teal,around(fold,v),.0034);
  const bHolder=arms[1];
  const strap=(u,v)=>{
   const q=2*u-1,t=q*.97,r=b.arm*1.36+.018;
   return [r*Math.sin(t),(.065-.142*v+.016*q*q)*L,.006+(.065+.017*v)*Math.cos(t)];
  };
  surface(bHolder.arm,tea,strap,26,20);
  const [a0,b0,c0]=strap(.51,.59);
  bottle(bHolder.arm,a0,b0,c0+.017,glaze,.10);
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,sole,[row(-.071,.055,.111,.050),row(-.062,.060,.115,.052),row(-.049,.056,.113,.050)]);
   loft(l.foot,dark,[row(-.053,.054,.111,.051),row(-.031,.052,.103,.050),row(.006,.045,.083,.026),row(.045,.038,.050,.006)]);
   loft(l.lower,tea,[row(-.397*L,.045,.054,.004),row(-.337*L,.050,.060,.004),row(-.256*L,.055,.067,.005),row(-.198*L,.062,.072,.005)]);
   const gaiter=(u,v)=>{
    const q=2*u-1,t=q*1.63,r=.050+.025*v;
    const roll=.004*Math.cos(8*t)*Math.sin(v*Math.PI);
    return [(r+roll)*Math.sin(t),(-.388+.211*v+.021*Math.cos(t)*v*v)*L,
     .008+(.057+.029*v+roll)*Math.cos(t)];
   };
   surface(l.lower,teal,gaiter,34,22);
   for(const v of [.11,.40,.74,.930])strip(l.lower,v>.9?tea:salt,around(gaiter,v),v>.9?.0048:.0021);
   for(const u of [.21,.79])strip(l.lower,dark,rise(gaiter,u),.0029);
   const vamp=(u,v)=>{
    const t=(2*u-1)*1.28,r=.053-.014*v;
    return [r*Math.sin(t),-.041+.067*v+.008*Math.cos(t),.048+(.111-.064*v)*Math.cos(t)];
   };
   surface(l.foot,tea,vamp,32,17);
   for(const v of [.14,.89])strip(l.foot,salt,around(vamp,v),.0027);
   for(let j=0;j<4;j++){
    const [x,y,z]=vamp(.50,.24+.171*j);
    strip(l.foot,teal,[[x-.027,y-.004,z-.004],[x,y+.002,z+.010],[x+.027,y-.004,z-.004]],.00265);
   }
  }
 }
}
