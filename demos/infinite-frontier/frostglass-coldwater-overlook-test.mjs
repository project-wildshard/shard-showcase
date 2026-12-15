import assert from 'node:assert/strict';
import {buildColdwaterOverlook,coldwaterOverlookClear} from './frostglass-coldwater-overlook.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const o=buildColdwaterOverlook();
assert(o.receipt.stoneBlocks>490&&o.receipt.apronMetres===74&&o.receipt.galleryRoofs===1&&o.receipt.lanterns===8);
assert.equal(o.root.children.length,o.receipt.draws);
for(let d=189;d<280;d+=.25){
 const p=coldwaterStep(d),a=coldwaterStep(d-.28),b=coldwaterStep(d+.28),dx=b.x-a.x,dz=b.z-a.z,k=Math.hypot(dx,dz);
 for(const w of [-3,0,3])assert(coldwaterOverlookClear(p.x+w*dz/k,p.z-w*dx/k),'existing six metre walking corridor');
}
for(const m of o.root.children){assert(m.geometry.boundingSphere.radius<200);assert(m.geometry.attributes.position.array.every(Number.isFinite));}
o.dispose();console.log('Coldwater retaining walk, stone courses, gallery and existing trail clearance passed.');
