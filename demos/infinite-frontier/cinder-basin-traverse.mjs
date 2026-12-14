import {groundAtWalk,WATER} from './world.mjs';
import {cinderBasinLocal,cinderBasinSeat} from './cinder-basin-field.mjs';
import {cinderPrismSites} from './cinder-basin-prisms.mjs';
const dx=6,dv=6.3,mid=39,rows=93,width=mid*2+1;
const mix=(a,b,t)=>a+(b-a)*t;
let result;
export function findCinderRimTrail(){
 if(result!==undefined)return result;
 const basalt=cinderPrismSites(),H=(u,v)=>{const p=cinderBasinSeat(u,v);return groundAtWalk(p.x,p.z);};
 function trace(a,p,tLimit=.53){
  const d=Math.hypot(p.u-a.u,p.v-a.v),n=Math.max(3,Math.ceil(d/1.55));
  let y=a.y,peak=0;
  for(let i=1;i<=n;i++){
   const t=i/n,u=mix(a.u,p.u,t),v=mix(a.v,p.v,t),w=cinderBasinSeat(u,v),h=groundAtWalk(w.x,w.z);
   if(h<WATER+2.65||basalt.some(q=>Math.hypot(w.x-q.x,w.z-q.z)<q.r+3.1))return Infinity;
   const g=Math.abs(h-y)*n/d;if(g>tLimit)return Infinity;peak=Math.max(peak,g);y=h;
  }
  return peak;
 }
 let q=Array(width).fill(null);
 q[mid]={u:0,v:25,y:H(0,25),index:mid,parent:null,score:0};
 for(let i=1;i<rows;i++){
  const map=Array(width).fill(null),v=25+i*dv;
  for(let j=0;j<width;j++){
   const u=(j-mid)*dx;
   if((v<82&&Math.abs(u)>31)||(v>565&&Math.abs(u)>81))continue;
   const y=H(u,v),p={u,v,y,index:j};
   if(y<WATER+2.5||y>146)continue;
   for(let k=Math.max(0,j-2);k<=Math.min(width-1,j+2);k++){
    const a=q[k];if(!a)continue;
    if(Math.abs(p.y-a.y)>.54*Math.hypot(u-a.u,v-a.v))continue;
    const g=trace(a,p);if(!Number.isFinite(g))continue;
    const turn=j-k-(a.parent?a.index-a.parent.index:0);
    const weight=a.score+Math.hypot(dv,dx*(j-k))*(.67+g*g*3.6)+Math.abs(u)*.036+turn*turn*.60+Math.abs(g)*.17;
    if(!map[j]||weight<map[j].score)map[j]={...p,parent:a,score:weight};
   }
  }
  if(map.every(a=>!a)){result=null;return result;}
  q=map;
 }
 let a=q.filter(Boolean).sort((a,b)=>a.score+.5*Math.abs(a.u)-b.score-.5*Math.abs(b.u))[0],nodes=[];
 while(a){nodes.push(a);a=a.parent;}nodes.reverse();
 const trim=[nodes[0]];
 for(let i=0;i<nodes.length-1;){
  let last=i+1;
  for(let j=i+2;j<Math.min(nodes.length,i+7);j++){if(trace(nodes[i],nodes[j],.48)>.48)break;last=j;}
  trim.push(nodes[last]);i=last;
 }
 const points=trim.map(({u,v,y})=>({...cinderBasinSeat(u,v),u,v,y}));
 const length=points.reduce((a,p,i)=>a+(i?Math.hypot(p.x-points[i-1].x,p.z-points[i-1].z):0),0);
 result={points,length,verticalSpan:Math.max(...points.map(a=>a.y))-Math.min(...points.map(a=>a.y)),
  maxGrade:Math.max(...trim.map((b,i)=>i?trace(trim[i-1],b):0))};return result;
}
export function cinderTrailEntry(){
 const a=cinderBasinSeat(0,25),b=cinderBasinSeat(0,26);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.033};
}
