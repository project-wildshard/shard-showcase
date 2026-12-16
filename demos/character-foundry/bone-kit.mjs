import * as T from 'three';
import {finish} from './garment-finish.mjs';

export function fitBone(slot,{spine,b,L,trunk,arms,legs,kit},{loft,row,fit,surface,strip,ball,material,follow}){
 const felt=finish(0x64604e,'linen'),clay=finish(0x877a63,'hide'),wood=finish(0x766249,'hide');
 const dark=finish(0x3e3832,'hide'),ivory=finish(0xc0ae86,'pearl'),seed=material(0x5d6c4c,.83,.07);
 const brass=material(0xa18d64,.57,.38);
 const curve=(f,n=27)=>Array.from({length:n},(_,i)=>f(i/(n-1))),edge=(f,v)=>curve(u=>f(u,v)),line=(f,u)=>curve(v=>f(u,v));
 if(slot==='body'){
  loft(spine,felt,fit(trunk.slice(0,-1),.022,.022));
  const work=(u,v)=>{
   const q=2*u-1,t=q*1.68,r=b.waist+.029+.057*Math.sin(v*2.02),tuck=.006*Math.sin(t*17+v*4)*(1-v)**1.1;
   return [(r+tuck)*Math.sin(t),(-.092+.433*v-.058*v**7*(1-q*q)-.023*q*(1-v)**4)*L,.018+(.142+.017*v+tuck)*Math.cos(t)];
  };
  surface(spine,clay,work,47,27);
  const sternum=(u,v)=>{
   const [x,y,z]=work(.49+(u-.5)*(.15+.055*Math.sin(v*Math.PI)),.17+.64*v);
   return [x,y,z+.014+.009*Math.sin(Math.PI*u)];
  };
  surface(spine,dark,sternum,16,22);
  for(const u of [.087,.912])strip(spine,wood,line(sternum,u),.0029);
  for(const s of [-1,1])for(let r=0;r<6;r++){
   const slat=(u,v)=>{
    const [x,y,z]=work(.50+s*(.057+.36*v+.026*r/5),.31+.094*r-.073*Math.sin(v*Math.PI*.82)+(u-.5)*.077*Math.sin(Math.PI*v)**.66);
    return [x,y,z+.016+.015*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,r%3===1?wood:ivory,slat,8,18);
   strip(spine,clay,line(slat,.14),.00185);
   const [x,y,z]=slat(.55,.14);ball(spine,brass,x,y,z+.006,.0049,.0049,.0030);
  }
  for(const v of [.082,.124,.955])strip(spine,v>.9?dark:wood,edge(work,v),.0033);
  for(const s of [-1,1]){
   const pouch=(u,v)=>{
    const [x,y,z]=work(.5+s*.265+.195*(u-.5),.04+.239*v);
    return [x,y,z+.009+.023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,dark,pouch,17,19);
   strip(spine,wood,edge(pouch,.89),.0045);
   for(let j=0;j<4;j++){
    const [x,y,z]=pouch(.23+.174*j,.87-.032*(j%2));
    const bead=ball(spine,seed,x,y+.011,z+.008,.0075,.012+.002*j,.006);
    bead.rotation.z=(j-1.5)*.22;
   }
  }
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const loaded=a.s>0;
   const grain=(u,v)=>{
    const q=2*u-1,t=q*1.68,r=b.arm*1.64+.019+.015*Math.sin(v*Math.PI);
    const ripple=.009*Math.sin(7*t+3*v)*Math.sin(Math.PI*v);
    return [a.s*.017+(r+ripple)*Math.sin(t),(.093-.177*v-.038*q*q+(loaded?.033:.014)*Math.cos(q*Math.PI)*v**.66)*L,
     (.084+ripple+.022*v)*Math.cos(t)+.005];
   };
   surface(a.arm,wood,grain,37,23);
   for(const v of [.125,.893])strip(a.arm,dark,edge(grain,v),.0043);
   for(let j=0;j<(loaded?5:3);j++){
    const t=(j+.55)/(loaded?5:3),w=.083+.019*Math.sin(j*2.4);
    const knot=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=grain(t+.11*Math.sin(v*Math.PI*.65)+q*w*Math.sin(Math.PI*v)**.59,.083+.83*v);
     return [x+a.s*.009*Math.sin(Math.PI*v),y+.013*Math.sin(Math.PI*v)-.018*v**4,
      z+.009+.024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
    };
    surface(a.arm,j%2?clay:ivory,knot,9,17);
    strip(a.arm,wood,line(knot,.52),.0025);
   }
   const [x,y,z]=grain(.49,.78);
   for(let i=0;i<3;i++){
    const pod=new T.Group();
    pod.position.set(x+(i-1)*.018,y-.043+.006*i,z+.012);a.arm.add(pod);
    strip(pod,clay,[[0,.036,0],[-.006,.019,.003],[0,.004,.004]],.00245);
    ball(pod,i===1?ivory:seed,0,-.002,.005,.0078,.012,.0076);
   }
  }
 }
 if(slot==='pants'){
  loft(spine,clay,[row(-.075*L,b.hip+.029,.114),row(-.024*L,b.hip+.039,.124),row(.023*L,b.waist+.035,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,i?felt:wood,fit(l.thigh,.015,.017));
   loft(l.lower,kit.boots==='bone-gardener-boots-0'?felt:clay,kit.boots==='bone-gardener-boots-0'?
    [row(-.398*L,.040,.045),row(-.309*L,.043,.048),row(-.247*L,.049,.055),row(-.195*L,.052,.062),row(.017*L,b.leg*.58,.065,.015)]:fit(l.shin,.010,.011));
   for(let k=0;k<3;k++){
    const patch=(u,v)=>{
     const q=2*u-1,t=s*(.75-.22*k)+q*(.40+.058*k),radius=b.leg*(.72+.16*k+.14*v)+.027;
     const puff=.007*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [(radius+puff)*Math.sin(t),(-.37+k*.108+.129*v+.029*q*s+k*.004*q*q)*L,
      .014+(.091+.016*k+puff)*Math.cos(t)];
    };
    surface(l.upper,k===1?felt:k===2?clay:wood,patch,21,17);
    for(const u of [.08,.92])strip(l.upper,dark,line(patch,u),.00213);
    for(const v of [.10,.91])strip(l.upper,ivory,edge(patch,v),.00155);
   }
   const cap=(u,v)=>{
    const t=(2*u-1)*1.14,r=.055+.012*Math.sin(Math.PI*v);
    return [r*Math.sin(t),(.027-.128*v)*L,.016+(r+.018)*Math.cos(t)];
   };
   surface(l.lower,wood,cap,28,16);
   for(const v of [.11,.91])strip(l.lower,dark,edge(cap,v),.0031);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,felt,fit(a.forearm.slice(0,-1),.010,.013));
   const braid=(u,v)=>{
    const t=(u-.5)*Math.PI*2,r=b.arm*.53+.012+.014*v;
    return [r*Math.sin(t),(-.218+.150*v+.015*Math.sin(t+8*v))*L,.008+(.035+.020*v)*Math.cos(t)];
   };
   surface(a.fore,wood,braid,37,20);
   for(const v of [.058,.21,.39,.57,.76,.937])strip(a.fore,v>.89?dark:clay,edge(braid,v),v>.89?.0048:.0026);
   const top=(u,v)=>{
    const q=2*u-1;
    return [(a.s*.004+q*(.032-.010*v)),(-.029-.053*v-.014*q*q*v)*L,.021+.011*Math.cos(q*Math.PI*.5)];
   };
   surface(a.hand,dark,top,26,18);
   for(let i=0;i<4;i++){
    const web=(u,v)=>{
     const [x,y,z]=top(.12+i*.238+(u-.5)*.135,.19+.71*v);
     return [x,y,z+.006+.004*Math.sin(Math.PI*u)];
    };
    surface(a.hand,ivory,web,11,12);
    strip(a.hand,wood,edge(web,.84),.00157);
   }
  }
 }
 if(slot==='robe'){
  loft(spine,clay,fit(trunk.slice(0,-1),.027,.028));
  const chest=(u,v)=>{
   const q=2*u-1,t=q*1.60,r=b.waist+.035+.048*Math.sin(v*2.15);
   const fold=.005*Math.cos(t*13+v*6)*Math.sin(v*Math.PI);
   return [(r+fold)*Math.sin(t),(-.094+.426*v-.067*v**5*(1-q*q))*L,.015+(.148+.020*v+fold)*Math.cos(t)];
  };
  surface(spine,felt,chest,52,25);
  for(const s of [-1,1]){
   const bib=(u,v)=>{
    const [x,y,z]=chest(.50+s*(.071+.22*v)+(u-.5)*(.136-.044*v),.25+.74*v);
    return [x,y,z+.011+.008*Math.sin(u*Math.PI)];
   };
   surface(spine,wood,bib,20,24);
   for(const u of [.12,.89])strip(spine,clay,line(bib,u),.00275);
   for(const v of [.21,.43,.64,.85]){
    const [x,y,z]=bib(.53,v);ball(spine,ivory,x,y,z+.005,.0075,.0074,.0036);
   }
  }
  for(const v of [.07,.145,.932])strip(spine,dark,edge(chest,v),.0043);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,wood,fit(l.thigh,.014,.017));
   loft(l.lower,clay,kit.boots==='bone-gardener-boots-0'?
    [row(-.397*L,.040,.045),row(-.282*L,.045,.051),row(-.220*L,.052,.061),row(.018*L,b.leg*.57,.065,.012)]:fit(l.shin,.01,.011));
   for(const back of [false,true]){
    const drape=follow(l.upper,s,back),zSign=back?-1:1;
    const leaf=(u,v)=>{
     const q=2*u-1,t=s*.72+q*(.88+.18*v),r=.123+.057*v+.009*Math.sin(9*t+7*v)*Math.sin(v*Math.PI);
     const drop=(back?.48:.398)+s*q*.063+Math.cos(Math.PI*q*.55)*.079;
     return [r*Math.sin(t)+s*.023*v,(.078-drop*v)*L,zSign*(.143+.068*v)*Math.cos(t)];
    };
    surface(drape,back?wood:felt,leaf,42,27);
    for(const v of [.10,.896,.969])strip(drape,v>.96?dark:clay,edge(leaf,v),v>.96?.0046:.0032);
    for(const u of [.11,.42,.82])strip(drape,dark,line(leaf,u),.0022);
    for(let j=0;j<7;j++){
     const t=.112+.122*j;
     const [x,y,z]=leaf(t,.83+.061*Math.cos(j*1.38));
     strip(drape,ivory,[[x-.006,y+.004,z+zSign*.004],[x+.006,y-.006,z+zSign*.004]],.00165);
    }
   }
  }
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,dark,[row(-.071,.056,.110,.053),row(-.062,.059,.113,.053),row(-.043,.057,.107,.053)]);
   loft(l.foot,wood,[row(-.047,.057,.111,.053),row(-.030,.058,.110,.051),row(-.014,.053,.104,.048),row(.001,.046,.084,.029)]);
   loft(l.foot,clay,[row(-.029,.051,.099,.044),row(.012,.046,.077,.028),row(.042,.040,.051,.009)]);
   loft(l.lower,felt,[row(-.398*L,.045,.052,.002),row(-.344*L,.049,.057,.004),row(-.278*L,.056,.066,.004),row(-.237*L,.060,.071,.004)]);
   const toe=(u,v)=>{
    const q=2*u-1,t=q*1.37,r=.054-.018*v;
    return [r*Math.sin(t),-.024+.060*v+.009*(1-q*q),.045+(.118-.066*v)*Math.cos(t)];
   };
   surface(l.foot,wood,toe,32,18);
   for(const u of [.24,.39,.58,.74])strip(l.foot,clay,line(toe,u),.00245);
   for(const v of [.25,.54,.779]){
    strip(l.foot,dark,edge(toe,v),.0040);
    for(const u of [.20,.80]){
     const [x,y,z]=toe(u,v);ball(l.foot,brass,x,y+.003,z+.004,.0040,.0040,.0034);
    }
   }
   for(let j=0;j<4;j++){
    const y=(-.369+j*.031)*L,r=.049+j*.003;
    const tape=(u,v)=>{
     const theta=(u-.5)*Math.PI*2;
     return [r*Math.sin(theta),y+.017*v+.011*Math.sin(theta+j),.006+(r+.010)*Math.cos(theta)];
    };
    surface(l.lower,clay,tape,32,7);
    strip(l.lower,dark,edge(tape,.91),.0017);
   }
  }
 }
}
