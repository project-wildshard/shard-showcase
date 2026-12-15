import assert from 'node:assert/strict';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {buildHarborLoading,harborLoadingClear,harborLoadingNear} from './frostglass-lower-harbor-loading.mjs';
const a=buildHarborLoading(),o=a.receipt;
assert(o.draws===1&&o.stagingBays===6&&o.loadingCarts===2&&o.cartSpokes===36&&o.baskets>=12&&o.ropeCoils>=8);
const s=coldwaterStep(385);
assert(harborLoadingNear(s.x,s.z)&&!harborLoadingNear(s.x+1500,s.z));
for(let d=332;d<=427;d+=.15){
 const a=coldwaterStep(d),b=coldwaterStep(d+.35),dx=b.x-a.x,dz=b.z-a.z,f=1/Math.hypot(dx,dz);
 for(const w of [-3.2,0,3.2])assert(harborLoadingClear(a.x+w*dz*f,a.z-w*dx*f));
}
for(const mesh of a.root.children){
 assert(mesh.geometry.attributes.position.count<78000);
 assert(mesh.geometry.attributes.position.array.every(Number.isFinite));
}
a.dispose();console.log(o);
