import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {gypsumRouteV,gypsumRouteSeat,emberSeat,emberRimPoint,chalkReachSeat,gypsumNorth,gypsumSouth} from './emberbraid-fan-field.mjs';
let length=0,lo=Infinity,hi=-Infinity,grade=0,cross=0,prev;
for(let s=gypsumSouth;s<=gypsumNorth;s+=2){
 const c=gypsumRouteSeat(s),v=gypsumRouteV(s),y=groundAtWalk(c.x,c.z);
 lo=Math.min(y,lo);hi=Math.max(y,hi);
 if(prev){const d=Math.hypot(c.x-prev.x,c.z-prev.z);length+=d;grade=Math.max(grade,Math.abs(y-prev.y)/d);}
 prev={...c,y};
 for(const offset of [-2.1,2.1]){
  const p=emberSeat(s,v+offset),h=groundAtWalk(p.x,p.z);cross=Math.max(cross,Math.abs(h-y)/Math.abs(offset));
 }
}
const a=emberRimPoint(gypsumSouth),b=gypsumRouteSeat(gypsumSouth),c=chalkReachSeat(gypsumNorth),d=gypsumRouteSeat(gypsumNorth);
assert.deepEqual(a,b);assert.deepEqual(c,d);
console.log(JSON.stringify({length,lo,hi,grade,cross,bothEndsMeet:true}));
assert(length>4600&&lo>WATER+55&&grade<.20&&cross<.26);
