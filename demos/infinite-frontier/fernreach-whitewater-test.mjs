import assert from 'node:assert/strict';
import {fernSeat,fernValleyCentre,fernWaterElevation} from './fernreach-fall-line.mjs';
import {groundAtWalk} from './world.mjs';
import {buildFernreachWhitewater} from './fernreach-whitewater.mjs';
let minimum=Infinity,max=0;
for(let v=-1740;v<1740;v+=7.3){
 const {x,z}=fernSeat(fernValleyCentre(v),v),depth=fernWaterElevation(v)-groundAtWalk(x,z);
 minimum=Math.min(minimum,depth);max=Math.max(max,depth);
}
const a=buildFernreachWhitewater();
assert(minimum>.24&&max<.62&&a.receipt.sections===1360);
assert(a.root.children[0].geometry.attributes.position.array.every(Number.isFinite));
a.tick(7);assert(a.flowClock===7);a.dispose();
console.log(JSON.stringify({...a.receipt,minNativeDepth:minimum,maxNativeDepth:max}));
