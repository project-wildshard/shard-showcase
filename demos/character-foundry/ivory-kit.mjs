import {finish} from './garment-finish.mjs';

export function fitIvory(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const slate=finish(0x32303b,'linen'),oxblood=finish(0x56373b,'hide'),ivory=finish(0xd8c2a1,'pearl'),edge=finish(0x7e5b46,'hide'),gold=material(0xb29560,.47,.45);
 const dark=material(0x242027,.83);
 const curve=(fn,t,n=24)=>Array.from({length:n},(_,i)=>fn(i/(n-1),t));
 const vambraceLining=(a,tall=false)=>{
  const bound=(u,v)=>{
   const theta=(u-.5)*Math.PI*2,r=b.arm*(.596+.221*v);
   return [r*Math.sin(theta),(-.221+(.046+(tall?.024:0))*v+.008*Math.sin(theta)*v)*L,
    .001+(.035+.012*v)*Math.cos(theta)];
  };
  surface(a.fore,oxblood,bound,36,15);
  for(const t of [.045,.942])strip(a.fore,t>.8?edge:dark,curve(bound,t),.00255);
 };
 if(slot==='body'){
  loft(spine,slate,fit(trunk.slice(0,-1),.021,.016));
  const gusset=(u,v)=>{
   const a=(u-.5)*2*Math.PI,c=Math.cos(a),d=Math.max(0,c);
   return [(.055+.057*v)*Math.sin(a),(.372-.062*v-.022*d)*L,.011+(.046+.064*v)*c];
  };
  surface(spine,oxblood,gusset,46,16);
  for(const h of [.11,.88])strip(spine,edge,curve(gusset,h,36),.00175);
  for(const a of arms){
   vambraceLining(a);
  }
  for(const side of [-1,1])for(const back of [false,true]){
   // Individually curved clavicle and flank arcs meet in a locked center
   // ridge; a tapered dorsal shell leaves the shoulder pivot free.
   const shell=(u,v)=>{
    const span=.86+.27*Math.sin(Math.PI*v)+.26*v;
    const a=side*(.035+u*span),rim=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const waist=b.waist+.048+.038*Math.sin(Math.PI*v*.74);
    const ribs=.0049*Math.cos(v*16.3-.69*u)*rim-.0040*Math.exp(-(((v-.73)/.07)**2))*Math.sin(Math.PI*u);
    const y=(-.076+.403*v+(.041+.033*back)*u*u*v-.040*(1-v)*u*u-.023*v**4*Math.sin(Math.PI*u))*L;
    const depth=.151+.013*Math.sin(Math.PI*v)+(back?-.024:0);
    return [(waist+ribs)*Math.sin(a),y,(back?-1:1)*(.013+(depth+ribs+.012*rim)*Math.cos(a))];
   };
   surface(spine,ivory,shell,39,35);
   const lined=(u,v)=>{const [x,y,z]=shell(u,v);return [x,y,z+(back?-1:1)*.0031];};
   for(const r of [.055,.912,.975])strip(spine,r>.97?edge:gold,curve(lined,r),r>.97?.0037:.0017);
   for(const u of [.034,.965])strip(spine,edge,Array.from({length:24},(_,i)=>lined(u,i/23)),.0024);
   if(!back){
    for(const line of [.31,.53,.735]){
     const inlay=(u,v)=>{
      const [x,y,z]=shell(.21+.62*u,line+.085*Math.sin(u*1.56)+.008*(v-.5));
      return [x,y,z+.0027];
     };
     surface(spine,edge,inlay,27,4);
    }
    for(const v of [.19,.86]){
     const [x,y,z]=shell(.82,v);
     ball(spine,gold,x,y,z+.005,.0062,.0062,.0039);
    }
   }
  }
  loft(spine,oxblood,[row(-.085*L,b.hip+.033,.134),row(-.059*L,b.hip+.036,.138),row(-.021*L,b.waist+.054,.135)]);
  loft(spine,edge,[row(-.072*L,b.hip+.038,.140),row(-.065*L,b.hip+.038,.141)]);
  const sternum=(u,v)=>{
   const q=2*u-1,a=v*Math.PI,wide=.012+.013*Math.sin(a)**.66;
   return [q*wide,(-.071+.359*v+.016*(1-q*q))*L,.181+.026*Math.sin(a)**.62-.011*q*q];
  };
  surface(spine,ivory,sternum,24,34);
  for(const v of [.28,.51,.76]){
   const [x,y,z]=sternum(.50,v);
   const key=ball(spine,gold,x,y,z+.003,.008,.010,.004);
   key.rotation.z=.18;strip(spine,dark,[[x,y-.003,z+.007],[x,y+.003,z+.007]],.00115);
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const s=a.s;
   for(let tier=0;tier<3;tier++){
    const plate=(u,v)=>{
     const q=2*u-1,angle=q*(1.86-.095*tier),arc=Math.sin(Math.PI*v)**.70;
     const r=b.arm*(1.57+.40*arc-.11*tier);
     const wing=((s>0?.101:.078)-.020*tier)*Math.max(0,s*q+.17)**2.1*Math.sin(Math.PI*v)**.61;
     return [s*(.013+.025*arc)+r*Math.sin(angle),(.092-.044*tier-.095*v-.021*q*q+wing)*L,
        (.081+.018*arc-.011*tier)*Math.cos(angle)+.009*arc];
    };
    surface(a.arm,tier===2?edge:ivory,plate,42,22);
    const ridge=(u,v)=>{const [x,y,z]=plate(u,v);return [x,y,z+.0034];};
    for(const v of [.09,.95])strip(a.arm,v<.5?gold:edge,curve(ridge,v),v<.5?.0021:.0033);
    const [x,y,z]=ridge(.50,.45);ball(a.arm,gold,x,y,z,.0066,.0060,.004);
   }
   const gusset=(u,v)=>{
    const q=2*u-1,w=.012*(1-.31*v);
    return [s*(.040+.015*v)+w*q,(.033-.148*v)*L,.083-.027*v+.005*(1-q*q)];
   };
   surface(a.arm,oxblood,gusset,12,24);strip(a.arm,gold,Array.from({length:16},(_,j)=>gusset(.22,j/15)),.00185);
  }
 }else if(slot==='pants'){
  loft(spine,oxblood,[row(-.067*L,b.hip+.026,.107),row(-.026*L,b.hip+.030,.113),row(.014*L,b.waist+.035,.111)]);
  for(const [i,l] of legs.entries()){
   const sign=i?1:-1;
   loft(l.upper,slate,fit(l.thigh,.012,.013));loft(l.lower,slate,fit(l.shin,.009,.012));
   for(let layer=0;layer<3;layer++){
    const splint=(u,v)=>{
     const q=2*u-1,angle=q*(.92+.12*layer)+sign*.31;
     const r=b.leg*(.64+.14*layer+.14*v);
     return [r*Math.sin(angle),(-.350+.070*layer+.103*v-.037*q*q+.018*q*sign)*L,.024+(.093+.004*layer)*Math.cos(angle)+.006*v*(1-q*q)];
    };
    surface(l.upper,layer===0?edge:ivory,splint,28,15);
    strip(l.upper,gold,curve(splint,.91),.0018);
   }
   const knee=(u,v)=>{
    const q=2*u-1,angle=q*1.19;
    return [(.046+.012*Math.sin(Math.PI*v))*Math.sin(angle),(.061-.116*v-.021*q*q)*L,.021+(.068+.015*Math.sin(Math.PI*v))*Math.cos(angle)];
   };
   surface(l.lower,ivory,knee,30,15);
   strip(l.lower,edge,curve(knee,.88),.0023);
   const [x,y,z]=knee(.51,.48);ball(l.lower,gold,x,y,z+.004,.0062,.009,.004);
  }
 }else if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,dark,[row(-.071,.052,.109,.052),row(-.057,.055,.110,.053),row(-.049,.053,.108,.054)]);
   loft(l.foot,oxblood,[row(-.057,.053,.108,.055),row(-.030,.050,.099,.053),row(.012,.043,.073,.037),row(.048,.037,.052,.008)]);
   loft(l.lower,slate,fit(l.shin.slice(0,3),.013,.016));
   const greave=(u,v)=>{
    const q=2*u-1,a=q*(1.28+.14*v),flute=(1-Math.abs(q))**2;
    const r=.043+.020*v;
    return [r*Math.sin(a),(-.390+.235*v+.039*v*v*flute)*L,.014+(.057+.022*v+.016*flute)*Math.cos(a)];
   };
   surface(l.lower,ivory,greave,40,20);
   for(const v of [.037,.912])strip(l.lower,edge,curve(greave,v),.0021);
   for(const u of [.15,.50,.85])strip(l.lower,gold,Array.from({length:23},(_,j)=>greave(u,j/22).map((x,k)=>k===2?x+.0028:x)),.00165);
   const hoof=(u,v)=>{
    const q=2*u-1,a=q*1.13;
    return [(.053-.014*v)*Math.sin(a),-.037+.064*v+.010*(1-q*q),.052+(.116-.062*v)*Math.cos(a)];
   };
   surface(l.foot,ivory,hoof,30,19);
   strip(l.foot,edge,curve(hoof,.85),.0024);
   for(const t of [.35,.64])strip(l.foot,gold,curve(hoof,t),.0018);
  }
 }else if(slot==='robe'){
  // A judge's long coat with the ceremonial chest shell reserved for
  // its separate cuirass slot. Only the divided side/rear tails move.
  loft(spine,slate,fit(trunk.slice(0,-1),.023,.020));
  const coat=(u,v)=>{
   const q=2*u-1,a=q*1.58,r=b.waist+.033+.047*Math.sin(v*2.16);
   return [r*Math.sin(a),(-.078+.403*v-.034*v*q*q)*L,.020+(.145+.009*Math.sin(Math.PI*v))*Math.cos(a)];
  };
  surface(spine,slate,coat,43,25);
  const foldedCollar=(u,v)=>{
   const a=(u-.5)*Math.PI*2,front=Math.max(0,Math.cos(a)),r=.066+.054*v;
   return [r*Math.sin(a),(.367-.060*v-.047*front)*L,.009+(.058+.047*v)*Math.cos(a)];
  };
  surface(spine,oxblood,foldedCollar,45,17);
  strip(spine,edge,curve(foldedCollar,.07,39),.0031);
  const seal=ball(spine,gold,-.030,.212*L,.172,.013,.014,.007);
  seal.rotation.z=.16;
  strip(spine,gold,[[-.059,.223*L,.159],[-.031,.208*L,.180],[.009,.204*L,.174],[.045,.226*L,.161]],.0020);
  for(const side of [-1,1]){
   const stole=(u,v)=>{
    const q=2*u-1,ctr=.50+side*(.108+.183*v);
    const [x,y,z]=coat(ctr+q*.062,.18+.80*v);
    return [x,y,z+.011+.004*Math.sin(Math.PI*u)];
   };
   surface(spine,ivory,stole,19,23);
   strip(spine,gold,Array.from({length:23},(_,j)=>stole(.88,j/22)),.0021);
   const arm=arms.find(a=>a.s===side);
   vambraceLining(arm,true);
  }
  loft(spine,oxblood,[row(-.051*L,b.hip+.036,.139),row(-.025*L,b.hip+.035,.142),row(.018*L,b.waist+.046,.141)]);
  for(const [i,l] of legs.entries()){
   loft(l.upper,slate,fit(l.thigh,.011,.011));loft(l.lower,slate,fit(l.shin,.008,.009));
   const sign=i?1:-1;
   for(const back of [false,true]){
    const panel=follow(l.upper,sign,back);
    const flap=(u,v)=>{
     const q=2*u-1,a=sign*(back?.79:.77)+q*(.77+.20*v);
     const radius=.107+.034*v+.009*Math.cos(8*a+6*v)*Math.sin(Math.PI*v);
     return [radius*Math.sin(a)+sign*.020*v,(.060-.463*v+.078*q*q*v**3)*L,(back?-1:1)*(.139+.039*v)*Math.cos(a)];
    };
    surface(panel,back?slate:oxblood,flap,32,24);
    for(const v of [.86,.967])strip(panel,v>.9?ivory:gold,curve(flap,v),v>.9?.0042:.0018);
   }
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,oxblood,fit(a.forearm.slice(0,-1),.016,.016));
   const guard=(u,v)=>{
    const q=2*u-1,angle=q*1.55;
    return [(b.arm*.66+.030*v)*Math.sin(angle),(-.227+.143*v+.025*v*(1-q*q))*L,.010+(.044+.019*v+.007*Math.sin(v*Math.PI))*Math.cos(angle)];
   };
   surface(a.fore,ivory,guard,36,20);
   for(const v of [.07,.92])strip(a.fore,edge,curve(guard,v),.0029);
   for(const u of [.28,.5,.72])strip(a.fore,gold,Array.from({length:17},(_,i)=>guard(u,i/16).map((p,j)=>j===2?p+.0027:p)),.00165);
   const knuckle=(u,v)=>{
    const q=2*u-1,w=.034-.008*v;
    return [w*q,(-.044-.046*v+.006*q*a.s)*L,.021+.008*Math.sin(Math.PI*v)*(1-q*q)-.004*q*q];
   };
   surface(a.hand,ivory,knuckle,27,15);
   strip(a.hand,edge,curve(knuckle,.92),.0024);
   for(let j=0;j<4;j++){
    const [x,y,z]=knuckle((j+.5)/4,.63);ball(a.hand,gold,x,y,z+.003,.0041,.0058,.0023);
   }
  }
 }
}
