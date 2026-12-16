import {finish} from './garment-finish.mjs';

// The Observatory Masterwork uses individually laid embroidered seams
// and strong fabric planes, not a field mesh with replacement colors.
export function fitObservatory(slot,{spine,b,L,trunk,arms,legs,kit},{surface,loft,row,fit,strip,ball,material,follow}){
 const velvet=finish(0x3b354c,'linen'),silk=finish(0x6b5476,'cloth'),ink=finish(0x2c2836,'hide');
 const braid=finish(0xb4a289,'linen'),silver=material(0xc1bbb1,.47,.33),agate=finish(0x738793,'pearl');
 const sig=(f,v,n=32)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const ray=(f,u,n=27)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 function embroider(parent,fn,side,baseV){
  const guide=(u,v)=>{
   const [x,y,z]=fn(u,v);
   return [x,y,z+.0035*side];
  };
  const trace=path=>strip(parent,braid,path.map(([u,v])=>guide(u,baseV+v)),.00145);
  trace([[.14,.09],[.33,.16],[.47,.12],[.73,.20],[.88,.15]]);
  trace([[.33,.16],[.50,.25],[.65,.29]]);
  for(const [u,v,r] of [[.14,.09,.0025],[.33,.16,.0041],[.47,.12,.0030],[.73,.20,.0038],[.88,.15,.0032],[.50,.25,.0034],[.65,.29,.0047]]){
   const [x,y,z]=guide(u,baseV+v);ball(parent,silver,x,y,z,r,r,.0018);
  }
 }
 if(slot==='body'){
  loft(spine,velvet,fit(trunk.slice(0,-1),.022,.023));
  const panel=(u,v)=>{
   const q=2*u-1,t=q*1.60,r=b.waist+.036+.057*Math.sin(2.16*v),fold=.007*Math.sin(8*t+v*7)*Math.sin(Math.PI*v);
   const gather=.021*q*(1-v)**3-.052*(1-q*q)*v**7;
   return [(r+fold)*Math.sin(t),(-.095+.430*v+gather)*L,.018+(.148+.017*v+fold)*Math.cos(t)];
  };
  surface(spine,velvet,panel,50,28);
  const inset=(u,v)=>{
   const [x,y,z]=panel(.23+.53*u+.126*v,.16+.77*v-.094*u);
   return [x,y,z+.007+.017*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,silk,inset,39,26);
  for(const u of [.11,.89])strip(spine,braid,ray(inset,u),.0021);
  for(const v of [.087,.919])strip(spine,ink,sig(inset,v),.0031);
  embroider(spine,inset,1,.16);embroider(spine,inset,1,.56);
  const wing=(u,v)=>{
   const [x,y,z]=panel(.51+.36*v+(u-.5)*.128,.17+.77*v);
   return [x,y,z+.019+.008*Math.sin(Math.PI*u)];
  };
  surface(spine,ink,wing,22,23);strip(spine,braid,ray(wing,.16),.0027);
  for(const v of [.17,.37,.58,.78]){
   const [x,y,z]=wing(.56,v);ball(spine,agate,x,y,z+.004,.0078,.0091,.0043);
  }
  const ascot=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t);
   const r=.065+.063*v+.012*v*Math.sin(t);
   return [r*Math.sin(t),(.388-.079*v-.063*Math.max(0,c)*v)*L,.016+(.055+.080*v)*c];
  };
  surface(spine,ink,ascot,47,18);
  strip(spine,braid,sig(ascot,.11,47),.0025);
  const [x,y,z]=ascot(.52,.42);ball(spine,agate,x,y,z+.007,.015,.020,.005);
 }
 if(slot==='shoulders'){
  const collar=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),r=.074+v*(b.shoulder+.013);
   return [r*Math.sin(t),(.384-.136*v-.056*Math.max(0,c)*v+.027*v*v*Math.sin(t))*L,.014+(.059+.093*v)*c];
  };
  surface(spine,ink,collar,56,24);
  for(const v of [.12,.928])strip(spine,braid,sig(collar,v,54),.0032);
  for(const a of arms){
   const high=a.s>0?1:.64;
   const crescent=(u,v)=>{
    const q=2*u-1,t=q*1.68,r=b.arm*1.40+.017+.018*Math.sin(Math.PI*v);
    return [r*Math.sin(t)+a.s*high*.019,(.084-.145*v-.031*q*q+.024*high*Math.sin(Math.PI*u))*L,.006+(.081+.020*v)*Math.cos(t)];
   };
   surface(a.arm,silk,crescent,38,24);
   for(const v of [.12,.841,.959])strip(a.arm,v>.92?velvet:braid,sig(crescent,v),v>.92?.0037:.0023);
   embroider(a.arm,crescent,1,.32);
   const [x,y,z]=crescent(.524,.53);ball(a.arm,agate,x,y,z+.007,.009,.010,.0044);
  }
 }
 if(slot==='pants'){
  loft(spine,ink,[row(-.065*L,b.hip+.030,.115),row(-.024*L,b.hip+.038,.123),row(.024*L,b.waist+.031,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,velvet,fit(l.thigh,.013,.015));
   loft(l.lower,velvet,kit.boots==='star-archivist-boots-1'?
    [row(-.399*L,.039,.044),row(-.317*L,.044,.050),row(-.253*L,.049,.055),row(-.202*L,.053,.060),row(.011*L,b.leg*.57,.063,.012)]:fit(l.shin,.010,.011));
   const pleat=(u,v)=>{
    const q=2*u-1,t=s*(.78-.151*v)+q*(.52+.19*v),r=b.leg*(.72+.31*v)+.025;
    const scroll=.006*Math.cos(7*t+v*3)*Math.sin(v*Math.PI);
    return [(r+scroll)*Math.sin(t),(-.365+.377*v+.025*q*q)*L,.017+(.083+.034*v+scroll)*Math.cos(t)];
   };
   surface(l.upper,silk,pleat,34,24);
   for(const u of [.11,.91])strip(l.upper,ink,ray(pleat,u),.0039);
   for(const v of [.083,.94])strip(l.upper,braid,sig(pleat,v),.0019);
   embroider(l.upper,pleat,1,.29);
   const knee=(u,v)=>{
    const t=(2*u-1)*1.17,r=.055+.012*Math.sin(v*Math.PI);
    return [r*Math.sin(t),(.035-.142*v-.018*Math.sin(t)**2)*L,.008+(r+.017)*Math.cos(t)];
   };
   surface(l.lower,ink,knee,28,20);
   strip(l.lower,braid,sig(knee,.857),.0022);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,velvet,fit(a.forearm.slice(0,-1),.009,.012));
   const cuff=(u,v)=>{
    const t=(2*u-1)*1.58,r=b.arm*.58+.015+.015*v;
    return [r*Math.sin(t),(-.219+.155*v+.013*Math.cos(t))*L,.008+(.041+.020*v)*Math.cos(t)];
   };
   surface(a.fore,silk,cuff,29,22);
   for(const v of [.078,.905])strip(a.fore,ink,sig(cuff,v),.0041);
   for(const u of [.12,.87])strip(a.fore,braid,ray(cuff,u),.0023);
   embroider(a.fore,cuff,1,.34);
   const [x,y,z]=cuff(.54,.63);ball(a.fore,agate,x,y,z+.006,.0088,.013,.0041);
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.033-.009*v),(-.032-.053*v+.009*a.s*q)*L,.022+.007*(1-q*q)];
   };
   surface(a.hand,ink,hand,25,19);
   strip(a.hand,velvet,sig(hand,.85),.0027);
   for(const u of [.32,.67])strip(a.hand,braid,ray(hand,u),.00175);
  }
 }
 if(slot==='robe'){
  loft(spine,velvet,fit(trunk.slice(0,-1),.023,.027));
  const shell=(u,v)=>{
   const t=(u-.5)*Math.PI*2,r=b.waist+.043+.053*Math.sin(v*2.18),fold=.009*Math.sin(11*t+6*v)*Math.sin(Math.PI*v);
   return [(r+fold)*Math.sin(t),(-.094+.435*v-.046*Math.max(0,Math.cos(t))*v**6)*L,
    .018+(.157+.010*v+fold)*Math.cos(t)];
  };
  surface(spine,velvet,shell,64,30);
  for(const side of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=shell(.50+side*(.029+.213*v)+(u-.5)*(.098+.044*v),.22+.76*v);
    return [x,y,z+.009+.014*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,side>0?silk:ink,lapel,24,25);
   for(const u of [.12,.89])strip(spine,braid,ray(lapel,u),.00255);
   embroider(spine,lapel,1,.38);
   const [x,y,z]=lapel(.53,.82);ball(spine,agate,x,y,z+.008,.0104,.0127,.0051);
  }
  const stand=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),r=.064+.066*v;
   return [r*Math.sin(t),(.388-.080*v-.060*Math.max(0,c)*v+.013*v*Math.sin(t))*L,.015+(.059+.067*v)*c];
  };
  surface(spine,ink,stand,53,18);
  strip(spine,braid,sig(stand,.077,42),.0032);
  for(const v of [.101,.213,.942])strip(spine,v>.92?ink:silk,sig(shell,v,48),.0035);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,velvet,fit(l.thigh,.014,.016));
   loft(l.lower,velvet,kit.boots==='star-archivist-boots-1'?
    [row(-.399*L,.037,.044),row(-.316*L,.043,.050),row(-.248*L,.047,.055),row(-.202*L,.052,.060),row(.018*L,b.leg*.57,.064,.012)]:fit(l.shin,.010,.011));
   for(const back of [false,true]){
    const parent=follow(l.upper,s,back),dir=back?-1:1;
    const drape=(u,v)=>{
     const q=2*u-1,t=s*.75+q*(.89+.24*v),fold=.011*Math.cos(12*t+5*v)*Math.sin(Math.PI*v);
     const hem=(back?.575:.418)+.065*q*s+.075*Math.cos(1.35*q);
     return [(.129+.073*v+fold)*Math.sin(t)+s*.023*v,(.067-hem*v)*L,
      dir*(.154+.069*v+fold)*Math.cos(t)];
    };
    surface(parent,back?ink:velvet,drape,48,30);
    for(const v of [.10,.879,.979])strip(parent,v>.95?silk:braid,sig(drape,v,40),v>.95?.0039:.0026);
    for(const u of [.079,.91])strip(parent,ink,ray(drape,u),.0033);
    embroider(parent,drape,dir,.54);
   }
  }
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,ink,[row(-.071,.052,.110,.055),row(-.062,.054,.113,.054),row(-.049,.053,.109,.050)]);
   loft(l.foot,velvet,[row(-.055,.050,.109,.051),row(-.030,.050,.101,.050),row(.010,.043,.078,.029),row(.044,.037,.051,.008)]);
   loft(l.lower,velvet,[row(-.397*L,.044,.052,.003),row(-.335*L,.046,.058,.004),row(-.268*L,.053,.065,.005),row(-.203*L,.065,.073,.006)]);
   const tongue=(u,v)=>{
    const q=2*u-1,t=q*1.39,r=.050+.025*v;
    return [r*Math.sin(t),(-.383+.200*v+.027*v*v*Math.cos(t))*L,.006+(.054+.030*v)*Math.cos(t)];
   };
   surface(l.lower,silk,tongue,33,24);
   for(const u of [.15,.87])strip(l.lower,braid,ray(tongue,u),.0020);
   for(const v of [.13,.87])strip(l.lower,ink,sig(tongue,v),.0035);
   embroider(l.lower,tongue,1,.36);
   const toe=(u,v)=>{
    const t=(2*u-1)*1.24,r=.051-.009*v;
    return [r*Math.sin(t),-.036+.060*v+.007*Math.cos(t),.050+(.117-.067*v)*Math.cos(t)];
   };
   surface(l.foot,ink,toe,32,19);
   strip(l.foot,braid,sig(toe,.89),.0024);
   for(const v of [.28,.56,.78]){
    const [x,y,z]=toe(.50,v);
    strip(l.foot,silk,[[x-.024,y-.005,z-.006],[x,y+.006,z+.005],[x+.023,y-.002,z-.005]],.0027);
   }
  }
 }
}
