import {groundAtWalk,WATER} from './world.mjs';
import {skyrimeSeat} from './skyrime-glacial-trough.mjs';
import {skyrimeSeracSites} from './skyrime-seracs.mjs';
const clamp=(a,b,x)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
let stored;
export function planSkyrimeMoraine(){
 if(stored!==undefined)return stored;
 const stones=skyrimeSeracSites(),H=(u,v)=>{const p=skyrimeSeat(u,v);return groundAtWalk(p.x,p.z);};
 const count=52,w=7.1,N=92,j0=26,v0=25;
 function edge(a,b,limit=.47){
  const d=Math.hypot(a.u-b.u,a.v-b.v),n=Math.ceil(d/1.3);let yy=a.y,g=0;
  for(let i=1;i<=n;i++){
   const t=i/n,u=mix(a.u,b.u,t),v=mix(a.v,b.v,t),p=skyrimeSeat(u,v),h=groundAtWalk(p.x,p.z);
   if(h<WATER+8||stones.some(x=>Math.hypot(x.x-p.x,x.z-p.z)<x.w+2.8))return Infinity;
   g=Math.max(g,Math.abs(h-yy)*n/d);if(g>limit)return Infinity;yy=h;
  }
  return g;
 }
 let prior=Array(count+1).fill(null);prior[j0]={u:0,v:v0,y:H(0,v0),i:j0,parent:null,rank:0};
 for(let j=1;j<=N;j++){
  const next=Array(count+1).fill(null),v=v0+j*w;
  for(let i=0;i<=count;i++){
   const u=(i-j0)*5.8,route=v<115?0:61*Math.sin((v-145)*.00641)-37*Math.sin((v-105)*.0077),y=H(u,v),q={u,v,y,i};
   if(v<102&&Math.abs(u)>20||y<91||y>207)continue;
   for(let k=Math.max(0,i-2);k<=Math.min(i+2,count);k++){
    const b=prior[k];if(!b)continue;
    const pitch=edge(b,q);if(!Number.isFinite(pitch))continue;
    const turn=i-k-(b.parent?k-b.parent.i:0);
    const rank=b.rank+Math.hypot(u-b.u,v-b.v)*( .66+pitch*pitch*4.88 )+.077*Math.abs(u-route)+.19*Math.abs(turn)+.18*turn*turn;
    if(!next[i]||rank<next[i].rank)next[i]={...q,parent:b,rank};
   }
  }
  if(next.every(q=>!q)){stored=null;return stored;}
  prior=next;
 }
 let pick=prior.filter(Boolean).sort((a,b)=>a.rank-b.rank)[0],nodes=[];
 while(pick){nodes.push(pick);pick=pick.parent;}nodes.reverse();
 const coarse=[nodes[0]];
 for(let j=0;j<nodes.length-1;){
  let k=j+1;
  for(let m=j+2;m<Math.min(nodes.length,j+7);m++){if(edge(nodes[j],nodes[m],.44)>.44)break;k=m;}
  coarse.push(nodes[k]);j=k;
 }
 const points=coarse.map(({u,v,y})=>({...skyrimeSeat(u,v),u,v,y}));
 const length=points.reduce((a,p,i)=>a+(i?Math.hypot(p.x-points[i-1].x,p.z-points[i-1].z):0),0);
 stored={points,length,peakGrade:Math.max(...coarse.map((q,i)=>i?edge(coarse[i-1],q):0)),heightLost:points[0].y-points.at(-1).y};
 return stored;
}
export function skyrimeTrailEntry(){
 const a=skyrimeSeat(0,25),b=skyrimeSeat(0,26);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.035};
}
