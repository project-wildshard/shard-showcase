import assert from 'node:assert/strict';
import {buildLowerHarborBlock,lowerHarborClear,lowerHarborEntry} from './frostglass-lower-harbor-block.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const o=buildLowerHarborBlock(),start=lowerHarborEntry();
assert(o.receipt.houses===8&&o.receipt.roofFlues===5&&o.receipt.smokeDraws===1&&o.receipt.bayEnds===16&&o.receipt.canopyLights===16&&o.receipt.vergeSetts>450&&o.receipt.chippedSetts>=1800&&o.receipt.drainSetts>=550&&o.receipt.serviceGalleries===7&&o.receipt.serviceOpenings===28&&o.receipt.draws===3);
assert(lowerHarborClear(start.x,start.z));
assert(o.root.children.filter(o=>o.isMesh).every(o=>o.geometry.attributes.position.array.every(Number.isFinite)));
for(let m=312;m<450;m+=.25){
 const a=coldwaterStep(m),b=coldwaterStep(m+.2),dx=b.x-a.x,dz=b.z-a.z,k=1/Math.hypot(dx,dz);
 for(const w of [-3.2,0,3.2])assert(lowerHarborClear(a.x+w*dz*k,a.z-w*dx*k));
}
assert(o.setLights(start.x+800,start.z+800)===0&&o.setLights(coldwaterStep(395).x,coldwaterStep(395).z)<=4);
o.dispose();console.log('Eight lower harbor houses and clear 6.4 m coastal corridor verified.');
