import assert from 'node:assert/strict';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
import {buildWindGate,windGateClear} from './arc-windgate.mjs';
const a=buildWindGate();let last,grade=0,count=0;
for(let u=19847;u<19975;u+=.5){
 const p=glassCoilSeat(u,5791);assert(windGateClear(p.x,p.z));
 const h=groundAtWalk(p.x,p.z);
 if(last!==undefined)grade=Math.max(grade,Math.abs(h-last)/.5);
 last=h;count++;
}
assert(grade<.5&&a.receipt.stoneSlices===165&&a.receipt.piers===6);
console.log(JSON.stringify({...a.receipt,clearFootSamples:count,nativeGrade:grade}));a.dispose();
