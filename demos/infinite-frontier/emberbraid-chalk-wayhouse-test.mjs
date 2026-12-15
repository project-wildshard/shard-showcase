import assert from 'node:assert/strict';
import {emberSeat,chalkReachSeat,chalkBench} from './emberbraid-fan-field.mjs';
import {groundAtWalk} from './world.mjs';
import {buildChalkWayhouse,chalkWayhouseFloor,chalkWayhouseClear,chalkWayhouseReviewTarget,chalkWayhouseStep} from './emberbraid-chalk-wayhouse.mjs';
const h=buildChalkWayhouse();let rise=0,a=null;
for(let v=chalkBench(8917)+1;v>=chalkBench(8917)-17;v-=.1){
 const p=emberSeat(8917,v),bed=groundAtWalk(p.x,p.z),y=chalkWayhouseFloor(p.x,p.z,bed);
 assert(chalkWayhouseClear({y},p.x,p.z));
 if(a!==null)rise=Math.max(rise,y-a);a=y;
}
for(let s=8880;s<8975;s+=.5){
 const p=chalkReachSeat(s),y=groundAtWalk(p.x,p.z);assert(chalkWayhouseFloor(p.x,p.z,y)===y);
}
const target=chalkWayhouseReviewTarget();assert(chalkWayhouseFloor(target.x,target.z,0)===h.receipt.deckY);
const outside=chalkWayhouseStep();assert(chalkWayhouseFloor(outside.x,outside.z,0)===h.receipt.deckY-.14);
assert(rise<.46&&h.receipt.posts===6&&h.receipt.rafters===26);h.dispose();
console.log(JSON.stringify({trailUnaffected:true,maxStep:rise,...h.receipt}));
