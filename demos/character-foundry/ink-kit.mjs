import * as T from 'three';
import {finish} from './garment-finish.mjs';

export function fitInk(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material}=draw;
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
