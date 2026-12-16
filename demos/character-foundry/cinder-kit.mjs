import {finish} from './garment-finish.mjs';

export function fitCinder(slot,{spine,b,L,trunk,arms},{loft,row,fit,surface,strip,ball,material}){
 const wool=finish(0x412d39,'linen'),velvet=finish(0x703746,'cloth'),char=finish(0x282931,'hide');
 const iron=finish(0x555862,'steel'),glaze=finish(0x9a5244,'pearl'),brass=material(0xb38962,.48,.48);
 const curve=(f,n=26)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v)=>curve(u=>f(u,v)),line=(f,u)=>curve(v=>f(u,v));
 if(slot==='body'){
  loft(spine,wool,fit(trunk.slice(0,-1),.020,.020));
  const inset=(u,v)=>{
   const q=2*u-1,t=q*1.64,r=b.waist+.026+.043*Math.sin(v*2.23);
   const edgeJump=.047*(1-Math.abs(q)**1.6)*v**6;
   const corset=.006*Math.cos(t*18)*(1-v)**.66;
   return [(r+corset)*Math.sin(t),(-.091+.428*v-.033*(1-q*q)*(1-v)**5-edgeJump)*L,
    .017+(.140+.018*v+corset)*Math.cos(t)];
  };
  surface(spine,velvet,inset,52,27);
  for(const v of [.037,.964])strip(spine,char,edge(inset,v),.00365);
  for(const q of [-1,1]){
   for(const u of [.106,.23,.39]){
    strip(spine,wool,curve(v=>inset(.5+q*(u+.039*Math.sin(v*Math.PI)),v)),u===.106?.0043:.0024);
   }
   const placket=(u,v)=>{
    const [x,y,z]=inset(.5+q*(.064+.018*v)+(u-.5)*.053,.11+.74*v);
    return [x,y,z+.0085+.004*Math.sin(u*Math.PI)];
   };
   surface(spine,char,placket,12,22);
  }
  for(let i=0;i<6;i++){
   const v=.19+i*.102,spread=.070+.016*v;
   const get=(side,f)=>{const [x,y,z]=inset(.5+side*spread,f);return [x,y,z+.016];};
   for(const s of [-1,1]){
    const [x,y,z]=get(s,v);
    const g=ball(spine,brass,x,y,z,.0064,.0064,.0033);
    g.rotation.y=s*.23;
    strip(spine,wool,[get(s,v),[0,(y-.017)*1.01,z+.011],get(-s,v+.074)],.00265);
   }
  }
 }
 if(slot==='shoulders'){
  const base=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),outer=.078+.138*v;
   const wave=.019*Math.sin(3*t)*v*v;
   return [(outer+wave)*Math.sin(t),(.384-.106*v-.057*Math.max(0,c)*v)*L,
    .015+(.072+.059*v)*c];
  };
  surface(spine,wool,base,52,24);
  strip(spine,velvet,edge(base,.09),.005);
  strip(spine,char,edge(base,.966),.005);
  const plume=(u,v,angle,rank)=>{
   const q=2*u-1,arch=Math.sin(Math.PI*v),back=1.0-.27*Math.cos(angle);
   const phase=angle+.062*Math.sin(6*angle+rank)*arch+q*.106*arch**.63;
   const r=.112+.025*rank+(.108+.022*rank)*v+.014*q*q*arch;
   const rise=(.021+.009*Math.cos(angle*4))*arch;
   const falls=(.058+.025*Math.sin(angle*2+rank)+.021*rank)*v*v*back;
   return [r*Math.sin(phase),(.371-.029*rank+rise-falls)*L,.015+r*.67*Math.cos(phase)];
  };
  for(let rank=0;rank<3;rank++)for(let i=0;i<18;i++){
   const t=-Math.PI+(i+.5+rank*.30)*Math.PI/9;
   const x=(u,v)=>plume(u,v,t,rank);
   surface(spine,rank===0?velvet:rank===2&&i%3===1?glaze:char,x,7,16);
   strip(spine,rank===0?brass:wool,line(x,.51),rank===0?.00175:.0014);
  }
  const buckle=ball(spine,glaze,.029,.309*L,.144,.015,.021,.008);
  buckle.rotation.z=-.15;
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,wool,fit(a.forearm.slice(0,-1),.012,.012));
   const wrist=(u,v)=>{
    const a0=(2*u-1)*1.82,bulge=.013*Math.sin(Math.PI*v),r=b.arm*.58+.017*v+bulge;
    const flare=.015*Math.cos(a0*1.2)*v*v;
    return [r*Math.sin(a0),(-.220+.157*v+flare)*L,.009+(.039+.018*v+bulge)*Math.cos(a0)];
   };
   surface(a.fore,char,wrist,31,23);
   for(const v of [.09,.885])strip(a.fore,iron,edge(wrist,v),.0049);
   const tile=(u,v)=>{
    const [x,y,z]=wrist(.24+.52*u,.16+.65*v);
    return [x,y,z+.011+.008*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)];
   };
   surface(a.fore,glaze,tile,23,21);
   for(const u of [.13,.87])strip(a.fore,brass,line(tile,u),.0023);
   const crest=(u,v)=>{
    const [x,y,z]=tile(.5+(u-.5)*(.92-.66*v),.14+.66*v);
    return [x,y,z+.0045];
   };
   strip(a.fore,iron,edge(crest,.28),.0021);
   for(const u of [.17,.52,.84])strip(a.fore,iron,line(crest,u),.0017);
   const knuckle=(u,v)=>{
    const q=2*u-1;
    return [q*(.033-.010*v),(-.035-.043*v+.008*q*a.s)*L,.024+.006*Math.cos(q*Math.PI*.5)];
   };
   surface(a.hand,char,knuckle,21,14);
   strip(a.hand,velvet,edge(knuckle,.89),.0022);
  }
 }
}
