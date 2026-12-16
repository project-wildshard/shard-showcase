import {finish} from './garment-finish.mjs';

export function fitIvory(slot,rig,draw){
 const {spine,b,L,trunk,arms}=rig,{loft,row,fit,surface,strip,ball,material}=draw;
 const slate=finish(0x32303b,'linen'),oxblood=finish(0x56373b,'hide'),ivory=finish(0xd8c2a1,'pearl'),edge=finish(0x7e5b46,'hide'),gold=material(0xb29560,.47,.45);
 const dark=material(0x242027,.83);
 const curve=(fn,t,n=24)=>Array.from({length:n},(_,i)=>fn(i/(n-1),t));
 if(slot==='body'){
  loft(spine,slate,fit(trunk.slice(0,-1),.028,.019));
  for(const a of arms){
   loft(a.arm,slate,fit(a.bicep.slice(1),.012,.010));
   loft(a.fore,oxblood,[row(-.211*L,b.arm*.62,.033),row(-.167*L,b.arm*.78,.043)]);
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
