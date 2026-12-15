import assert from 'node:assert/strict';
import {emberDescentLocalPoint,emberDescentAt,emberSeat,EMBER_DESCENT_LENGTH,EMBER_SAFFRON_BAR} from './emberbraid-fan-field.mjs';
import {WATER,groundAtWalk} from './world.mjs';
const h=p=>groundAtWalk(p.x,p.z);
let slope=0,start,end,prev,count=0;
for(let t=0;t<EMBER_DESCENT_LENGTH;t+=1){
 const a=emberDescentLocalPoint(t),p=emberSeat(a.s,a.v),y=h(p),q=emberDescentAt(a.s,a.v);
 assert(y>WATER+5&&q.dist<.001);
 if(prev!==undefined)slope=Math.max(slope,Math.abs(y-prev));
 start??=y;end=y;prev=y;count++;
}
assert(count>1380&&start-end>94&&slope<.59&&h(EMBER_SAFFRON_BAR)>WATER+5);
console.log(JSON.stringify({metres:EMBER_DESCENT_LENGTH,descent:start-end,routeSamples:count,steepestOneMetreSample:slope,dry:true}));
