import {finish} from './garment-finish.mjs';

export function fitSunExile(slot,rig,draw){
 const {spine,b,L,trunk,arms}=rig,{loft,row,fit,surface,strip,ball,material}=draw;
 const linen=finish(0x6a3e31,'cloth'),heated=finish(0x88522f,'hide'),dark=material(0x694628,.57,.44);
 const bronze=finish(0xa77c4b,'steel'),bright=material(0xc2a16d,.48,.47),cord=material(0x533521,.87);
 const scale=(p,fn,i)=>{
  surface(p,i%3===0?dark:bronze,fn,12,8);
  strip(p,bright,Array.from({length:9},(_,k)=>fn(k/8,.93)),.00155);
  const [x,y,z]=fn(.5,.15);ball(p,cord,x,y,z+.002,.003,.003,.0017);
 };
 if(slot==='body'){
  loft(spine,linen,fit(trunk.slice(0,-1),.017,.019));
  for(const a of arms){
   const sleeve=fit(a.bicep.slice(1,-1),.016,.015);
   sleeve[0]=row(-.194*L,b.arm*.97,.055,.002);
   loft(a.arm,linen,sleeve);
   loft(a.arm,heated,[row(-.201*L,b.arm*.96,.056,.003),row(-.184*L,b.arm*.99,.057,.003)]);
   loft(a.arm,linen,[row(-.202*L,b.arm*.78,.043,.003),row(-.201*L,b.arm*.96,.056,.003)]);
  }
  const radius=(v)=>b.waist+.045+.042*Math.sin(v*Math.PI*.71);
  const shell=(u,v)=>{
   const q=2*u-1,ang=q*1.53;
   return [radius(v)*Math.sin(ang),(-.041+.374*v+.016*q)*L,.027+(.141+.015*Math.sin(v*Math.PI))*Math.cos(ang)];
  };
  surface(spine,heated,shell,44,20);
  for(let r=0;r<5;r++)for(let c=0;c<6;c++){
   const x=.050+c*.147+(r%2?.025:0);
   const plate=(u,v)=>{
    const trim=u-.5;
    const U=x+u*.137,V=.10+r*.151+.175*(1-v)+.017*Math.sin(u*Math.PI)*v;
    const [xx,y,z]=shell(U,V);
    return [xx,y-.019*v*trim*trim,z+.005+.008*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   scale(spine,plate,r+c);
  }
  const diagonal=(u,v)=>{
   const [x,y,z]=shell(.12+.69*v+(u-.5)*.12,.14+.74*v);
   return [x,y,z+.017+.006*Math.sin(u*Math.PI)];
  };
  surface(spine,linen,diagonal,15,32);
  for(const a of [.07,.93])strip(spine,bright,Array.from({length:21},(_,j)=>diagonal(a,j/20)),.0022);
  loft(spine,heated,[row(-.046*L,b.hip+.034,.129),row(-.024*L,b.hip+.036,.134),row(.017*L,b.waist+.048,.137)]);
 }else if(slot==='shoulders'){
  for(const a of arms){
   loft(a.arm,linen,[row(-.097*L,b.arm*1.15,.056),row(-.029*L,b.arm*1.28,.072),row(.057*L,b.arm*.96,.054)]);
   for(let r=0;r<(a.s>0?4:2);r++){
    const fn=(u,v)=>{
     const q=2*u-1,g=q*(1.62-r*.16),rx=b.arm*(1.47-r*.096);
     const y=(.101-.036*r-.065*v-.023*q*q)*L;
     return [a.s*(.020+r*.005)+rx*Math.sin(g),y,(.078-.008*r)*Math.cos(g)+.009*Math.sin(Math.PI*v)];
    };
    scale(a.arm,fn,r);
   }
   strip(a.arm,cord,[[a.s*.054,-.019*L,.033],[a.s*.064,-.084*L,.054],[a.s*.054,-.115*L,.039]],.003);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,linen,fit(a.forearm.slice(0,-1),.007,.009));
   loft(a.fore,heated,[row(-.220*L,b.arm*.56,.033),row(-.177*L,b.arm*.72,.042),row(-.095*L,b.arm*.92,.054),row(-.045*L,b.arm*.91,.051)]);
   for(let r=0;r<3;r++){
    const fn=(u,v)=>{
     const q=u*2-1,a=q*1.52;
     return [(b.arm*(.80-r*.11)+.012)*Math.sin(a),(-.052-r*.060-.082*v+.014*v*(1-q*q))*L,(.057-.008*r)*Math.cos(a)+.0055*Math.sin(v*Math.PI)];
    };
    scale(a.fore,fn,r);
   }
   for(let j=0;j<4;j++)strip(a.fore,cord,[[.026,(-.131-.017*j)*L,.037],[-.019,(-.145-.017*j)*L,.042]],.0022);
  }
 }
}
