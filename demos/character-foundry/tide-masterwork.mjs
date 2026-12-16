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
   const folds=(.0032*Math.cos(17*t+v*8)+.0041*Math.sin(8*t-6*v))*Math.sin(v*Math.PI)**1.1;
   return [(r+d+folds)*Math.sin(t),(-.085+.426*v-neck+hem)*L,.017+(.147+.018*v+d+folds)*Math.cos(t)];
  };
  surface(spine,sail,tabard,52,27);
  for(const v of [.049,.947])strip(spine,v>.9?dark:teal,around(tabard,v),.0046);
  for(const u of [.073,.89])strip(spine,tea,rise(tabard,u),.0041);
  for(const s of [-1,1]){
   const pleat=(u,v)=>{
    const [x,y,z]=tabard(.50+s*(.18+.096*v)+(u-.5)*(.114-.071*v),.11+.75*v);
    return [x,y,z+.006+.0078*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,salt,pleat,17,21);
   strip(spine,teal,rise(pleat,s<0?.81:.22,25),.0020);
   for(let j=0;j<9;j++){
    const a=.10+.089*j,[x,y,z]=pleat(.56,a);
    strip(spine,tea,[[x-.0035,y-.004,z+.004],[x+.0025,y+.004,z+.004]],.0013);
   }
  }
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
   const q=2*u-1,t=q*(.84-.18*v),r=b.arm*1.14+.011+.012*Math.sin(Math.PI*v);
   const shoulderTurn=.021*q*q*(1-v)**3;
   return [r*Math.sin(t),(.042-.138*v-shoulderTurn)*L,.004+(.062+.014*v)*Math.cos(t)];
  };
  surface(bHolder.arm,teal,strap,29,23);
  for(const u of [.09,.91])strip(bHolder.arm,tea,rise(strap,u),.0032);
  for(const v of [.22,.74,.942])strip(bHolder.arm,tea,around(strap,v),.0034);
  for(let j=0;j<3;j++){
   const [x,y,z]=strap(.33+.17*j,.63-.022*j);
   bottle(bHolder.arm,x,y,z+.015,j===1?ivory:glaze,.06*(j-1));
  }
 }
 if(slot==='pants'){
  loft(spine,tea,[row(-.066*L,b.hip+.033,.116),row(-.022*L,b.hip+.032,.122),row(.023*L,b.waist+.037,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,teal,fit(l.thigh,.013,.017));
   loft(l.lower,teal,kit.boots==='tide-physician-boots-1'?
    [row(-.398*L,.039,.044),row(-.317*L,.043,.050),row(-.240*L,.048,.055),row(-.198*L,.054,.062),row(.011*L,b.leg*.58,.060,.015)]:fit(l.shin,.0095,.013));
   const buttress=(u,v)=>{
    const t=s*(.95-.31*v)+(2*u-1)*(.57+.06*v),r=b.leg*(.68+.34*v)+.027;
    const pleat=.007*Math.cos(t*12+v*2)*Math.sin(v*Math.PI);
    return [(r+pleat)*Math.sin(t),(-.355+.366*v+.028*Math.sin(t)**2)*L,
     .011+(.086+.034*v+pleat)*Math.cos(t)];
   };
   surface(l.upper,sail,buttress,32,25);
   for(const u of [.075,.49,.927])strip(l.upper,u===.49?ivory:tea,rise(buttress,u),.0027);
   for(const v of [.095,.923])strip(l.upper,teal,around(buttress,v),.0029);
   const pocket=(u,v)=>{
    const [x,y,z]=buttress(.15+.57*u,.26+.47*v);
    return [x,y,z+.007+.015*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.upper,dark,pocket,26,17);
   strip(l.upper,tea,around(pocket,.91),.0040);
   for(const u of [.19,.81]){
    const [x,y,z]=pocket(u,.83);ball(l.upper,brass,x,y,z+.006,.0058,.0056,.0031);
   }
   const knee=(u,v)=>{
    const t=(2*u-1)*1.29,r=.054+.010*Math.sin(v*Math.PI);
    return [r*Math.sin(t),(.035-.156*v-.024*Math.sin(t)**2)*L,.013+(r+.020)*Math.cos(t)];
   };
   surface(l.lower,tea,knee,29,19);
   strip(l.lower,sail,around(knee,.882),.0026);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,dark,fit(a.forearm.slice(0,-1),.010,.012));
   const cuff=(u,v)=>{
    const t=(2*u-1)*1.53,r=b.arm*.55+.019+.016*v;
    return [r*Math.sin(t),(-.219+.143*v+.014*Math.cos(t))*L,.007+(.040+.023*v)*Math.cos(t)];
   };
   surface(a.fore,sail,cuff,32,25);
   for(const v of [.10,.34,.81,.957])strip(a.fore,v>.9?dark:teal,around(cuff,v),v>.9?.0043:.0026);
   const plaque=(u,v)=>{
    const [x,y,z]=cuff(.22+.59*u,.20+.51*v);
    return [x,y,z+.0068+.008*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,tea,plaque,23,19);
   strip(a.fore,ivory,around(plaque,.78),.0024);
   for(const u of [.22,.71]){
    const [x,y,z]=plaque(u,.63);ball(a.fore,brass,x,y,z+.005,.0065,.0065,.0031);
   }
   const palm=(u,v)=>{
    const q=2*u-1;
    return [q*(.033-.010*v),(-.034-.052*v+.009*a.s*q)*L,.021+.008*Math.sin(Math.PI*u)];
   };
   surface(a.hand,tea,palm,26,17);
   strip(a.hand,sail,around(palm,.87),.0030);
   for(const u of [.22,.50,.78])strip(a.hand,teal,rise(palm,u),.0018);
  }
 }
 if(slot==='robe'){
  loft(spine,sail,fit(trunk.slice(0,-1),.024,.028));
  const canvas=(u,v)=>{
   const t=(u-.5)*Math.PI*2,r=b.waist+.040+.050*Math.sin(2.15*v),g=.009*Math.cos(t*11+v*6)*Math.sin(Math.PI*v);
   return [(r+g)*Math.sin(t),(-.096+.441*v-.048*Math.max(0,Math.cos(t))*v**5)*L,
    .019+(.155+.013*v+g)*Math.cos(t)];
  };
  surface(spine,sail,canvas,62,28);
  for(const side of [-1,1]){
   const facing=(u,v)=>{
    const [x,y,z]=canvas(.5+side*(.042+.212*v)+(u-.5)*(.090+.039*v),.23+.76*v);
    return [x,y,z+.009+.016*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,teal,facing,24,24);
   for(const u of [.11,.90])strip(spine,salt,rise(facing,u),.0027);
   for(const t of [.26,.56,.78]){
    const [x,y,z]=facing(.54,t);ball(spine,brass,x,y,z+.009,.0068,.0073,.0036);
   }
  }
  const stand=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t);
   return [(.064+.060*v)*Math.sin(t),(.384-.072*v-.059*Math.max(0,c)*v)*L,.014+(.055+.063*v)*c];
  };
  surface(spine,teal,stand,46,18);
  strip(spine,salt,around(stand,.10,46),.0027);
  for(const v of [.08,.92])strip(spine,tea,around(canvas,v,48),.0036);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,teal,fit(l.thigh,.012,.015));
   loft(l.lower,teal,kit.boots==='tide-physician-boots-1'?
    [row(-.401*L,.038,.044),row(-.315*L,.043,.050),row(-.238*L,.048,.055),row(-.196*L,.054,.062),row(.016*L,b.leg*.57,.064,.012)]:fit(l.shin,.009,.012));
   for(const back of [false,true]){
    const parent=follow(l.upper,s,back),sign=back?-1:1;
    const sailcloth=(u,v)=>{
     const q=2*u-1,t=s*.76+q*(.86+.24*v),roll=.010*Math.cos(t*12+v*8)*Math.sin(Math.PI*v);
     const hem=(back?.563:.438)+.039*q*s+.077*Math.cos(q*1.24);
     return [(.128+.071*v+roll)*Math.sin(t)+s*.031*v, (.060-hem*v)*L,sign*(.151+.069*v+roll)*Math.cos(t)];
    };
    surface(parent,back?teal:sail,sailcloth,49,28);
    for(const v of [.096,.860,.965])strip(parent,v>.93?tea:back?salt:teal,around(sailcloth,v),v>.93?.0038:.0028);
    for(const u of [.083,.45,.911])strip(parent,back?salt:tea,rise(sailcloth,u),.0021);
    for(const u of [.18,.73]){
     const seam=(t,v)=>{
      const [x,y,z]=sailcloth(u+(t-.5)*(.059-.043*v),.07+.83*v);
      return [x,y,z+sign*(.004+.007*Math.sin(Math.PI*t)*Math.sin(Math.PI*v))];
     };
     surface(parent,back?teal:salt,seam,12,23);
    }
    if(!back){
     const pocket=(u,v)=>{const [x,y,z]=sailcloth(.21+.52*u,.25+.26*v);return [x,y,z+.007+.007*Math.sin(Math.PI*u)];};
     surface(parent,teal,pocket,23,19);
     strip(parent,tea,around(pocket,.913),.0047);
     const [x,y,z]=pocket(.51,.77);ball(parent,brass,x,y,z+.005,.0064,.0061,.0034);
    }
   }
  }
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
