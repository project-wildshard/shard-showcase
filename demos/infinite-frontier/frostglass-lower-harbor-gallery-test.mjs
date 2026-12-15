import assert from 'node:assert/strict';
import{buildLowerHarborGallery,lowerHarborGalleryClear}from'./frostglass-lower-harbor-gallery.mjs';
import{coldwaterStep}from'./frostglass-inlet-field.mjs';
const g=buildLowerHarborGallery(),o=g.receipt;
assert(o.length>=23&&o.length<=29&&o.heightAtStreet>=5.4&&o.pillars===4&&o.litLanterns===6&&o.closedEave&&o.walkBelow);
for(let d=374;d<429;d+=.2){
 const p=coldwaterStep(d),q=coldwaterStep(d+.28),s=Math.hypot(p.x-q.x,p.z-q.z);
 for(const n of [-3.1,0,3.1])assert(lowerHarborGalleryClear(p.x+(q.z-p.z)*n/s,p.z-(q.x-p.x)*n/s));
}
assert(g.root.children.every(m=>m.geometry.attributes.position.array.every(Number.isFinite)));
g.dispose();console.log(o);
