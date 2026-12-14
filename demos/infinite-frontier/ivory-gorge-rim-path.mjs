import {groundAtWalk,WATER} from './world.mjs';
import {ivoryGorgeSeat} from './ivory-gorge-field.mjs';
const WIDTH=53,HEIGHT=102,STEP=12,SIDE=-170,V=-2720;
const start=[14,57],end=[49,81],limit=.44;
const neighbours=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
const key=(i,j)=>j*WIDTH+i;
const metric=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
let cache;
export function ivoryGorgeRimPath(){
 if(cache!==undefined)return cache;
 const ground=(side,v)=>{const q=ivoryGorgeSeat(v,side);return {...q,y:groundAtWalk(q.x,q.z),side,v};};
 const rows=Array.from({length:WIDTH*HEIGHT},(_,k)=>ground(SIDE+(k%WIDTH)*STEP,V+Math.floor(k/WIDTH)*STEP));
 const from=key(...start),to=key(...end),closed=new Set(),cost=new Map([[from,0]]),parent=new Map(),open=[from];
 const at=k=>rows[k];
 function edge(a,b,max=limit){
  const length=metric(a,b),n=Math.ceil(length/2.3);
  if(length<.001)return Infinity;
  let y=a.y,g=0;
  for(let j=1;j<=n;j++){
   const t=j/n,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t,q=groundAtWalk(x,z);
   if(q<WATER+3)return Infinity;
   const grade=Math.abs(q-y)*n/length;if(grade>max)return Infinity;
   g=Math.max(g,grade);y=q;
  }
  return g;
 }
 while(open.length){
  let qi=0;
  for(let i=1;i<open.length;i++){
   const a=open[i],b=open[qi];if(cost.get(a)+metric(at(a),at(to))<cost.get(b)+metric(at(b),at(to)))qi=i;
  }
  const id=open.splice(qi,1)[0];if(closed.has(id))continue;
  if(id===to)break;closed.add(id);
  const i=id%WIDTH,j=Math.floor(id/WIDTH),a=at(id);
  for(const [di,dj] of neighbours){
   const ni=i+di,nj=j+dj;if(ni<0||ni>=WIDTH||nj<0||nj>=HEIGHT)continue;
   const nk=key(ni,nj);if(closed.has(nk))continue;
   const b=at(nk),l=metric(a,b);if(Math.abs(a.y-b.y)/l>limit)continue;
   const g=edge(a,b);if(!Number.isFinite(g))continue;
   const value=cost.get(id)+l*(1+5.5*g*g);
   if(value>=(cost.get(nk)??Infinity))continue;
   cost.set(nk,value);parent.set(nk,id);open.push(nk);
  }
 }
 if(!parent.has(to))return cache=null;
 let a=to,raw=[at(a)];while(parent.has(a)){a=parent.get(a);raw.push(at(a));}raw.reverse();
 const points=[raw[0]];
 for(let i=0;i<raw.length-1;){
  let j=i+1;
  for(let k=j+1;k<Math.min(raw.length,i+12);k++)if(edge(raw[i],raw[k],.41)<=.41)j=k;
  points.push(raw[j]);i=j;
 }
 return cache={points,length:points.reduce((l,p,i)=>l+(i?metric(points[i-1],p):0),0),
   ascent:points.at(-1).y-points[0].y,maxGrade:Math.max(...points.map((p,i)=>i?edge(points[i-1],p):0))};
}
export function ivoryRimEntry(){
 const p=ivoryGorgeRimPath()?.points;if(!p)return null;
 return {...p[0],yaw:Math.atan2(p[1].x-p[0].x,p[1].z-p[0].z),pitch:-.011};
}
// A rim achievement requires passing the lower saddle and switchbacks on
// foot in order. Starting on the overlook or arriving by sail is not a climb.
export function ivoryRimTracker(path){
 const gates=[0,4,8,12,14,16,path.points.length-1].map(k=>path.points[k]);
 let next=0,previous;
 return (q,walking)=>{
  if(!walking){next=0;previous=undefined;return false;}
  if(previous&&Math.hypot(q.x-previous.x,q.z-previous.z)>8.6)next=0;
  previous={x:q.x,z:q.z};
  const g=gates[next];
  if(Math.hypot(q.x-g.x,q.z-g.z)>7.9||Math.abs(q.y-g.y)>4.2)return false;
  if(++next<gates.length)return false;
  next=0;return true;
 };
}
