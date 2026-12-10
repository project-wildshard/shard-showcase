import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(x,y)=>new T.Vector2(x,y);
const R=n=>{const q=Math.sin(n*75.73+9.31)*41661.33;return q-Math.floor(q);};
const tok=(c,n,s=.26)=>c.clone().multiplyScalar(1+s*(R(n)-.53));
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
function curved({u,w,b,h,r,top=Math.PI,n=24}){
 return [[u-w/2,b],[u+w/2,b],...Array.from({length:n+1},(_,j)=>{
  const a=top*j/n;return [u+w/2*Math.cos(a),h+r*Math.sin(a)];
 })];
}
function build(d,t){
 return {
  p:(kind,path,z0,z1,c)=>d.add(kind,prism(path,z0,z1),c,t,.021),
  b:(kind,x,y,z,w,h,k,c)=>d.box(kind,w,h,k,x,y,z,c,t),
  skin:(kind,outline,holes,z0,z1,c)=>{
   const path=p=>p.map(([x,y])=>V(x,y)),shape=new T.Shape(path(outline));
   for(const q of holes)shape.holes.push(new T.Path(path(q)));
   d.add(kind,new T.ExtrudeGeometry(shape,{depth:z1-z0,bevelEnabled:false}).translate(0,0,z0),c,t,.020);
  },
  sheet:(kind,a,b,c,e,color)=>d.add(kind,surf([...a,...b,...c,...e,...a,...b,...c,...e],
   [0,1,2,0,2,3,4,6,5,4,7,6]),color,t,.015),
 };
}
function voussoirs(p,q,planes,c,n=23){
 const pt=(a,v)=>[q.u+(q.w*.5+v)*Math.cos(a),q.h+(q.r+v)*Math.sin(a)];
 for(let j=0;j<n;j++){
  const a=(j+.025)*Math.PI/n,b=(j+.975)*Math.PI/n,k=q.trim*(j===(n>>1)?1.25:1);
  p('limestone',[pt(a,0),pt(a,k),pt(b,k),pt(b,0)],...planes,tok(c,j*83+q.u*181));
 }
}

export function buildNorthCisternEnd({d,t}){
 const {p,b,skin,sheet}=build(d,t),lim=C('#a39a83'),ash=C('#ada18c'),recess=C('#535a51'),aged=C('#706c59'),iron=C('#4a5452');
 const mouth={u:0,w:2.52,b:.37,h:2.42,r:1.42,trim:.232};
 const arch=curved(mouth);
 const crown=[[-2.17,.033],[2.25,.033],[2.25,4.95],[1.70,5.03],[1.30,5.19],[-1.38,5.19],[-1.75,5.01],[-2.17,4.94]];
 skin('limestone',crown,[arch],.026,.255,lim.clone().lerp(aged,.19));
 p('limestone',arch,.037,.083,recess);
 let courses=0;
 for(let j=0;j<13;j++){
  const y=.06+j*.36,e=y+.327,open=mouth.h+mouth.r+.22>y&&e>mouth.b;
  for(const [a,q] of (open?[[-2.14,-1.52],[1.52,2.21]]:[[-2.14,2.21]])){
   for(let x=a,k=0;x<q-.102;k++){
    const r=Math.min(q,x+.31+.59*R(k*127+j*461+a)),c=tok(lim,k*231+j*449+a);
    if(r-x>.11){p('limestone',[[x+.024,y],[r-.023,y+.006],[r,y+.059],[r-.013,e-.022],[x+.021,e],[x,e-.071]],.238,.280,c);courses++;}
    x=r+.014;
   }
  }
 }
 for(const s of [-1,1]){
  const x=s*1.936;
  p('limestone',[[x-.247,.021],[x+.24,.021],[x+.185,1.69],[x+.141,4.64],[x-.147,4.64],[x-.175,1.69]],.249,.301,ash);
  b('limestone',x,.098,.245,.554,.155,.112,aged);
  b('limestone',x,4.66,.245,.412,.205,.123,ash);
  const y=(mouth.b+mouth.h)/2;
  b('limestone',s*1.363,y,.193,.205,mouth.h-mouth.b,.204,lim);
  for(let j=0;j<7;j++)b('limestone',s*1.34,mouth.b+(j+.5)*(mouth.h-mouth.b)/7,.237,.205,(mouth.h-mouth.b)/7-.021,.119,tok(ash,j*795+s*29));
 }
 voussoirs(p,mouth,[.229,.299],ash);
 for(let j=0;j<20;j++){
  const u=(j-9.5)*.124,k=u/(mouth.w*.5);
  const y=mouth.h+mouth.r*Math.sqrt(1-k*k);
  b('iron',u,(y+mouth.b)*.5,.126,.051,y-mouth.b-.045,.048,tok(iron,j*714));
 }
 for(const y of [.98,1.77,2.56])b('iron',0,y,.144,y>2.5?2.43:2.46,.055,.043,iron);
 b('limestone',0,.33,.159,2.91,.214,.287,aged.clone().lerp(ash,.29));
 b('limestone',.036,4.90,.176,4.47,.14,.259,ash);
 p('limestone',[[-2.12,4.96],[2.18,4.96],[1.53,5.105],[-1.44,5.105]],.093,.285,ash);
 for(const k of [-1,1])sheet('limestone',[-2.13,4.975,k===1?.307:-.05],[2.20,4.975,k===1?.307:-.05],
 [1.48,5.26,-.056],[-1.40,5.26,-.056],tok(lim,k*78));
 return {width:4.42,archWidth:2.52,crown:5.26,courseStones:courses,noDoor:true,existingWallRetained:true,existingDrainRoute:true,nativeCollisionChanged:false};
}

export function buildParkHallUpper({d,t,w,h}){
 if(Math.abs(w-8.7)>.01||h!==12)throw Error('Park Hall draft outside expected lot');
 const {p,b,skin,sheet}=build(d,t),stone=C('#a39f8b'),ash=C('#b1a78d'),bed=C('#858679'),oak=C('#4a5248'),glass=C('#4c6661');
 const cuts=[
  {u:-2.26,w:2.12,b:4.67,h:6.65,r:.69,trim:.171},
  {u:0,w:1.36,b:4.67,h:6.38,r:.38,trim:.182},
  {u:2.26,w:2.12,b:4.67,h:6.65,r:.69,trim:.171},
  {u:0,w:5.08,b:8.56,h:10.15,r:.52,trim:.207},
 ];
 const start=4.12,top=11.95;
 skin('plaster',rect(-w/2,start,w/2,h),cuts.map(curved),-.391,-.011,stone);
 for(const [i,q] of cuts.entries()){
  p('oak',curved(q),-.829,-.768,oak);
  const n=i===3?11:i===1?3:5;
  for(let j=0;j<n;j++){
   const u=(j+.5)/n*2-1,x=q.u+u*q.w*.5,y=q.h+q.r*Math.sqrt(1-u*u);
   const pane=(k,lo,hi)=>b('glass',x,(lo+hi)*.5,-.669,q.w/n-.074,hi-lo-.034,.034,tok(glass,i*88+j*143+k*119,.40));
   pane(0,q.b+.025,q.b+.68);
   pane(1,q.b+.68,y-.075);
   b('oak',x-q.w/(2*n)+.012,(q.b+y)*.5,-.633,.065,y-q.b-.021,.096,oak);
  }
  for(const s of [-1,1]){
   b('limestone',q.u+s*(q.w*.5+.086),(q.b+q.h)*.5,-.244,.205,q.h-q.b,.562,bed);
   for(let j=0;j<6;j++)b('limestone',q.u+s*(q.w*.5+.067),q.b+(j+.5)*(q.h-q.b)/6,-.002,.225,(q.h-q.b)/6-.015,.178,tok(ash,j*751+i*131+s));
  }
  b('oak',q.u,q.b+.675,-.608,q.w-.033,.064,.116,oak);
  b('limestone',q.u,q.b-.057,-.101,q.w+.337,.138,.425,ash);
  voussoirs(p,q,[-.146,.094],ash,i===3?25:13);
 }
 for(const [i,x] of [-4.01,-1.19,1.19,4.01].entries()){
  const top=i===0||i===3?11.66:8.28;
  p('limestone',[[x-.249,start],[x+.25,start],[x+.192,7.58],[x+.135,top],[x-.138,top],[x-.183,7.58]],-.098,.175,tok(bed,i*63));
  for(let j=0,y=start+.09;y+.25<top;j++,y+=.37){
   const width=.45-(y-start)*.028;
   b('limestone',x,y+.157,.094,width,.319,.190,tok(ash,i*149+j*511));
  }
 }
 // Transition from the arched ground-floor loggia to the upper workrooms.
 // This sill and the sheltered roof above it have a solid visible underside.
 const A=[-4.332,8.16,.302],B=[4.332,8.16,.302],D=[-4.332,8.49,-.057],E=[4.332,8.49,-.057];
 sheet('tile',A,B,E,D,C('#575e55'));
 b('oak',0,8.13,.251,8.658,.157,.174,oak);
 for(const x of [-4.07,-2.74,-1.16,1.16,2.74,4.07])
  d.bar('oak',[x,7.82,.051],[x,8.12,.296],.122,.123,oak,t);
 b('limestone',0,top-.141,.055,w-.027,.216,.291,ash);
 return {lot:39,side:'west',upperOpenings:cuts.length,centralWidth:5.08,recess:.768,groundLoggiaRetained:true,originalRoofRetained:true,nativeCollisionChanged:false};
}
