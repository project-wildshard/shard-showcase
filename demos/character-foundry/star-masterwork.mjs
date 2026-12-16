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
