import {tarnPoint} from './morrowpine-headwater-field.mjs';
// Groves on the far shore have small gaps at streams and changing elevations.
const toss=(a,b)=>{const z=Math.sin(a*127.11+b*311.73)*43758.5453;return z-Math.floor(z);};
const loc=[[-3.05,.53,54],[-2.05,.83,68],[-1.14,.30,27],[2.58,.45,34],[.35,.26,13],[1.35,.19,11]];
const bins=new Map(),spacing=6.4;
export const TARN_WOODLAND=[];
for(const [stand,[mid,span,count]] of loc.entries())for(let i=0,got=0;i<count*6&&got<count;i++){
 const t=mid+(2*toss(i+839,stand+21)-1)*span,clump=.5+.5*Math.sin(t*31+stand*.9);
 const r=1.115+.29*toss(i+232,stand+47)**.92+.048*clump;
 if(toss(i+79,stand+12)>.53+.39*clump)continue;
 const p=tarnPoint(t,r),x=Math.floor(p.x/spacing),z=Math.floor(p.z/spacing);
 let close=false;
 for(let u=x-1;u<=x+1;u++)for(let v=z-1;v<=z+1;v++)for(const q of bins.get(u+','+v)??[])
  if(Math.hypot(p.x-q.x,p.z-q.z)<spacing)close=true;
 if(close)continue;
 const t0={...p,stand:stand+41,seed:13123+stand*701+i*7,age:.20+.77*toss(i+671,stand+59),tarnWood:true};
 if(!bins.has(x+','+z))bins.set(x+','+z,[]);
 bins.get(x+','+z).push(t0);TARN_WOODLAND.push(t0);got++;
}
export function tarnWoodlandForTile(cx,cz,size){
 const x=cx*size,z=cz*size;
 return TARN_WOODLAND.filter(q=>q.x>=x&&q.x<x+size&&q.z>=z&&q.z<z+size);
}
export function tarnWoodlandSeparates(x,z){
 const a=Math.floor(x/spacing),b=Math.floor(z/spacing);
 for(let u=a-1;u<=a+1;u++)for(let v=b-1;v<=b+1;v++)for(const q of bins.get(u+','+v)??[])
  if(Math.hypot(x-q.x,z-q.z)<spacing)return false;
 return true;
}
