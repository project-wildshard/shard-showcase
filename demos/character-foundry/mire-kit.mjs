import {finish} from './garment-finish.mjs';

// Wetland field equipment: sewn waxed hide, free-ended reeds with woven
// crossings, and continuous ankle/buckled gaiter geometry on the common rig.
export function fitMire(slot,{spine,b,L,trunk,arms,legs},{loft,row,fit,surface,strip,ball,material}){
 const hide=finish(0x3f4434,'hide'),wax=finish(0x66694a,'linen'),moss=finish(0x6b7048,'linen'),dark=finish(0x30382e,'hide');
 const brass=material(0x887550,.52,.48),bone=material(0xb5aa79,.81),sole=material(0x282c26,.94);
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
    const root=.015+.011*Math.sin(Math.PI*step);
    const lift=.010*Math.sin(Math.PI*v)+.012*v**2;
    return [x+(root+lift)*Math.sin(t)+a.s*.020*v*v,(y+.027*(1-v)**2-(.028+.046*high)*v**3)*L,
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
