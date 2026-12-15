import assert from 'node:assert/strict';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
import {CINDERWAY_LENGTH,cinderwayPoint,cinderwayNear} from './arc-cinderway.mjs';
let prior,grade=0,min=Infinity,max=-Infinity,count=0;
for(let t=6;t<CINDERWAY_LENGTH-6;t+=1.3){
 const q=cinderwayPoint(t),p=glassCoilSeat(q.u,q.v),h=groundAtWalk(p.x,p.z);
 if(prior!==undefined)grade=Math.max(grade,Math.abs(h-prior)/1.3);
 assert(cinderwayNear(q.u,q.v).distance<.002);
 prior=h;min=Math.min(min,h);max=Math.max(max,h);count++;
}
assert(grade<.48&&count>2000&&max-min>125);
console.log(JSON.stringify({length:CINDERWAY_LENGTH,maxGrade:grade,physicalRise:max-min,nativeGroundSamples:count}));
