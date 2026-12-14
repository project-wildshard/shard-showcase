// Dry line from the existing market to the western causeway landing.
import {groundAtWalk,WATER} from './world.mjs';
import {stillreedSeat,stillreedLocal} from './stillreed-floodplain.mjs';
import {onCauseway} from './stillreed-causeway-field.mjs';
const mix=(a,b,t)=>a+(b-a)*t,step=6.2,mid=65,N=131;
let saved;
export function stillreedBankRoute(){
 if(saved!==undefined)return saved;
 const mouth=onCauseway(-215),target=stillreedLocal(mouth.x,mouth.z),H=(u,v)=>{const a=stillreedSeat(u,v);return groundAtWalk(a.x,a.z);};
 function clip(a,b,limit=.48){
  const span=Math.hypot(a.u-b.u,a.v-b.v),n=Math.max(4,Math.ceil(span/1.25));let max=0,h=a.y;
  for(let i=1;i<=n;i++){
   const t=i/n,u=mix(a.u,b.u,t),v=mix(a.v,b.v,t),y=H(u,v);
   if(Math.min(y,H(u-1.45,v),H(u+1.45,v))<WATER+.64)return Infinity;
   const q=Math.abs(y-h)*n/span;if(q>limit)return Infinity;max=Math.max(max,q);h=y;
  }
  return max;
 }
 let layer=Array(N).fill(null);layer[mid]={u:0,v:26,y:H(0,26),i:mid,score:0,parent:null};
 for(let j=1;j<=95;j++){
  const v=26+(target.v-26)*j/95,now=Array(N).fill(null);
  for(let i=0;i<N;i++){
   const u=(i-mid)*step,y=H(u,v);
   if(y<WATER+.66||v<95&&Math.abs(u)>23)continue;
   if(v>592&&Math.abs(u-target.u)>71)continue;
   const p={u,v,y,i};
   for(let k=Math.max(0,i-2);k<=Math.min(N-1,i+2);k++){
    const a=layer[k];if(!a)continue;
    const g=clip(a,p);if(!Number.isFinite(g))continue;
    const drift=v<182?0:target.u*Math.min(1,(v-182)/423);
    const turn=i-k-(a.parent?k-a.parent.i:0);
    const score=a.score+Math.hypot(v-a.v,u-a.u)*(.79+g*g*4.6)+.19*turn*turn+Math.abs(u-drift)*.026;
    if(!now[i]||score<now[i].score)now[i]={...p,parent:a,score};
   }
  }
  if(now.every(q=>!q)){saved=null;return null;}
  layer=now;
 }
 let q=layer.filter(Boolean).sort((a,b)=>a.score+Math.abs(a.u-target.u)*8-(b.score+Math.abs(b.u-target.u)*8))[0],chain=[];
 if(Math.abs(q.u-target.u)>19){saved=null;return null;}
 while(q){chain.push(q);q=q.parent;}chain.reverse();
 const m=[chain[0]];
 for(let i=0;i<chain.length-1;){
  let k=i+1;
  for(let j=i+2;j<Math.min(chain.length,i+6);j++){if(clip(chain[i],chain[j],.42)>.42)break;k=j;}
  m.push(chain[k]);i=k;
 }
 if(Math.abs(m.at(-1).u-target.u)>.02){
  // Join onto the landing's dry track from a few metres short of the ramp,
  // but never claim a hidden bridge across a side channel.
  const a=m.at(-2),b={...target,y:H(target.u,target.v)};
  const g=clip(a,b);if(!Number.isFinite(g)){saved=null;return null;}m[m.length-1]=b;
 }
 const points=m.map(p=>({...stillreedSeat(p.u,p.v),...p}));
 const length=points.reduce((s,a,i)=>s+(i?Math.hypot(a.x-points[i-1].x,a.z-points[i-1].z):0),0);
 saved={points,length,grade:Math.max(...m.map((b,i)=>i?clip(m[i-1],b):0)),descent:points[0].y-points.at(-1).y};
 return saved;
}
export function stillreedBankEntry(){
 const a=stillreedSeat(0,26),b=stillreedSeat(0,27);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.083};
}
