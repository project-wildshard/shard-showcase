import {finish} from './garment-finish.mjs';

export function fitCinder(slot,{spine,b,L,trunk,arms,legs,kit},{loft,row,fit,surface,strip,ball,material,follow}){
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
 if(slot==='pants'){
  loft(spine,char,[row(-.068*L,b.hip+.025,.111),row(-.027*L,b.hip+.033,.118),row(.023*L,b.waist+.036,.103)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,wool,fit(l.thigh,.013,.015));
   loft(l.lower,wool,kit.boots==='cinder-witch-boots-0'?
    [row(-.399*L,.037,.044),row(-.301*L,.039,.050),row(-.251*L,.045,.052),row(-.199*L,.051,.058),row(.019*L,b.leg*.56,.064,.013)]:fit(l.shin,.009,.012));
   const panel=(u,v)=>{
    const q=2*u-1,t=q*(.33+.36*v)+s*(.79-.38*v);
    const fold=.005*Math.sin(13*t+9*v)*Math.sin(Math.PI*v);
    const r=b.leg*(.70+.32*v)+.024+fold;
    return [r*Math.sin(t),(-.364+.384*v+.038*q*q*(1-v))*L,.012+(.078+.039*v+fold)*Math.cos(t)];
   };
   surface(l.upper,velvet,panel,34,22);
   for(const u of [.06,.94])strip(l.upper,char,line(panel,u),.0042);
   strip(l.upper,glaze,curve(v=>panel(.5-.2*Math.sin(v*Math.PI),v)),.0032);
   for(const v of [.122,.33,.55]){
    const [x,y,z]=panel(.81,v);ball(l.upper,brass,x,y,z+.007,.005,.005,.0028);
   }
   const lower=(u,v)=>{
    const t=(2*u-1)*1.18,bulge=.008*Math.sin(Math.PI*v);
    return [(.047+.014*v+bulge)*Math.sin(t),(-.084+.112*v)*L,.015+(.050+.022*v+bulge)*Math.cos(t)];
   };
   surface(l.lower,char,lower,24,16);
   strip(l.lower,velvet,edge(lower,.14),.0035);
  }
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,char,[row(-.071,.052,.110,.057),row(-.061,.055,.112,.057),row(-.048,.054,.105,.053)]);
   loft(l.foot,velvet,[row(-.053,.052,.109,.055),row(-.032,.051,.100,.054),row(.009,.042,.078,.032),row(.044,.037,.049,.006)]);
   loft(l.lower,wool,[row(-.400*L,.043,.054,.003),row(-.331*L,.045,.058,.005),row(-.265*L,.055,.067,.007),row(-.210*L,.062,.073,.009)]);
   const spat=(u,v)=>{
    const q=2*u-1,t=q*1.47,r=.050+.019*v;
    return [r*Math.sin(t),(-.382+.200*v+.036*v**2*(1-q*q))*L,.008+(.059+.025*v)*Math.cos(t)];
   };
   surface(l.lower,char,spat,31,21);
   for(const u of [.13,.86])strip(l.lower,glaze,line(spat,u),.0028);
   for(const v of [.157,.356,.548,.784]){
    const [x,y,z]=spat(.50,v);
    strip(l.lower,brass,[[x-.019,y-.008,z-.004],[x-.009,y+.007,z+.005],[x+.015,y+.003,z+.006]],.00215);
   }
   const welt=(u,v)=>{
    const t=(u-.5)*Math.PI*2;
    return [( .053-.006*v)*Math.sin(t),-.052+.032*v+.007*Math.cos(t),.055+(.107-.015*v)*Math.cos(t)];
   };
   surface(l.foot,char,welt,42,12);
   strip(l.foot,iron,edge(welt,.83),.00185);
  }
 }
 if(slot==='robe'){
  loft(spine,wool,fit(trunk.slice(0,-1),.024,.026));
  const collar=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a),r=.065+.062*v;
   const flare=.054*(1-Math.max(0,c))*(1-v)**1.55;
   return [r*Math.sin(a),(.356+.019*(1-v)-.081*v+flare)*L,.014+(.051+.065*v)*c];
  };
  surface(spine,char,collar,53,19);
  strip(spine,brass,edge(collar,.056),.0027);
  const coat=(u,v)=>{
   const t=(u-.5)*Math.PI*2,p=Math.sin(4*t+3*v),r=b.waist+.037+.046*Math.sin(v*2.26)+.006*p;
   return [r*Math.sin(t),(-.088+.429*v-.022*Math.max(0,Math.cos(t))*v**3)*L,.017+(.158+.006*p)*Math.cos(t)];
  };
  surface(spine,velvet,coat,60,27);
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=coat(.5+s*(.031+.216*v)+(u-.5)*(.034+.104*v),.27+.72*v);
    return [x,y,z+.009+.012*Math.sin(Math.PI*u)];
   };
   surface(spine,char,lapel,19,25);
   strip(spine,brass,line(lapel,s<0?.78:.22),.00225);
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,wool,fit(l.thigh,.013,.016));loft(l.lower,wool,fit(l.shin,.008,.010));
   for(const back of [false,true]){
    const pivot=follow(l.upper,s,back),z=back?-1:1;
    const sweep=(u,v)=>{
     const q=2*u-1,t=s*.78+q*(.84+.29*v),fold=.010*Math.cos(14*t+4*v)*Math.sin(v*Math.PI);
     const hem=(back?.64:.54)+.082*Math.cos(q*2.1)+s*.035*q;
     return [(.13+.076*v+fold)*Math.sin(t)+s*.035*v*v, (.058-hem*v)*L,
      z*(.155+.063*v+fold)*Math.cos(t)];
    };
    surface(pivot,back?wool:velvet,sweep,48,29);
    for(const v of [.126,.881,.973])strip(pivot,v>.945?char:glaze,edge(sweep,v),v>.945?.0046:.0031);
    for(const u of [.08,.88])strip(pivot,brass,line(sweep,u),.0022);
    for(let j=0;j<7;j++){
     const t=.13+.122*j;
     const tracer=(u,v)=>{
      const [x,y,z0]=sweep(t+.046*(2*u-1)*Math.sin(Math.PI*v),.69+.175*v);
      return [x,y,z0+z*.005];
     };
     strip(pivot,glaze,line(tracer,.81),.0024);
    }
   }
  }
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
