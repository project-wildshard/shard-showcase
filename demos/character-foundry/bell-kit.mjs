import * as T from 'three';
import {finish} from './garment-finish.mjs';

export function fitBell(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material}=draw;
 const leather=finish(0x4b3931,'hide'),linen=finish(0x544642,'linen'),verdigris=finish(0x4b695c,'hide'),trim=finish(0x9d744a,'steel');
 const bronze=finish(0xa18253,'steel'),rim=material(0xcda977,.38,.58),iron=material(0x332c29,.62,.55);
 const ring=(p,m,x,y,z,r,thick,tilt=0)=>{
  const loop=new T.Mesh(new T.TorusGeometry(r,thick,7,20),m);
  loop.position.set(x,y,z);loop.rotation.z=tilt;loop.castShadow=true;p.add(loop);return loop;
 };
 const casting=(p,s,x,y,z,angle)=>{
  const bell=new T.Group();bell.position.set(x,y,z);bell.rotation.z=angle;p.add(bell);
  loft(bell,bronze,[row(-s*.042,s*.033,s*.029),row(-s*.030,s*.038,s*.034),row(-s*.010,s*.028,s*.024),row(s*.015,s*.024,s*.022),row(s*.038,s*.013,s*.012)]);
  loft(bell,rim,[row(-s*.040,s*.035,s*.031),row(-s*.033,s*.039,s*.034),row(-s*.027,s*.039,s*.034)]);
  loft(bell,iron,[row(-s*.037,s*.032,s*.028),row(-s*.019,s*.023,s*.021)]);
  ball(bell,iron,0,-s*.041,0,s*.008,s*.014,s*.008);
  for(const h of [-.008,.018])loft(bell,trim,[row(h*s,s*(h<0?.029:.023),s*(h<0?.026:.021)),row((h+.005)*s,s*(h<0?.028:.022),s*(h<0?.025:.020))]);
  ring(bell,rim,0,s*.046,0,s*.010,s*.0027,0);
 };
 if(slot==='body'){
  loft(spine,linen,fit(trunk.slice(0,-1),.019,.019));
  const carrier=(u,v)=>{
   const q=2*u-1,a=q*1.37;
   return [(b.waist+.036+.049*Math.sin(v*2.11))*Math.sin(a),(-.065+.379*v-.030*q*q*v+.013*(1-v*v)*q*q)*L,.013+(.150+.013*Math.sin(v*Math.PI))*Math.cos(a)];
  };
  surface(spine,leather,carrier,44,25);
  for(let k=0;k<5;k++){
   const panel=(u,v)=>{
    const h=.095+k*.157+.100*v;
    const [x,y,z]=carrier(.070+.86*u,h);
    const ridge=.005*Math.sin(Math.PI*v)*Math.sin(u*Math.PI);
    return [x,y+.005*Math.cos((2*u-1)*3.2),z+.007+ridge];
   };
   surface(spine,k%2?verdigris:leather,panel,36,8);
   strip(spine,trim,Array.from({length:24},(_,i)=>panel(i/23,.10)),.0022);
   for(let i=0;i<8;i++){
    const [x,y,z]=panel(.10+.113*i,.65);
    ball(spine,bronze,x,y,z+.002,.0035,.0035,.0024);
   }
  }
  // Paired interlinked half-rows at the belt and collar are modeled, not
  // stamped into the leather. Keep mesh count constant with instancing.
  const links=new T.InstancedMesh(new T.TorusGeometry(.0062,.00145,6,13),trim,90);
  const mark=new T.Object3D();let index=0;
  for(const h of [.12,.73,.80,.865,.921]){
   for(let i=0;i<18;i++){
    const u=.082+.836*i/17, [x,y,z]=carrier(u,h+.008*(i%2));
    mark.position.set(x,y+.011,z+.011);
    mark.rotation.set((i%2?.55:-.52),1.1*(u-.5),i%2?.21:-.21);
    mark.updateMatrix();links.setMatrixAt(index++,mark.matrix);
   }
  }
  links.computeBoundingSphere();links.castShadow=true;spine.add(links);
  for(const side of [-1,1]){
   const strap=(u,v)=>{
    const [x,y,z]=carrier(.50+side*(-.27+.57*v)+(u-.5)*.134,.18+.77*v);
    return [x,y,z+.019+.004*Math.sin(Math.PI*u)];
   };
   surface(spine,leather,strap,16,24);
   strip(spine,rim,Array.from({length:21},(_,i)=>strap(.09,i/20)),.0017);
  }
  ring(spine,rim,.033,.162*L,.197,.021,.0033,0);
  casting(spine,.48,.033,.135*L,.199,-.15);
 }else if(slot==='shoulders'){
  for(const a of arms){
   const cover=(u,v)=>{
    const q=2*u-1,t=q*1.95,r=b.arm*(1.46+.45*Math.sin(v*Math.PI));
    return [a.s*.019+r*Math.sin(t),(.098-.140*v-.057*q*q+.017*a.s*q*v)*L,(.079+.019*Math.sin(Math.PI*v))*Math.cos(t)+.011*Math.sin(Math.PI*v)];
   };
   surface(a.arm,verdigris,cover,38,18);
   const raised=(u,v)=>{const [x,y,z]=cover(u,v);return [x,y,z+.005];};
   for(const v of [.09,.47,.945])strip(a.arm,v>.9?leather:rim,Array.from({length:27},(_,k)=>raised(k/26,v)),v>.9?.0049:.0024);
   for(const [u,scale] of [[.66,.58],[.39,.47]]){
    const [x,y,z]=raised(u,.73);ring(a.arm,trim,x,y,z+.005,.007,.0018);
    casting(a.arm,scale,x,y-.029,z+.013,a.s*(u-.55));
   }
  }
 }else if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,iron,[row(-.071,.052,.106,.053),row(-.059,.057,.109,.051),row(-.049,.055,.108,.053)]);
   loft(l.foot,leather,[row(-.055,.053,.108,.054),row(-.024,.052,.098,.053),row(.016,.044,.072,.028),row(.052,.039,.050,.007)]);
   loft(l.lower,leather,[row(-.394*L,.045,.050,.004),row(-.329*L,.047,.057,.003),row(-.265*L,.054,.064,.006),row(-.183*L,.062,.071,.008)]);
   const shin=(u,v)=>{
    const q=2*u-1,a=q*1.34;
    return [(.049+.023*v)*Math.sin(a),(-.380+.193*v+.048*v*(1-q*q))*L,.011+(.065+.025*v)*Math.cos(a)];
   };
   for(let band=0;band<5;band++){
    const stripPlate=(u,v)=>shin(u,band*.175+v*.15);
    surface(l.lower,band%2?bronze:verdigris,stripPlate,25,9);
    strip(l.lower,trim,Array.from({length:15},(_,i)=>stripPlate(i/14,.91)),.00165);
   }
   for(const side of [-1,1]){
    const [x,y,z]=shin(.50+side*.29,.73);
    ring(l.lower,rim,x,y,z+.003,.008,.0023);
   }
   for(let i=0;i<4;i++){
    const v=i*.017;
    strip(l.foot,rim,[[-.031,-.028+v,.133-v],[0,-.016+v,.144-v],[.031,-.027+v,.132-v]],.0018);
   }
  }
 }
}
