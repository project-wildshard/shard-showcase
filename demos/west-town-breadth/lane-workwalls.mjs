import {buildLinenLights,linenLightCuts} from './cloth-tally-rooms.mjs';
import * as T from 'three';
import {prism} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=p=>new T.Vector2(...p);
const R=k=>{const v=Math.sin(k*57.19+7.25)*43881.33;return v-Math.floor(v);};
const rect=(x,b,y,t)=>[[x,b],[y,b],[y,t],[x,t]];
const arch=(u,r,b,s,h)=>[[u-r,b],[u+r,b],...Array.from({length:25},(_,j)=>{
 const a=j*Math.PI/24;return [u+r*Math.cos(a),s+h*Math.sin(a)];
})];
function tools(d,t,seed){
 let i=seed;
 const clay=C('#a68a67'),ash=C('#827a63'),wood=C('#56463b');
 const stone=(c,k)=>c.clone().multiplyScalar(.81+.30*R(k));
 const p=(m,q,a,b,c)=>{d.add(m,prism(q,a,b),stone(c,i),t,.019,i++);};
 const b=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,stone(c,i++),t);
 const wall=(w,y,holes,color,depth)=>{
  const shape=new T.Shape(rect(-w/2,0,w/2,y).map(V));
  for(const h of holes)shape.holes.push(new T.Path(h.map(V)));
  d.add('plaster',new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}).translate(0,0,-depth-.009),color,t,.021,i++);
 };
 const course=(a,c,y,h,face,color)=>{
  for(let x=a;c-x>.1;){
   const u=Math.min(c,x+.42+.43*R(i*17)),j=Math.min(.052,(u-x)*.18);
   p('limestone',[[x+j,y+.016],[u-j,y+.010],[u,y+.059],[u-j*.65,y+h-.025],[x+j*.69,y+h-.022],[x,y+.061]],
    -.045,face+.026*R(i),color);
   x=u+.012;
  }
 };
 const frame=(q,light,depth=.14)=>{
  const {u,r,s,h,b:lo}=q;
  const ring=(a,n)=>[u+(r+n)*Math.cos(a),s+(h+n*.81)*Math.sin(a)];
  for(let j=0;j<16;j++){
   const a=(j+.044)*Math.PI/16,z=(j+.956)*Math.PI/16,th=.184+(j===7||j===8?.058:.032*R(i));
   p('limestone',[ring(a,0),ring(a,th),ring(z,th),ring(z,0)],-.22,depth+.027*R(i),light);
  }
  for(const g of [-1,1])for(let j=0;j<5;j++){
   const y=lo+(s-lo)*j/5,k=lo+(s-lo)*(j+1)/5,a=u+g*r;
   p('limestone',rect(g<0?a-.21:a,y+.011,g<0?a:a+.21,k-.008),-.218,depth+.028*R(i),light);
  }
 };
 return {clay,ash,wood,p,b,wall,course,frame};
}

// House 13's plain north wall becomes a blind dye-work alcove with masonry
// taking load around a broad recessed opening, rather than another canopy.
export function weaveNorthWorkwall({d,t,w,h,s}){
 const {clay,ash,wood,p,b,wall,course,frame}=tools(d,t,13007);
 const bay={u:-4.44,r:1.70,b:.56,s:2.45,h:.59};
 const door={u:0,r:.91,b:.045,s:2.02,h:.48};
 const high=[-w*.295,w*.245].map((u,i)=>({u,r:.57,b:h-2.38+i*.16,s:h-1.36+i*.08,h:.22}));
 const holes=[bay,...high];
 if(w<13||w>16||h<5.5||h>9)throw Error('Unexpected weaver return dimensions '+[w,h]);
 wall(w,h,[...holes,door].map(q=>arch(q.u,q.r,q.b,q.s,q.h)),C('#aa9276'),.58);
 for(let j=0;j<10;j++){
  const y=.025+j*.297;
  const blocked=[];
  if(y+.28>bay.b&&y<bay.s+bay.h+.15)blocked.push([bay.u-bay.r-.25,bay.u+bay.r+.25]);
  if(y<2.64)blocked.push([-1.15,1.15]);
  let x=-w/2+.01;
  for(const [a,c] of blocked){
   if(a-x>.10)course(x,a,y,.281,.055-.002*j,clay.clone().lerp(ash,.51-j*.017));
   x=c;
  }
  if(w/2-x>.10)course(x,w/2-.01,y,.281,.055-.002*j,clay.clone().lerp(ash,.51-j*.017));
 }
 for(const [n,q] of holes.entries()){
  const {u,r,b:low,s,h:rise}=q;
  frame(q,clay.clone().lerp(ash,n?.25:.43),n?.09:.145);
  p('oak',arch(u,r,low,s,rise),-.60,-.567,C('#413c34'));
  for(let i=0,N=n?7:13;i<N;i++){
   const x=u+(i+.5-N*.5)*(2*r/N),hi=s+rise*Math.sqrt(1-((x-u)/r)**2);
   b('oak',2*r/N-.016,hi-low-.04,.044,x,(hi+low)/2,-.478,wood.clone().lerp(C('#505d50'),n?.19:.59));
  }
  b('limestone',2*r+(n?.32:.45),n?.139:.195,n?.39:.60,u,low-.061,-.074,ash);
  if(!n){
   // A single deep inspection grille instead of painted-on 'wood grain'.
   for(const y of [1.16,2.35])b('oak',2*r-.12,.105,.105,u,y,-.346,wood);
   for(const x of [u-r+.32,u-.36,u+.35,u+r-.32])b('oak',.078,1.65,.093,x,1.65,-.344,wood);
  }
 }
 frame(door,ash.clone().lerp(clay,.36),.095);
 p('oak',arch(door.u,door.r,door.b,door.s,door.h),-.55,-.51,C('#443931'));
 for(let i=0;i<12;i++){
  const x=(i-5.5)*door.r/6,hi=door.s+door.h*Math.sqrt(1-(x/door.r)**2);
  b('oak',door.r/6-.011,hi-door.b,.05,x,(hi+door.b)/2,-.44,wood);
 }
 b('limestone',2.23,.084,.535,0,.046,-.023,ash);
 b('limestone',w-.04,.116,.164,0,3.30,.036,ash);
 for(const g of [-1,1]){
  const end=g*(w*.5-.16),z=g*(w*.5-.46);
  for(let j=0;j<6;j++){
   const y=3.14+j*.374;if(y+.42>h)break;
   p('limestone',rect(Math.min(end,z),y,Math.max(end,z),y+.342),-.04,.058,clay);
  }
 }
 return {face:'north',trade:'dye-work inspection wall',retainedDoor:true,throughCuts:holes.length,visibleRecess:.34,wallDepth:.58,maxProjection:.23,colliderChanged:false};
}

// Two low openings let the narrow linen alley read as a working room.
// The existing arched entrance remains at u=0 with its original sill.
export function linenNorthWorkwall({d,t,w,h,s,frontWall,clothTallyRooms=false}){
 const {clay,ash,wood,p,b,wall,course,frame}=tools(d,t,31003);
 const bays=[{u:-w*.276,r:1.38,b:.66,s:2.30,h:.39},{u:w*.268,r:1.15,b:.73,s:2.27,h:.43}];
 const top=3.28,stone=ash.clone().lerp(C('#8a8e7a'),.59);
 frontWall(d,w,h,t,s,{doors:true,serviceFace:clothTallyRooms?{cuts:linenLightCuts,skipWindows:({cy})=>Math.abs(cy-4.47)<.001}:null,workyardBase:{splitY:top,build:([door])=>{
  wall(w,top,[door,...bays.map(q=>arch(q.u,q.r,q.b,q.s,q.h))],C('#a39b86'),.57);
  for(let j=0;j<11;j++){
   const y=.021+j*.294,blocked=[];
   if(y<2.88)blocked.push([-1.20,1.20]);
   for(const q of bays)if(y+.28>q.b&&y<q.s+q.h+.18)blocked.push([q.u-q.r-.22,q.u+q.r+.22]);
   let x=-w/2+.012;for(const [a,z] of blocked.sort((a,b)=>a[0]-b[0])){
    if(a-x>.11)course(x,a,y,.275,.052,stone);
    x=Math.max(z,x);
   }
   if(w/2-x>.13)course(x,w/2-.012,y,.275,.052,stone);
  }
  for(const [i,q] of bays.entries()){
   frame(q,clay.clone().lerp(stone,.6),.10);
   p('oak',arch(q.u,q.r,q.b,q.s,q.h),-.578,-.55,C('#3b3931'));
   b('limestone',q.r*2+.34,.165,.54,q.u,q.b-.05,-.045,stone);
   b('oak',q.r*2-.12,.084,.095,q.u,q.s-.12,-.351,wood);
   for(let j=0;j<3;j++){
    const x=q.u+(j-1)*q.r*.58,wd=(.43+.08*R(j+i*23)),pnt=[],indices=[];
    for(let y=0;y<=7;y++){
     const f=y/7;
     for(let k=0;k<=12;k++){
      const u=k/12-.5;
      pnt.push(x+u*wd*(1-.08*f),q.b+.12+f*(q.s-q.b-.23)+.032*Math.sin(k*.74+j)*(1-f),-.39+.048*Math.cos(k*1.46+f+j));
      const at=y*13+k;if(y&&k)indices.push(at-14,at-13,at,at-14,at,at-1);
     }
    }
    const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pnt,3)).setIndex(indices);g.computeVertexNormals();
    d.add('tile',g,C(['#96866b','#7c8370','#878476'][(j+i)%3]),t,.017,3107+i*911+j*76);
   }
  }
  b('limestone',w-.02,.151,.226,0,3.20,.049,stone);
 }}});
 const lights=clothTallyRooms?buildLinenLights({d,t,w,h}):null;
 return {name:'north',streetDoor:true,...(lights?{lights}:{}),trade:'linen airing alcoves',throughCuts:bays.length,visibleRecess:.34,wallDepth:.57,maxProjection:.23,colliderChanged:false};
}
