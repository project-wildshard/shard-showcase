import {finish} from './garment-finish.mjs';

// The duelist's narrow metal inlays sit on a tailored wool foundation.
// Keep these close to the actual rig, rather than adding a large pauldron
// to compensate for a general-purpose silhouette.
export function fitMirror(slot,{spine,b,L,trunk,arms,legs},{loft,row,fit,surface,strip,ball,material}){
 const velvet=finish(0x304450,'linen'),lining=finish(0x263238,'hide'),silver=finish(0x949b9c,'steel');
 const blue=finish(0x566b75,'pearl'),edgeGold=material(0xba9e71,.49,.50),leather=finish(0x363a3d,'hide');
 const curve=(f,n=28)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v)=>curve(u=>f(u,v)),line=(f,u)=>curve(v=>f(u,v));
 if(slot==='body'){
  loft(spine,velvet,fit(trunk.slice(0,-1),.020,.021));
  const jacket=(u,v)=>{
   const q=2*u-1,a=q*1.72,r=b.waist+.027+.047*Math.sin(2.34*v);
   const tuck=.008*Math.cos(a*13)*Math.sin(v*Math.PI);
   return [(r+tuck)*Math.sin(a),(-.102+.438*v-.031*(1-q*q)*v**5+.028*q*(1-v)**3)*L,
    .012+(.143+.019*v+tuck)*Math.cos(a)];
  };
  surface(spine,velvet,jacket,52,27);
  for(const v of [.059,.952])strip(spine,lining,edge(jacket,v),.00395);
  const front=(u,v)=>{
   const [x,y,z]=jacket(.50+(.035+.054*v)+(u-.5)*(.100+.052*v),.13+.80*v);
   return [x,y,z+.008+.008*Math.sin(Math.PI*u)];
  };
  surface(spine,lining,front,18,23);
  strip(spine,blue,line(front,.28),.0029);
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=jacket(.50+s*(.051+.235*v)+(u-.5)*(.074+.067*v),.37+.59*v);
    return [x,y,z+.009+.013*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)];
   };
   surface(spine,blue,lapel,20,21);
   strip(spine,edgeGold,line(lapel,s<0?.79:.21),.0019);
   for(const v of [.36,.58,.83]){
    const [x,y,z]=lapel(.58,v);ball(spine,silver,x,y,z+.008,.0053,.0053,.0030);
   }
   const [x,y,z]=jacket(.50+s*.293,.39);
   strip(spine,lining,[[x-.030,y-.011,z+.004],[x,y+.003,z+.009],[x+.029,y+.012,z+.006]],.0052);
  }
  for(let i=0;i<7;i++){
   const [x,y,z]=front(.42,.11+.119*i);
   ball(spine,edgeGold,x,y,z+.005,.0053,.0056,.0030);
  }
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const low=(u,v)=>{
    const t=(2*u-1)*1.70;
    const r=b.arm*1.28+.016+.009*Math.sin(v*Math.PI);
    return [r*Math.sin(t)+a.s*.007,(.061-.128*v-.019*Math.sin(t)**2)*L,.068*Math.cos(t)+.006];
   };
   surface(a.arm,lining,low,31,21);
   for(let i=0;i<4;i++){
    const blade=(u,v)=>{
     const q=2*u-1,t=.5+(i-1.5)*.192+(u-.5)*(.22-.105*v);
     const [x,y,z]=low(t,.14+.77*v);
     return [x+a.s*.004*Math.sin(v*Math.PI),y-.024*v*v*(1-q*q),
      z+.006+.012*(1-q*q)*Math.sin(Math.PI*v)];
    };
    surface(a.arm,i===1?blue:silver,blade,12,18);
    strip(a.arm,i===0?edgeGold:leather,line(blade,.88),.00195);
   }
   strip(a.arm,lining,edge(low,.91),.0048);
   const [x,y,z]=low(.56,.20);ball(a.arm,edgeGold,x,y,z+.020,.007,.007,.004);
  }
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,lining,[row(-.071,.051,.112,.052),row(-.062,.054,.114,.051),row(-.049,.052,.108,.051)]);
   loft(l.foot,leather,[row(-.055,.052,.109,.052),row(-.028,.050,.101,.051),row(.013,.041,.075,.029),row(.045,.038,.049,.006)]);
   loft(l.lower,leather,[row(-.398*L,.044,.052,.002),row(-.331*L,.046,.057,.004),row(-.254*L,.054,.066,.006),row(-.203*L,.060,.073,.006)]);
   const shin=(u,v)=>{
    const t=(2*u-1)*1.20,r=.052+.015*v;
    return [r*Math.sin(t),(-.379+.193*v+.026*v*v*Math.cos(t))*L,.007+(.055+.023*v)*Math.cos(t)];
   };
   surface(l.lower,velvet,shin,28,20);
   for(const u of [.11,.90])strip(l.lower,blue,line(shin,u),.0026);
   for(const v of [.12,.89])strip(l.lower,edgeGold,edge(shin,v),.0024);
   const toe=(u,v)=>{
    const t=(2*u-1)*1.24,r=.052-.008*v;
    return [r*Math.sin(t),-.035+.058*v+.008*Math.cos(t),.045+(.116-.059*v)*Math.cos(t)];
   };
   surface(l.foot,leather,toe,31,18);
   strip(l.foot,silver,edge(toe,.17),.0039);
   for(const v of [.49,.66,.85])strip(l.foot,lining,edge(toe,v),.0027);
  }
 }
}
