// Geography first: choose a dry road seat in the untouched terrain instead
// of scooping corridor geometry into the height field. Distances are metres.
import {WATER,hash,groundAtWalk} from './world.mjs';
import {fieldMarket,marketWorld,marketGround} from './frontier-market-field.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
const cache=new Map(),cols=33,mid=(cols-1)/2,delta=4.3,step=7.05,v0=-20.5;
function lane(m,u,v){
 const h=marketGround(m,u,v),l=marketGround(m,u-1.7,v),r=marketGround(m,u+1.7,v);
 const cross=Math.max(Math.abs(l-h),Math.abs(r-h))/1.7;
 if(Math.min(h,l,r)<WATER+1.8||cross>.62)return null;
 return {h,cross};
}
function maxGrade(m,a,b){
 let y=marketGround(m,a.u,a.v),g=0,span=Math.hypot(a.u-b.u,a.v-b.v);
 const N=Math.ceil(span/1.8);
 for(let k=1;k<=N;k++){
  const pt=lane(m,mix(a.u,b.u,k/N),mix(a.v,b.v,k/N));if(!pt)return Infinity;
  g=Math.max(g,Math.abs(pt.h-y)*N/span);y=pt.h;
 }
 return g;
}
function solveMarketRoad(m){
 const layer=[Array(cols).fill(null)];layer[0][mid]={u:0,v:v0,cost:0,parent:null,i:mid,grade:0};
 const drift=(j)=>15*Math.sin(j*.137+m.seed*.037)*Math.sin(j*.066)+25*Math.sin(j*.079+m.seed*.014)*Math.sin(j*.055);
 for(let row=1;row<46;row++){
  const old=layer.at(-1),next=Array(cols).fill(null),v=v0-step*row;
  for(let i=0;i<cols;i++){
   const u=(i-mid)*delta,p={u,v,i};const local=lane(m,u,v);if(!local)continue;
   for(let j=Math.max(0,i-2);j<=Math.min(cols-1,i+2);j++){
    const a=old[j];if(!a)continue;
    const g=maxGrade(m,a,p);if(g>.38)continue;
    const d=i-j,turn=d-(a.parent?a.i-a.parent.i:0);
    const cost=a.cost+g*3.0+9*g*g+local.cross*.39+.31*Math.abs(d)+.36*turn*turn
     +Math.abs(u-drift(row))*.092+.22*hash(row,i,m.seed+517);
    if(!next[i]||cost<next[i].cost)next[i]={...p,cost,parent:a,grade:g};
   }
  }
  if(next.every(x=>!x))break;
  layer.push(next);
 }
 if(layer.length<13)return null;
 let q=layer.at(-1).filter(Boolean).sort((a,b)=>a.cost-b.cost)[0],points=[];
 while(q){points.push({u:q.u,v:q.v,grade:q.grade});q=q.parent;}
 points.reverse();
 const w=points.map((a,j)=>{
  const p=marketWorld(m,a.u,a.v);return {...p,y:groundAtWalk(p.x,p.z),j,grade:a.grade};
 });
 const L=w.reduce((n,p,j)=>j?n+Math.hypot(p.x-w[j-1].x,p.z-w[j-1].z):0,0);
 return {site:m.id,points:w,pathMetres:L,grade:Math.max(...points.map(q=>q.grade)),kind:m.kind};
}
export function marketRoad(m){
 if(!m)return null;
 if(cache.has(m.id))return cache.get(m.id);
 const q=solveMarketRoad(m);if(cache.size>=24)cache.delete(cache.keys().next().value);
 cache.set(m.id,q);return q;
}
export function roadSeat(road,along){
 if(!road)return null;
 let d=clamp(along,0,road.pathMetres),i=1;
 for(;i<road.points.length;i++){
  const a=road.points[i-1],b=road.points[i],len=Math.hypot(a.x-b.x,a.z-b.z);
  if(d>len&&i<road.points.length-1){d-=len;continue;}
  const t=clamp(d/len,0,1);
  return {x:mix(a.x,b.x,t),z:mix(a.z,b.z,t),yaw:Math.atan2(a.x-b.x,a.z-b.z),pitch:-.036};
 }
 return null;
}
export function roadReviewEntry(mode){
 const m=fieldMarket(11,7),r=marketRoad(m);
 if(mode==='road-aerial'){
  const s=roadSeat(r,142);return s?{...s,pitch:-.91}:null;
 }
 return roadSeat(r,74);
}
