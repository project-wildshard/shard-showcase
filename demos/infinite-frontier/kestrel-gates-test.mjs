import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {kestrelCenter,kestrelSeat,kestrelArrival,isKestrelGates} from './kestrel-gates.mjs';
const H=(s,t)=>{const p=kestrelSeat(s,kestrelCenter(s)+t);return groundAtWalk(p.x,p.z);};
const a=kestrelArrival();assert(isKestrelGates(a.x,a.z));
const samples=[-1890,-496,1360].map(s=>({s,floor:H(s,0),west:H(s,-375),east:H(s,378)}));
assert(samples.every(x=>Math.min(x.west,x.east)-x.floor>185),JSON.stringify(samples));
let maxGrade=0,span=0,p;
for(let s=-3220;s<=3220;s+=5){
 const now={...kestrelSeat(s,kestrelCenter(s)),y:H(s,0)};
 if(p){const d=Math.hypot(p.x-now.x,p.z-now.z);span+=d;maxGrade=Math.max(maxGrade,Math.abs(now.y-p.y)/d);}
 p=now;
}
assert(span>6400&&maxGrade<.71,JSON.stringify({span,maxGrade}));
console.log({span,maxGrade,samples});
