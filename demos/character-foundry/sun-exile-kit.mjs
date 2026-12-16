import {finish} from './garment-finish.mjs';

export function fitSunExile(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const linen=finish(0x6a3e31,'cloth'),heated=finish(0x88522f,'hide'),dark=material(0x694628,.57,.44);
 const bronze=finish(0xa77c4b,'steel'),bright=material(0xc2a16d,.48,.47),cord=material(0x533521,.87);
 const scale=(p,fn,i)=>{
  surface(p,i%3===0?dark:bronze,fn,12,8);
  strip(p,bright,Array.from({length:9},(_,k)=>fn(k/8,.93)),.00155);
  const [x,y,z]=fn(.5,.15);ball(p,cord,x,y,z+.002,.003,.003,.0017);
 };
 if(slot==='body'){
  loft(spine,linen,fit(trunk.slice(0,-1),.017,.019));
  for(const a of arms){
   const sleeve=fit(a.bicep.slice(1,-1),.016,.015);
   sleeve[0]=row(-.194*L,b.arm*.97,.055,.002);
   loft(a.arm,linen,sleeve);
   loft(a.arm,heated,[row(-.201*L,b.arm*.96,.056,.003),row(-.184*L,b.arm*.99,.057,.003)]);
   loft(a.arm,linen,[row(-.202*L,b.arm*.78,.043,.003),row(-.201*L,b.arm*.96,.056,.003)]);
  }
  const radius=(v)=>b.waist+.045+.042*Math.sin(v*Math.PI*.71);
  const shell=(u,v)=>{
   const q=2*u-1,ang=q*1.53;
   return [radius(v)*Math.sin(ang),(-.041+.374*v+.016*q)*L,.027+(.141+.015*Math.sin(v*Math.PI))*Math.cos(ang)];
  };
  surface(spine,heated,shell,44,20);
  for(let r=0;r<5;r++)for(let c=0;c<6;c++){
   const x=.050+c*.147+(r%2?.025:0);
   const plate=(u,v)=>{
    const trim=u-.5;
    const U=x+u*.137,V=.10+r*.151+.175*(1-v)+.017*Math.sin(u*Math.PI)*v;
    const [xx,y,z]=shell(U,V);
    return [xx,y-.019*v*trim*trim,z+.005+.008*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   scale(spine,plate,r+c);
  }
  const diagonal=(u,v)=>{
   const [x,y,z]=shell(.12+.69*v+(u-.5)*.12,.14+.74*v);
   return [x,y,z+.017+.006*Math.sin(u*Math.PI)];
  };
  surface(spine,linen,diagonal,15,32);
  for(const a of [.07,.93])strip(spine,bright,Array.from({length:21},(_,j)=>diagonal(a,j/20)),.0022);
  loft(spine,heated,[row(-.046*L,b.hip+.034,.129),row(-.024*L,b.hip+.036,.134),row(.017*L,b.waist+.048,.137)]);
 }else if(slot==='shoulders'){
  for(const a of arms){
   loft(a.arm,linen,[row(-.097*L,b.arm*1.15,.056),row(-.029*L,b.arm*1.28,.072),row(.057*L,b.arm*.96,.054)]);
   for(let r=0;r<(a.s>0?4:2);r++){
    const fn=(u,v)=>{
     const q=2*u-1,g=q*(1.62-r*.16),rx=b.arm*(1.47-r*.096);
     const y=(.101-.036*r-.065*v-.023*q*q)*L;
     return [a.s*(.020+r*.005)+rx*Math.sin(g),y,(.078-.008*r)*Math.cos(g)+.009*Math.sin(Math.PI*v)];
    };
    scale(a.arm,fn,r);
   }
   strip(a.arm,cord,[[a.s*.054,-.019*L,.033],[a.s*.064,-.084*L,.054],[a.s*.054,-.115*L,.039]],.003);
  }
 }else if(slot==='pants'){
  const darkLinen=finish(0x573929,'cloth'),lightLinen=finish(0x9b6744,'cloth'),binding=finish(0x654339,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.upper,darkLinen,fit(l.thigh,.009,.011));loft(l.lower,darkLinen,fit(l.shin,.008,.008));
   const fold=(u,v)=>{
    const q=2*u-1,a=q*1.19+side*.27;
    const wr=.0055*Math.cos(11*a-6*v)*Math.sin(Math.PI*v);
    const r=(b.leg+.040)*(1-.44*v);
    return [(r+wr)*Math.sin(a),(.030-.347*v-.038*v*v*(.5+.5*q*side))*L,.017+(.120-.030*v+wr)*Math.cos(a)];
   };
   surface(l.upper,lightLinen,fold,31,21);
   for(const u of [.05,.91])strip(l.upper,binding,Array.from({length:18},(_,j)=>fold(u,j/17)),.0034);
   strip(l.upper,cord,Array.from({length:18},(_,j)=>fold(j/17,.925)),.0042);
   for(let n=0;n<5;n++)loft(l.lower,n%2?lightLinen:binding,[
    row((-.357+.023*n)*L,.045+.0041*n,.051+.004*n),row((-.340+.023*n)*L,.047+.0041*n,.053+.004*n)
   ]);
  }
 }else if(slot==='robe'){
  const warmLinen=finish(0x973f2e,'cloth'),boneLinen=finish(0xa6764c,'cloth'),binding=finish(0x6f4632,'hide');
  loft(spine,warmLinen,fit(trunk.slice(0,-1),.024,.024));
  for(const a of arms){
   loft(a.arm,warmLinen,fit(a.bicep.slice(1,-1),.014,.014));
   loft(a.arm,binding,[row(-.202*L,b.arm*.96,.053),row(-.177*L,b.arm*.99,.057)]);
  }
  const front=(u,v)=>{
   const q=2*u-1,a=q*1.46,r=b.waist+.044+.038*Math.sin(v*Math.PI*.69);
   const crease=.004*Math.sin(a*15+v*8)*Math.sin(v*Math.PI);
   return [(r+crease)*Math.sin(a),(-.054+.407*v-.030*v*q*q)*L,.027+(.146+crease)*Math.cos(a)];
  };
  surface(spine,warmLinen,front,38,22);
  const wrapping=(u,v)=>{
   const [x,y,z]=front(.17+v*.68+(u-.5)*.165,.07+.84*v);
   return [x,y,z+.014+.007*Math.sin(u*Math.PI)];
  };
  surface(spine,boneLinen,wrapping,18,26);
  for(const u of [.05,.94])strip(spine,binding,Array.from({length:19},(_,j)=>wrapping(u,j/18)),.0027);
  loft(spine,binding,[row(-.059*L,b.hip+.053,.160),row(-.030*L,b.hip+.054,.177),row(.009*L,b.waist+.065,.174),row(.029*L,b.waist+.050,.165)]);
  const clasp=ball(spine,bright,.087,-.024*L,.162,.015,.018,.005);
  clasp.rotation.z=.16;
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.upper,linen,fit(l.thigh,.008,.010));loft(l.lower,linen,fit(l.shin,.007,.007));
   const tail=(u,v,back=false)=>{
    const q=2*u-1,a=q*(.99+.09*v)+side*.31;
    const crease=.007*Math.sin(9*a-4*v)*Math.sin(Math.PI*v);
    return [(.111+.063*v+crease)*Math.sin(a),(.042-.460*v+.047*v*v*q*side)*L,(back?-1:1)*(.127+.036*v+crease)*Math.cos(a)];
   };
   for(const back of [false,true]){
    const panel=follow(l.upper,side,back);
    surface(panel,back?linen:warmLinen,(u,v)=>tail(u,v,back),39,20);
    for(const v of [.78,.94])strip(panel,v>.9?bright:boneLinen,Array.from({length:21},(_,j)=>tail(j/20,v,back)),.0033);
   }
  }
 }else if(slot==='boots'){
  const sole=material(0x4a3026,.87),suede=finish(0x794932,'hide'),wrap=finish(0x815d3b,'cloth');
  for(const l of legs){
   loft(l.foot,sole,[row(-.071,.051,.107,.052),row(-.058,.056,.109,.052),row(-.050,.053,.106,.057)]);
   loft(l.foot,suede,[row(-.055,.056,.109,.050),row(-.025,.049,.101,.054),row(.014,.042,.068,.028),row(.054,.039,.047,.005)]);
   loft(l.lower,suede,[row(-.394*L,.041,.049,.005),row(-.315*L,.051,.062,.002),row(-.190*L,.060,.072,.003),row(-.133*L,.069,.079,.003)]);
   for(let i=0;i<6;i++){
    const y=(-.378+.042*i)*L,z=.052+.0052*i;
    strip(l.lower,i%2?wrap:heated,[[-.047-i*.002,y+.006,z*.61],[0,y+.017,z+.009],[.047+i*.002,y+.022,z*.62]],.0050);
   }
   const ankleTabs=[
    [[-.041,.015,.084],[0,.020,.088],[.041,.015,.082]],
    [[-.042,-.005,.107],[0,.001,.115],[.042,-.007,.105]],
    [[-.042,-.024,.130],[0,-.010,.144],[.042,-.021,.132]]
   ];
   for(const [i,pts] of ankleTabs.entries())strip(l.foot,i===1?bright:heated,pts,.0043);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,linen,fit(a.forearm.slice(0,-1),.007,.009));
   loft(a.fore,heated,[row(-.220*L,b.arm*.56,.033),row(-.177*L,b.arm*.72,.042),row(-.095*L,b.arm*.92,.054),row(-.045*L,b.arm*.91,.051)]);
   for(let r=0;r<3;r++){
    const fn=(u,v)=>{
     const q=u*2-1,a=q*1.52;
     return [(b.arm*(.80-r*.11)+.012)*Math.sin(a),(-.052-r*.060-.082*v+.014*v*(1-q*q))*L,(.057-.008*r)*Math.cos(a)+.0055*Math.sin(v*Math.PI)];
    };
    scale(a.fore,fn,r);
   }
   for(let j=0;j<4;j++)strip(a.fore,cord,[[.026,(-.131-.017*j)*L,.037],[-.019,(-.145-.017*j)*L,.042]],.0022);
  }
 }
}
