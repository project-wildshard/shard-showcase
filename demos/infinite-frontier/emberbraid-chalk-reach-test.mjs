import assert from 'node:assert/strict';
import {EMBER_CHALK_MARK,emberQuarryFlightEntry,chalkReachSeat,emberBranches,emberSeat} from './emberbraid-fan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {continentalLandmarks} from './frontier-atlas-model.mjs';
const a=emberQuarryFlightEntry(),b=EMBER_CHALK_MARK,d=Math.hypot(a.x-b.x,a.z-b.z);
let prev=null,max=0,lo=Infinity,hi=-Infinity;
for(let s=8775;s<9455;s+=2){
 const p=chalkReachSeat(s),h=groundAtWalk(p.x,p.z);
 lo=Math.min(lo,h);hi=Math.max(hi,h);
 if(prev!==null)max=Math.max(max,Math.abs(h-prev)/2);prev=h;
 const q=emberSeat(s,emberBranches(s)[0].v);
 assert(groundAtWalk(q.x,q.z)<WATER-4);
}
assert(d>8500&&lo>91&&hi<114&&max<.07&&continentalLandmarks.some(x=>x.id===b.id));
console.log(JSON.stringify({namedAirRouteMetres:d,benchMetres:680,minimumBenchHeight:lo,maximumBenchHeight:hi,maxGrade:max,riverStillWet:true}));
