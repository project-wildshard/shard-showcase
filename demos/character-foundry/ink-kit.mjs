import * as T from 'three';
import {finish} from './garment-finish.mjs';

export function fitInk(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs,kit}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const drill=finish(0x585b4c,'linen'),canvas=finish(0x807f67,'linen'),ink=finish(0x33444b,'linen');
 const trim=finish(0x39362f,'hide'),suede=finish(0x716249,'hide'),copper=material(0xb39763,.55,.35);
 const paper=material(0xd1ba87,.92),rubber=material(0x342f2b,.92);
 const across=(shape,v,n=23)=>Array.from({length:n},(_,k)=>shape(k/(n-1),v));
 function pouch(parent,x,y,z,wide,tall,yaw=0){
  const item=new T.Group();item.position.set(x,y,z);item.rotation.y=yaw;parent.add(item);
  loft(item,suede,[row(-.87*tall,wide*.77,.020,.019),row(-.73*tall,wide,.028,.019),
   row(-.13*tall,wide,.031,.023),row(.11*tall,wide*.91,.024,.020)]);
  const front=(u,v)=>{
   const q=2*u-1;
   return [q*wide*(.79+.16*Math.sin(Math.PI*v)),(-.78+.82*v)*tall,.027+.025*Math.sqrt(Math.max(0,1-q*q))];
  };
  for(const v of [.06,.89])strip(item,trim,across(front,v),.0026);
  const flap=(u,v)=>{const q=2*u-1;return [q*wide*(.94-.09*v),(.135-.57*v-.11*q*q)*tall,.046+.010*Math.cos(q*1.35)];};
  surface(item,trim,flap,24,15);
  for(const v of [.15,.92])strip(item,canvas,across(flap,v),.0018);
  for(const u of [.075,.92]){
   strip(item,trim,Array.from({length:17},(_,j)=>front(u,j/16)),.0019);
  }
  ball(item,copper,0,-.32*tall,.059,.0056,.0056,.004);
  return item;
 }
 function chartCase(parent,x,y,z,lean){
  const pack=new T.Group();pack.position.set(x,y,z);pack.rotation.z=lean;parent.add(pack);
  loft(pack,suede,[row(-.115,.025,.024),row(-.103,.030,.028),row(.058,.030,.028),row(.086,.027,.027)]);
  for(const h of [-.091,.050,.080])loft(pack,trim,[row(h-.007,.032,.030),row(h+.007,.032,.030)]);
  loft(pack,paper,[row(.072,.026,.025),row(.109,.025,.024),row(.119,.019,.020)]);
  const cap=(u,v)=>{
   const a=(u-.5)*Math.PI*2,rad=.018+.0022*Math.sin(10*a)+.004*v;
   return [rad*Math.sin(a),.119-.013*v,rad*Math.cos(a)];
  };
  surface(pack,paper,cap,36,10);
  const b=ball(pack,copper,-.026,.055,.018,.006,.009,.004);b.rotation.z=.31;
  return pack;
 }
 if(slot==='body'){
  loft(spine,drill,fit(trunk.slice(0,-1),.022,.022));
  const vest=(u,v)=>{
   const q=2*u-1,a=q*1.58,fold=.005*Math.cos(17*a+6*v)*Math.sin(Math.PI*v);
   const width=b.waist+.043+.047*Math.sin(v*Math.PI*.67);
   const dip=.049*Math.max(0,1-Math.abs(q)*2.)*v*v;
   return [(width+fold)*Math.sin(a),(-.071+.403*v-dip+.029*q*q*v)*L,.016+(.152+fold)*Math.cos(a)];
  };
  surface(spine,canvas,vest,47,26);
  for(const v of [.028,.964])strip(spine,trim,across(vest,v),.0029);
  const slit=(u,v)=>{
   const [x,y,z]=vest(.5+(u-.5)*.105,v*.81+.032);
   return [x,y,z+.007+.005*Math.sin(Math.PI*u)];
  };
  surface(spine,ink,slit,14,24);
  for(const h of [.14,.26,.39,.54,.67,.80]){
   const [x,y,z]=slit(.54,h);ball(spine,copper,x,y,z+.005,.0048,.0057,.0037);
  }
  for(const s of [-1,1]){
   const [x,y,z]=vest(.50+s*.27,.31);
   pouch(spine,x,y+.019*L,z+.018,.043,.068,s*.20);
   const [a,k,c]=vest(.50+s*.22,.72);
   pouch(spine,a,k+.018*L,c+.016,.034,.053,s*.17);
  }
  const harness=(u,v)=>{
   const [x,y,z]=vest(.25+.56*v+(u-.5)*.095,.13+.84*v);
   return [x,y,z+.021+.006*Math.sin(Math.PI*u)];
  };
  surface(spine,trim,harness,15,24);
  for(const u of [.12,.92])strip(spine,copper,Array.from({length:21},(_,j)=>harness(u,j/20)),.0016);
  const [bx,by,bz]=harness(.5,.61);
  for(const q of [-1,1]){
   strip(spine,copper,[[bx+q*.014,by-.019,bz+.005],[bx+q*.020,by+.014,bz+.006]],.0027);
   strip(spine,copper,[[bx-.014,by+q*.018,bz+.006],[bx+.019,by+q*.018,bz+.005]],.0027);
  }
 }else if(slot==='shoulders'){
  const harness=(u,v)=>{
   const q=2*u-1,a=.64+(v-.5)*Math.PI*1.21,d=.026*Math.sin(Math.PI*v);
   return [(b.shoulder*.63+.034*Math.sin(Math.PI*v)+q*.021),(.231+.110*Math.sin(Math.PI*v)+.016*q*q)*L,
    (.142+d)*Math.cos(a)];
  };
  surface(spine,trim,harness,19,27);
  for(const u of [.13,.88])strip(spine,canvas,Array.from({length:22},(_,j)=>harness(u,j/21)),.0021);
  const a=arms[0],pad=(u,v)=>{
   const q=2*u-1,t=q*1.62;
   return [a.s*.014+(b.arm*1.38+.017*Math.sin(Math.PI*v))*Math.sin(t),(.092-.142*v-.033*q*q)*L,.081*Math.cos(t)+.006*v];
  };
  surface(a.arm,suede,pad,34,21);
  for(const v of [.06,.938])strip(a.arm,trim,across(pad,v),.0042);
  const [x,y,z]=pad(.56,.57);ball(a.arm,copper,x,y,z+.005,.008,.011,.004);
  chartCase(spine,-.134,.242*L,-.107,-.48);chartCase(spine,-.080,.204*L,-.142,-.48);
 }else if(slot==='pants'){
  const twill=finish(0x535945,'linen'),patch=finish(0x696b52,'linen');
  loft(spine,trim,[row(-.057*L,b.hip+.029,.116),row(-.021*L,b.hip+.033,.122),row(.014*L,b.waist+.045,.120)]);
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.upper,twill,fit(l.thigh,.015,.017));
   loft(l.lower,twill,kit?.boots==='ink-cartographer-boots-0'?[
    row(-.397*L,.039,.045,.003),row(-.325*L,.043,.051,.002),row(-.259*L,.050,.060),
    row(-.165*L,.058,.072),row(.012*L,b.leg*.57,.064,.013)
   ]:fit(l.shin,.008,.010));
   const seat=(u,v)=>{
    const q=2*u-1,a=side*.66+q*(.51+.16*v),r=b.leg*(.80+.35*v)+.016;
    return [r*Math.sin(a),(-.325+.361*v-.023*q*q)*L,.016+(.094+.038*v)*Math.cos(a)];
   };
   surface(l.upper,patch,seat,37,21);
   for(const u of [.07,.91])strip(l.upper,trim,Array.from({length:21},(_,j)=>seat(u,j/20)),.0019);
   for(const v of [.079,.92])strip(l.upper,canvas,across(seat,v),.0018);
   const [x,y,z]=seat(.48,.51);pouch(l.upper,x,y+.055*L,z+.009,.035,.068,side*.32);
   const knee=(u,v)=>{
    const q=2*u-1,t=q*1.2;
    return [(.048+.013*Math.sin(Math.PI*v))*Math.sin(t),(.042-.130*v-.018*q*q)*L,.020+(.067+.013*Math.sin(Math.PI*v))*Math.cos(t)];
   };
   surface(l.lower,suede,knee,32,19);
   for(const v of [.08,.915])strip(l.lower,canvas,across(knee,v),.0018);
  }
 }else if(slot==='robe'){
  const waxed=finish(0x374c53,'linen'),lapis=finish(0x516269,'linen'),lining=finish(0x634e42,'linen');
  loft(spine,waxed,fit(trunk.slice(0,-1),.021,.022));
  const wrap=(u,v)=>{
   const q=2*u-1,a=q*1.56,r=b.waist+.038+.045*Math.sin(v*2.22),wave=.0045*Math.cos(a*14+v*6)*Math.sin(v*Math.PI);
   return [(r+wave)*Math.sin(a),(-.075+.421*v-.043*q*q*v)*L,.019+(.154+wave)*Math.cos(a)];
  };
  surface(spine,waxed,wrap,47,26);
  for(const side of [-1,1]){
   const placket=(u,v)=>{
    const [x,y,z]=wrap(.5+side*(.042+.287*v)+(u-.5)*(.095+.025*v),.27+.71*v);
    return [x,y,z+.013+.006*Math.sin(Math.PI*u)];
   };
   surface(spine,lapis,placket,18,22);
   for(const u of [.12,.91])strip(spine,trim,Array.from({length:24},(_,i)=>placket(u,i/23)),.0021);
   const a=arms.find(k=>k.s===side);
   loft(a.fore,trim,[row(-.219*L,b.arm*.62,.037),row(-.181*L,b.arm*.78,.044)]);
  }
  const collar=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a),fr=Math.max(0,c),r=.066+.056*v;
   return [r*Math.sin(a),(.378-.068*v-.057*fr*v)*L,.016+(.056+.069*v)*c];
  };
  surface(spine,lapis,collar,46,16);strip(spine,lining,across(collar,.095,36),.0026);
  for(const k of [.17,.29,.42,.54,.67]){
   const [x,y,z]=wrap(.506,k);ball(spine,copper,x,y,z+.009,.0062,.0062,.0037);
  }
  const carrier=(u,v)=>{
   const [x,y,z]=wrap(.26+.54*v+(u-.5)*.123,.13+.77*v);
   return [x,y,z+.022+.005*Math.sin(Math.PI*u)];
  };
  surface(spine,trim,carrier,14,20);
  for(const u of [.11,.92])strip(spine,canvas,Array.from({length:23},(_,i)=>carrier(u,i/22)),.0018);
  chartCase(spine,-.122,.120*L,-.108,-.53);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,waxed,fit(l.thigh,.012,.014));loft(l.lower,waxed,fit(l.shin,.008,.011));
   for(const back of [false,true]){
    const drape=follow(l.upper,s,back);
    const tail=(u,v)=>{
     const q=2*u-1,a=s*(back?.66:.73)+q*(.86+.21*v),ruff=.008*Math.cos(11*a+5*v)*Math.sin(Math.PI*v);
     const radius=.118+.042*v+ruff;
     const hem=.079*(q*s-.24)*v**3;
     return [radius*Math.sin(a)+s*.016*v,(.057-.462*v+hem)*L,(back?-1:1)*(.147+.037*v+ruff)*Math.cos(a)];
    };
    surface(drape,back?ink:waxed,tail,44,26);
    for(const v of [.88,.965])strip(drape,v>.93?lining:lapis,across(tail,v),v>.93?.0037:.0045);
    if(!back){
     const [x,y,z]=tail(.65,.31);pouch(drape,x,y+.022*L,z+.013,.035,.063,s*.13);
    }
   }
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,suede,fit(a.forearm.slice(0,-1),.013,.013));
   const wrap=(u,v)=>{
    const q=2*u-1,a=q*1.60,r=b.arm*.62+.022*v;
    return [r*Math.sin(a),(-.218+.134*v+.014*q*q*v)*L,.009+(.042+.021*v)*Math.cos(a)];
   };
   surface(a.fore,trim,wrap,33,20);
   for(const v of [.11,.62,.912])strip(a.fore,canvas,across(wrap,v),.00245);
   const tool=(u,v)=>{
    const q=2*u-1,w=.013+.006*Math.sin(Math.PI*v);
    return [a.s*.012+w*q,(-.207+.096*v)*L,.064+.008*Math.sin(Math.PI*u)];
   };
   surface(a.fore,suede,tool,20,14);
   const [x,y,z]=tool(.52,.82);ball(a.fore,copper,x,y,z+.005,.0055,.0079,.0032);
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.031-.011*v),(-.038-.041*v+.007*a.s*q)*L,.022+.007*(1-q*q)];
   };
   surface(a.hand,trim,hand,22,12);strip(a.hand,suede,across(hand,.88),.00185);
  }
 }else if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,rubber,[row(-.071,.053,.108,.054),row(-.058,.055,.109,.053),row(-.048,.055,.107,.053)]);
   loft(l.foot,suede,[row(-.057,.053,.110,.053),row(-.029,.052,.100,.051),row(.013,.045,.077,.031),row(.046,.039,.051,.008)]);
   loft(l.lower,suede,[row(-.394*L,.044,.052,.003),row(-.333*L,.046,.057,.003),row(-.251*L,.055,.067,.004),row(-.197*L,.063,.072)]);
   loft(l.lower,trim,[row(-.224*L,.060,.071),row(-.188*L,.066,.075),row(-.175*L,.066,.074)]);
   const toe=(u,v)=>{
    const q=2*u-1,a=q*1.16;
    return [(.052-.013*v)*Math.sin(a),-.040+.058*v+.008*Math.cos(q*Math.PI*.5),.052+(.114-.066*v)*Math.cos(a)];
   };
   surface(l.foot,trim,toe,28,17);
   strip(l.foot,suede,across(toe,.94),.0024);
   for(let j=0;j<4;j++){
    const p=.23+.168*j;
    const [x,y,z]=toe(.5,p);
    strip(l.foot,canvas,[[x-.028,y-.006,z-.006],[x,y+.005,z+.005],[x+.028,y-.006,z-.006]],.0018);
   }
   for(const s of [-1,1])strip(l.lower,trim,[[s*.030,-.367*L,.033],[s*.039,-.296*L,.043],[s*.045,-.201*L,.050]],.00245);
  }
 }
}
