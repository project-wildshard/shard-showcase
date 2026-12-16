import {finish} from './garment-finish.mjs';

// The duelist's narrow metal inlays sit on a tailored wool foundation.
// Keep these close to the actual rig, rather than adding a large pauldron
// to compensate for a general-purpose silhouette.
export function fitMirror(slot,{spine,b,L,trunk,arms,legs,kit},{loft,row,fit,surface,strip,ball,material,follow}){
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
 if(slot==='pants'){
  loft(spine,lining,[row(-.065*L,b.hip+.031,.117),row(-.024*L,b.hip+.035,.124),row(.024*L,b.waist+.035,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,velvet,fit(l.thigh,.012,.014));
   loft(l.lower,kit.boots==='mirror-duelist-boots-0'?lining:velvet,kit.boots==='mirror-duelist-boots-0'?
    [row(-.397*L,.039,.045),row(-.316*L,.042,.049),row(-.251*L,.045,.054),row(-.205*L,.051,.058),row(.017*L,b.leg*.56,.063,.012)]:fit(l.shin,.009,.011));
   const tailored=(u,v)=>{
    const q=2*u-1,t=s*(.90-.26*v)+q*(.46+.10*v),radius=b.leg*(.67+.343*v)+.021;
    const tuck=.003*Math.cos(11*t+4*v)*Math.sin(Math.PI*v);
    return [(radius+tuck)*Math.sin(t),(-.365+.374*v+.021*q*q)*L,.013+(.089+.029*v+tuck)*Math.cos(t)];
   };
   surface(l.upper,blue,tailored,25,23);
   for(const u of [.11,.91])strip(l.upper,lining,line(tailored,u),.0025);
   strip(l.upper,edgeGold,line(tailored,.64),.0016);
   for(const v of [.14,.28]){
    const [x,y,z]=tailored(.81,v);ball(l.upper,silver,x,y,z+.006,.0048,.0048,.0025);
   }
   const knee=(u,v)=>{
    const t=(2*u-1)*1.20,r=.054+.010*Math.cos((v-.40)*Math.PI*.5);
    return [r*Math.sin(t),(.031-.133*v-.013*Math.sin(t)**2)*L,.012+(r+.018)*Math.cos(t)];
   };
   surface(l.lower,lining,knee,24,16);
   strip(l.lower,blue,edge(knee,.85),.0029);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,leather,fit(a.forearm.slice(0,-1),.009,.011));
   const cuff=(u,v)=>{
    const t=(2*u-1)*1.56,r=b.arm*.55+.014+.017*v;
    return [r*Math.sin(t),(-.218+.145*v+.014*Math.cos(t)*v)*L,.007+(.039+.018*v)*Math.cos(t)];
   };
   surface(a.fore,lining,cuff,26,18);
   for(const v of [.075,.916])strip(a.fore,edgeGold,edge(cuff,v),.0024);
   const panel=(u,v)=>{
    const [x,y,z]=cuff(.50+(u-.5)*(.55-.18*v),.185+.62*v);
    return [x,y,z+.005+.011*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,silver,panel,18,18);
   strip(a.fore,blue,line(panel,.51),.0021);
   const jewel=ball(a.fore,blue,0,-.151*L,.073,.0098,.011,.0048);
   jewel.rotation.z=.32*a.s;
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.034-.011*v),(-.036-.045*v+.008*q*a.s)*L,.022+.008*Math.cos(q*Math.PI*.5)];
   };
   surface(a.hand,lining,hand,24,16);
   strip(a.hand,blue,edge(hand,.88),.0024);
  }
 }
 if(slot==='robe'){
  loft(spine,velvet,fit(trunk.slice(0,-1),.023,.025));
  const wrap=(u,v)=>{
   const a=(u-.5)*Math.PI*2,r=b.waist+.034+.049*Math.sin(2.2*v),g=.005*Math.sin(8*a+4*v)*Math.sin(Math.PI*v);
   return [(r+g)*Math.sin(a),(-.085+.426*v-.046*Math.max(0,Math.cos(a))*v**5)*L,.015+(.153+g)*Math.cos(a)];
  };
  surface(spine,velvet,wrap,60,27);
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=wrap(.50+s*(.021+.204*v)+(u-.5)*(.05+.068*v),.22+.77*v);
    return [x,y,z+.009+.012*Math.sin(u*Math.PI)];
   };
   surface(spine,lining,lapel,22,24);
   strip(spine,edgeGold,line(lapel,s<0?.76:.24),.0028);
   const [x,y,z]=lapel(.50,.83);ball(spine,silver,x,y,z+.007,.009,.012,.004);
  }
  const roll=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a);
   return [(.063+.051*v)*Math.sin(a),(.381-.062*v-.045*Math.max(0,c)*v)*L,.012+(.055+.058*v)*c];
  };
  surface(spine,lining,roll,49,17);
  strip(spine,edgeGold,edge(roll,.105),.0025);
  for(const v of [.28,.38,.49,.59,.69]){
   const [x,y,z]=wrap(.517,v);ball(spine,silver,x,y,z+.010,.0064,.0064,.0035);
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,velvet,fit(l.thigh,.013,.015));
   loft(l.lower,velvet,kit.boots==='mirror-duelist-boots-0'?
    [row(-.397*L,.038,.044),row(-.288*L,.042,.050),row(-.200*L,.049,.056),row(.016*L,b.leg*.58,.064,.011)]:fit(l.shin,.008,.010));
   for(const back of [false,true]){
    const base=follow(l.upper,s,back),z=back?-1:1;
    const tail=(u,v)=>{
     const q=2*u-1,t=s*.77+q*(.85+.24*v),fold=.008*Math.cos(t*13+v*8)*Math.sin(Math.PI*v);
     const hem=(back?.602:.364)+.059*q*s+.030*Math.sin(Math.PI*u);
     return [(.121+.060*v+fold)*Math.sin(t)+s*.030*v,(.068-hem*v)*L,
       z*(.150+.063*v+fold)*Math.cos(t)];
    };
    surface(base,back?lining:velvet,tail,42,25);
    for(const v of [.136,.925,.973])strip(base,v>.951?blue:edgeGold,edge(tail,v),v>.95?.0038:.0020);
    for(const u of [.11,.88])strip(base,blue,line(tail,u),.0024);
    if(back){
     const [x,y,z0]=tail(.43,.64);ball(base,silver,x,y,z0-.006,.010,.013,.004);
    }
   }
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
