import {finish} from './garment-finish.mjs';

// Wetland field equipment: sewn waxed hide, free-ended reeds with woven
// crossings, and continuous ankle/buckled gaiter geometry on the common rig.
export function fitMire(slot,{spine,b,L,trunk,arms,legs,kit},{loft,row,fit,surface,strip,ball,material,follow}){
 const hide=finish(0x3f4434,'hide'),wax=finish(0x66694a,'linen'),moss=finish(0x6b7048,'linen'),dark=finish(0x30382e,'hide');
 const brass=material(0x887550,.52,.48),bone=material(0xb5aa79,.81),sole=material(0x282c26,.94);
 const collar=(u,v)=>{
  const t=(u-.5)*Math.PI*2,c=Math.cos(t),front=Math.max(0,c),span=.067+.055*v;
  return [span*Math.sin(t),(.389-.072*v-.045*front*v)*L,.016+(.053+.057*v)*c];
 };
 const sample=(fn,v,n=28)=>Array.from({length:n},(_,i)=>fn(i/(n-1),v));
 const across=(fn,u,n=22)=>Array.from({length:n},(_,i)=>fn(u,i/(n-1)));
 if(slot==='body'){
  loft(spine,hide,fit(trunk.slice(0,-1),.021,.022));
  const front=(u,v)=>{
   const a=(2*u-1)*1.61,r=b.waist+.027+.050*Math.sin(2.13*v);
   const folds=.007*Math.cos(a*12+v*6)*Math.sin(v*Math.PI);
   const throat=.064*Math.exp(-((a/.51)**2))*v**7;
   return [(r+folds)*Math.sin(a),(-.086+.416*v+.021*Math.sin(a*2)*v-throat)*L,
    .019+(.147+folds)*Math.cos(a)];
  };
  surface(spine,wax,front,44,26);
  const breast=(u,v)=>{
   const [x,y,z]=front(.21+.55*u+.12*v,.50+.41*v-.095*u);
   return [x,y,z+.009+.008*Math.sin(u*Math.PI)];
  };
  surface(spine,hide,breast,32,15);
  for(const u of [.04,.96])strip(spine,moss,across(breast,u),.0026);
  for(const v of [.05,.95])strip(spine,moss,sample(breast,v),.0025);
  for(let i=0;i<14;i++){
   const [x,y,z]=breast(.05+.90*i/13,.36+.49*i/13);
   strip(spine,bone,[[x-.005,y+.002,z+.005],[x+.005,y-.002,z+.005]],.0014);
  }
  for(const [u,v] of [[.26,.175],[.73,.24]]){
   const pocket=(s,t)=>{
    const [x,y,z]=front(u+.19*(s-.5),v+.21*(t-.5));
    return [x,y,z+.007+.018*Math.sin(Math.PI*s)*Math.sin(Math.PI*t)];
   };
   surface(spine,dark,pocket,18,16);
   strip(spine,hide,sample(pocket,.93),.0041);
   const [x,y,z]=pocket(.5,.71);ball(spine,brass,x,y,z+.006,.0062,.0062,.004);
  }
  for(const v of [.078,.962])strip(spine,dark,sample(front,v),.0039);
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const high=a.s>0?1:.60;
   const clamshell=(u,v)=>{
    const q=2*u-1,t=q*2.02,r=b.arm*1.45+.024+.017*Math.sin(Math.PI*v);
    return [r*Math.sin(t)+a.s*.018*high,(.060-.149*v-.035*q*q)*L,(.085+.027*Math.sin(Math.PI*v))*Math.cos(t)];
   };
   surface(a.arm,hide,clamshell,40,18);
   const leaf=(u,v,j)=>{
    const step=j/16,q=2*u-1,t=(step-.5)*3.9;
    const a0=t+q*(.133+.076*Math.sin(Math.PI*v))*(1-v)**.47;
    const [x,y,z]=clamshell(.5+a0/4.15,.11+.85*Math.min(v,.93));
    const root=.015+.011*Math.sin(Math.PI*step),reach=.027*Math.sin(j*2.39996)+.012*Math.cos(j*3.8);
    const lift=.010*Math.sin(Math.PI*v)+.012*v**2;
    return [x+(root+lift)*Math.sin(t)+a.s*.020*v*v,(y+.027*(1-v)**2-(.028+.046*high+reach)*v**3)*L,
     z+(root+lift)*Math.cos(t)];
   };
   for(let j=0;j<=16;j++){
    const blade=(u,v)=>leaf(u,v,j);
    surface(a.arm,j%3===0?moss:wax,blade,7,16);
    strip(a.arm,j%2?hide:bone,across(blade,.52,16),.00135);
   }
   for(const v of [.13,.30,.51]){
    strip(a.arm,dark,sample((u,t)=>{
     const [x,y,z]=clamshell(u,t);
     return [x*1.23,y+.004,z*1.235];
    },v),.0031);
   }
   const [x,y,z]=clamshell(.59,.25);ball(a.arm,brass,x,y,z+.027,.0083,.0076,.0035);
  }
 }
 if(slot==='pants'){
  loft(spine,dark,[row(-.072*L,b.hip+.033,.122),row(-.025*L,b.hip+.034,.125),row(.017*L,b.waist+.045,.111)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,hide,fit(l.thigh,.014,.016));
   loft(l.lower,hide,kit.boots==='mire-stalker-boots-0'?
    [row(-.404*L,.038,.042),row(-.307*L,.045,.050),row(-.214*L,.050,.057),row(-.142*L,.055,.062),row(.020*L,b.leg*.56,.064,.01)]:fit(l.shin,.009,.011));
   const quilt=(u,v)=>{
    const q=2*u-1,t=q*.85+.48*s,rx=b.leg*.91+.023+.007*Math.sin(v*Math.PI);
    const buckle=.006*Math.cos(t*14+v*4)*Math.sin(v*Math.PI);
    return [(rx+buckle)*Math.sin(t),(-.340+.335*v+.028*q*q*v)*L,.026+(.094+.028*v+buckle)*Math.cos(t)];
   };
   surface(l.upper,wax,quilt,30,21);
   for(const u of [.04,.23,.46,.69,.93])strip(l.upper,u===.04||u===.93?dark:hide,across(quilt,u),u===.04||u===.93?.0036:.00195);
   for(const v of [.06,.34,.69,.944])strip(l.upper,moss,sample(quilt,v),.0017);
   const knee=(u,v)=>{
    const a=(2*u-1)*1.36,r=.055+.016*Math.sin(Math.PI*v);
    return [r*Math.sin(a),(.025-.122*v)*L,.012+(r+.020)*Math.cos(a)];
   };
   surface(l.lower,dark,knee,28,18);
   for(const v of [.12,.87])strip(l.lower,wax,sample(knee,v),.0025);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,hide,fit(a.forearm.slice(0,-1),.010,.012));
   const binding=(u,v)=>{
    const t=(2*u-1)*1.56,r=b.arm*.57+.017*v;
    const swell=.005*Math.sin(Math.PI*v);
    return [r*Math.sin(t),(-.199+.147*v+.017*Math.cos(t))*L,.010+(.035+.023*v+swell)*Math.cos(t)];
   };
   surface(a.fore,dark,binding,25,21);
   for(const v of [.075,.34,.68,.94])strip(a.fore,wax,sample(binding,v),.0026);
   for(let j=0;j<3;j++){
    const panel=(u,v)=>{
     const t=(2*u-1)*.18+.38*(j-1);
     const [x,y,z]=binding(.5+t,.23+.59*v);
     return [x,y,z+.008+.005*Math.sin(Math.PI*u)];
    };
    surface(a.fore,hide,panel,12,16);
    strip(a.fore,moss,across(panel,.5),.0016);
   }
   const knuckle=(u,v)=>{
    const q=2*u-1;
    return [q*(.034-.010*v),(-.037-.044*v+.011*a.s*q*v)*L,.020+.010*(1-q*q)];
   };
   surface(a.hand,dark,knuckle,26,14);
   for(const v of [.12,.85])strip(a.hand,wax,sample(knuckle,v),.0020);
  }
 }
 if(slot==='robe'){
  loft(spine,hide,fit(trunk.slice(0,-1),.024,.024));
  const wrap=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a),r=b.waist+.041+.057*Math.sin(v*2.1);
   const gather=.007*Math.sin(12*a+v*6)*Math.sin(Math.PI*v);
   return [(r+gather)*Math.sin(a),(-.065+.412*v-.046*c**4*Math.max(0,c)*v**3)*L,.018+(.162+gather)*c];
  };
  surface(spine,wax,wrap,63,28);
  surface(spine,hide,collar,43,17);
  strip(spine,moss,sample(collar,.13,42),.0027);
  for(const v of [.10,.90,.963])strip(spine,v>.92?dark:moss,sample(wrap,v,51),v>.92?.0049:.00245);
  for(const at of [.41,.60]){
   const seam=(u,v)=>{const [x,y,z]=wrap(at+.06*v+.022*(u-.5),v);return [x,y,z+.013];};
   surface(spine,hide,seam,8,26);
   strip(spine,moss,across(seam,.46),.00175);
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,hide,fit(l.thigh,.013,.015));
   loft(l.lower,hide,fit(l.shin,.008,.009));
   for(const back of [true,false]){
    const drape=follow(l.upper,s,back),zSign=back?-1:1;
    const skirt=(u,v)=>{
     const q=2*u-1,a=.76*s+q*(.81+.18*v),flap=.009*Math.sin(15*a+5*v)*Math.sin(Math.PI*v);
     const scallop=.018*(1.-Math.cos(4*Math.PI*u))*v**6;
     const hem=(back?.57:.405)+.042*q*s;
     return [(.129+.056*v+flap)*Math.sin(a)+s*.019*v,(.050-hem*v+scallop)*L,zSign*(.158+.052*v+flap)*Math.cos(a)];
    };
    surface(drape,back?moss:wax,skirt,46,26);
    for(const v of [.156,.855,.971])strip(drape,back?hide:dark,sample(skirt,v),v>.93?.0034:.0025);
    for(let i=0;i<5;i++)strip(drape,hide,across(skirt,.09+.205*i),.0019);
   }
  }
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,sole,[row(-.071,.058,.112,.052),row(-.062,.061,.114,.052),row(-.049,.058,.108,.052)]);
   loft(l.foot,dark,[row(-.054,.057,.109,.052),row(-.026,.054,.097,.052),row(.017,.045,.076,.030),row(.043,.040,.050,.005)]);
   loft(l.lower,hide,[row(-.397*L,.047,.054,.002),row(-.344*L,.049,.057,.003),row(-.280*L,.054,.061,.002),row(-.202*L,.062,.069,.004),row(-.135*L,.067,.076,.005)]);
   const gaiter=(u,v)=>{
    const a=(u-.5)*Math.PI*2,s=Math.sin(a),c=Math.cos(a),flutes=.004*Math.cos(8*a)*Math.sin(Math.PI*v);
    return [(.051+.022*v+flutes)*s,(-.357+.232*v+.031*v**3*c)*L,
     .005+(.054+.027*v+flutes)*c];
   };
   surface(l.lower,wax,gaiter,43,22);
   for(const v of [.05,.16,.84,.963])strip(l.lower,v>.9?moss:dark,sample(gaiter,v,36),v>.9?.0037:.0044);
   for(const u of [.38,.62])strip(l.lower,hide,across(gaiter,u),.0034);
   for(const v of [.14,.83]){
    const [x,y,z]=gaiter(.616,v);
    strip(l.lower,brass,[[x-.010,y-.009,z+.005],[x+.010,y-.009,z+.005],[x+.010,y+.009,z+.005],[x-.010,y+.009,z+.005],[x-.010,y-.009,z+.005]],.0023);
   }
   for(let i=0;i<5;i++){
    const z=-.033+i*.042,w=.046+.007*Math.sin(i*.64);
    for(const s of [-1,1])strip(l.foot,sole,[[s*w,-.062,z-.009],[s*(w+.009),-.066,z],[s*w,-.062,z+.012]],.0048);
   }
  }
 }
}
