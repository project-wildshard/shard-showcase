import * as T from 'three';
import {finish} from './garment-finish.mjs';

export function fitBone(slot,{spine,b,L,trunk,arms,legs},{loft,row,fit,surface,strip,ball,material}){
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
