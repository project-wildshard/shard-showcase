import assert from 'node:assert/strict';
import {buildLowerHarborBlock,lowerHarborClear,lowerHarborEntry} from './frostglass-lower-harbor-block.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const o=buildLowerHarborBlock(),start=lowerHarborEntry();
assert.deepEqual(o.receipt,{houses:8,workingBays:12,loftWindows:21,roofPanels:4352,slateFlags:1030,draws:3});
assert(lowerHarborClear(start.x,start.z));
assert(o.root.children.every(o=>o.geometry.attributes.position.array.every(Number.isFinite)));
for(let m=312;m<450;m+=.25){
 const a=coldwaterStep(m),b=coldwaterStep(m+.2),dx=b.x-a.x,dz=b.z-a.z,k=1/Math.hypot(dx,dz);
 for(const w of [-3.2,0,3.2])assert(lowerHarborClear(a.x+w*dz*k,a.z-w*dx*k));
}
o.dispose();console.log('Eight lower harbor houses and clear 6.4 m coastal corridor verified.');
