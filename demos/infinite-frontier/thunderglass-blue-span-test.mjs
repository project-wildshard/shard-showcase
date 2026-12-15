import assert from 'node:assert/strict';
import {BLUE_SPAN,blueSpanSeat,blueSpanClear,blueSpanFloor} from './thunderglass-basin-field.mjs';
import {groundAtWalk} from './world.mjs';
import {buildBlueFaultspan} from './thunderglass-blue-span.mjs';
const b=buildBlueFaultspan(),D=BLUE_SPAN.deck;let change=0,last=null,under=Infinity;
for(let i=-38;i<=38;i+=.125){
 const a=blueSpanSeat(i),y=groundAtWalk(a.x,a.z),f=blueSpanFloor(a.x,a.z,y,D);
 if(last!==null)change=Math.max(change,Math.abs(f-last));last=f;
 if(Math.abs(i)<25)under=Math.min(under,y);
 assert(blueSpanClear({...a,y:D},a.x,a.z));
}
const a=blueSpanSeat(0),x=blueSpanSeat(0,3.35);assert(!blueSpanClear({...a,y:D},x.x,x.z));
assert(change<1.06&&D-under>23&&b.receipt.arches===2);
console.log(JSON.stringify({span:b.receipt.span,clearance:D-under,maxStep:change,walkingRails:true,arches:b.receipt.arches}));b.dispose();
