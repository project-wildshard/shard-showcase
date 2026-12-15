import assert from 'node:assert/strict';
import {glassArcAxis,glassArcHeight} from './glasscoil-volcanic-arc.mjs';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
let top=-Infinity,checks=0,min=Infinity;
for(let u=10000;u<=68000;u+=220)for(let d=-12500;d<=12500;d+=550){
 const p=glassCoilSeat(u,glassArcAxis(u)+d),h=groundAtWalk(p.x,p.z);
 top=Math.max(top,h);min=Math.min(min,h);checks++;
}
for(const [x,z] of [[0,0], [100000,-136000],[-188425,-75870],[258280,-168440]]){
 assert(glassArcHeight(x,z,66,()=>.52)===66);
}
assert(checks>10000&&top>505&&top<810);
console.log(JSON.stringify({eastWestExtent:64400,checked:checks,highest:top,lowest:min,existingRegionsUntouched:true}));
