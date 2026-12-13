import {buildWeighTallyRoom} from './cloth-tally-rooms.mjs';
import * as T from 'three';

const C=h=>new T.Color(h);
const V=([x,y])=>new T.Vector2(x,y);
const R=k=>{const a=Math.sin(k*81.311+.325)*42397.412;return a-Math.floor(a);};
const rect=(l,y,r,h)=>[[l,y],[r,y],[r,h],[l,h]];

// An old weigh-house rear is on the enclosed street, not another shop
// front. A deep receipt counter faces the near turn; high louvres and a
// recessed shutter sit inside the stone bay. The center door stays put.
export function buildWeighHouseRear({d,t,w,h,s,prism,frontWall,clothTallyRooms=false}){
 if(w<14.9||h!==7)throw Error('Wrong original Weigh House rear envelope');
 const width=w/2,oak=C('#604d3b'),mortar=C('#8e816f'),dusk=C('#424239'),limestone=C('#a99679'),clay=C('#a58670'),iron=C('#515047'),wet=C('#77705c');
 const bay={l:2.03,r:6.50,b:1.06,hi:2.37};
 const vent={l:-6.44,r:-4.63,b:4.56,hi:5.85};
 const loft={l:-3.58,r:1.48,b:3.96,hi:5.83};
 const cut=[bay,vent,loft].map(q=>rect(q.l,q.b,q.r,q.hi));
 const pa=(m,p,b,f,c,k)=>d.add(m,prism(p,b,f),c,t,.021,k);
 const box=(m,w,h,l,x,y,z,c)=>d.box(m,w,h,l,x,y,z,c,t);
 frontWall(d,w,h,t,{...s,sets:[]},{doors:true,back:true,serviceFace:{cuts:cut}});
 // A continuous dressed lower course belongs to the rear wall, cut clear
 // of the original door and the new shallow counter opening.
 let ledgers=0;
 for(let row=0;row<7;row++){
  const lo=.87+row*.269,hi=lo+.236;
  let x=-width+.139;
  for(let i=0;x<width-.126;i++){
   const k=i*71+row*433,len=.32+.64*R(k+17),end=Math.min(width-.126,x+len);
   const a0=(lo<2.66&&hi>0&&end>-1.21&&x<1.21);
   const a1=(lo<bay.hi+.09&&hi>bay.b-.069&&end>bay.l-.12&&x<bay.r+.12);
   if(!a0&&!a1&&end-x>.092){
    pa('limestone',[[x+.016,lo+.012],[end-.023,lo+.003],[end,lo+.055],[end-.012,hi-.015],[x+.019,hi],[x,lo+.073]],-.039,.041+.031*R(k),
     limestone.clone().lerp(wet,.14+.31*R(k+12)).multiplyScalar(.88+.25*R(k+3)),k);
    ledgers++;
   }
   x=end+.017;
  }
 }
 box('limestone',w-.11,.128,.24,0,2.82,.033,mortar);
 let tallyRoom=null;
 for(const [i,q] of [bay,vent,loft].entries()){
  if(i===2&&clothTallyRooms){tallyRoom=buildWeighTallyRoom({d,t,o:q});continue;}
  const span=q.r-q.l,x=(q.l+q.r)/2,hh=q.hi-q.b;
  pa('oak',rect(q.l-.005,q.b-.005,q.r+.005,q.hi+.005),-.48,-.417,dusk,i+32);
  for(const u of [q.l-.087,q.r+.087]){
   const g=i===0?6:5;
   for(let j=0;j<g;j++)box('limestone',.176+(j%2)*.057,hh/g-.014,.267,u,q.b+(j+.5)*hh/g,.017,limestone.clone().lerp(clay,.32*R(i*271+j*7+u)));
  }
  for(let j=0,n=i===0?9:7;j<n;j++)box('limestone',span/n-.010,.151,.238,q.l+(j+.5)*span/n,q.hi+.073,.052,limestone.clone().multiplyScalar(.77+.29*R(i*71+j*3)));
  box('limestone',span+.242,.129,.393,x,q.b-.063,.015,limestone.clone().multiplyScalar(.91));
  if(i===0){
   const middle=(q.l+q.r)/2;
   box('oak',span-.018,.126,.285,x,q.b+.32,-.09,oak);
   box('oak',.112,hh,.230,middle,q.b+hh*.5,-.103,oak);
   for(const side of [-1,1]){
    for(let j=0;j<9;j++)box('oak',.084,hh-.106,.064,x+side*(span*.284)+.095*(j-4),(q.b+q.hi)/2,-.241,oak.clone().multiplyScalar(.74+.32*R(j+side*23)));
    for(const y of [q.b+.45,q.hi-.21])box('iron',.814,.037,.053,x+side*span*.28,y,-.186,iron);
    const u=x+side*span*.21;
    pa('limestone',[[u-.094,q.b-.55],[u+.093,q.b-.55],[u+.147,q.b-.102],[u-.151,q.b-.102]],-.018,.171,limestone,910+i*13+side);
   }
  }else if(i===1){
   for(let j=0;j<9;j++)d.add('oak',new T.BoxGeometry(span-.08,.056,.137).rotateX(-.43).translate(x,q.b+.073+j*.118,-.171),oak.clone().multiplyScalar(.73+.25*R(j)),t,.012);
  }else{
   const n=8,slot=span/n;
   for(let j=0;j<n;j++){
    const x=q.l+(j+.5)*slot;
    box(j===1||j===6?'glass':'oak',slot-.061,hh-.096,.058,x,q.b+hh*.5,-.219,j===1||j===6?C('#646958'):oak.clone().lerp(mortar,R(j)*.31));
    if(j)box('oak',.061,hh,.106,x-slot/2,q.b+hh*.5,-.104,oak);
   }
   for(const y of [q.b+.43,q.hi-.34])box('iron',span-.04,.067,.128,x,y,-.063,iron);
  }
 }
 // Recessed upper slots share a low timber bearing rather than a line of
 // floating boxes. This follows the original eave without increasing lot depth.
 for(const [j,x] of [-6.74,-4.37,1.83,6.66].entries()){
  const p=[[x-.13,3.60],[x+.12,3.59],[x+.17,6.23],[x-.166,6.22]];
  pa('limestone',p,-.066,.133,limestone.clone().lerp(mortar,.24+.15*R(j)),820+j);
 }
 return {...(tallyRoom?{tallyRoom}:{}),originalDoor:[0,.048,1.8,2.64],counterBays:1,ventBays:1,shutterBays:1,lowerStoneUnits:ledgers,
  maxProjection:.222,originalRoofAndRoute:true};
}
