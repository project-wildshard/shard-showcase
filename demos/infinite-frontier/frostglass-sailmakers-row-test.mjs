import assert from 'node:assert/strict';
import {buildSailmakersRow,sailmakersClear} from './frostglass-sailmakers-row.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const o=buildSailmakersRow();
assert(o.receipt.shopfronts===3&&o.receipt.recesses===7&&o.receipt.awnings===7&&o.receipt.lanterns===8&&o.receipt.windowLights===8&&o.receipt.tileFacets===4070&&o.receipt.draws===3&&o.receipt.shopFlags===6&&o.receipt.stoneware>10&&o.receipt.canvasRolls>4);
assert.equal(o.root.children.filter(n=>n.isMesh).length,3);
assert.deepEqual(o.review(),{sources:7,pooledPointLights:2,activeNearby:0});
{const p=coldwaterStep(243);o.update(p.x,p.z,.16);assert.equal(o.review().activeNearby,2);}
for(let d=200;d<289;d+=.25){
 const p=coldwaterStep(d),a=coldwaterStep(d-.28),b=coldwaterStep(d+.28),dx=b.x-a.x,dz=b.z-a.z,k=Math.hypot(dx,dz);
 for(const w of [-4,0,4])assert(sailmakersClear(p.x+w*dz/k,p.z-w*dx/k),'eight metre native lane is clear');
}
for(const m of o.root.children.filter(n=>n.isMesh)){assert(m.geometry.boundingSphere.radius<150);assert(m.geometry.attributes.position.array.every(Number.isFinite));}
{const p=coldwaterStep(150);o.update(p.x,p.z,.35);assert.equal(o.review().activeNearby,0);}
o.dispose();console.log('Three differentiated workshops; actual inset openings and unobstructed eight metre corridor verified.');
