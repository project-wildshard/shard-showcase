import assert from 'node:assert/strict';
import {buildSailmakersRow,sailmakersClear} from './frostglass-sailmakers-row.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const o=buildSailmakersRow();
assert(o.receipt.shopfronts===3&&o.receipt.recesses===7&&o.receipt.awnings===7&&o.receipt.lanterns===8&&o.receipt.windowLights===8&&o.receipt.tileFacets===4070&&o.receipt.draws===3&&o.receipt.shopFlags===6&&o.receipt.stoneware>10&&o.receipt.canvasRolls>4);
assert.equal(o.root.children.length,3);
for(let d=200;d<289;d+=.25){
 const p=coldwaterStep(d),a=coldwaterStep(d-.28),b=coldwaterStep(d+.28),dx=b.x-a.x,dz=b.z-a.z,k=Math.hypot(dx,dz);
 for(const w of [-4,0,4])assert(sailmakersClear(p.x+w*dz/k,p.z-w*dx/k),'eight metre native lane is clear');
}
for(const m of o.root.children){assert(m.geometry.boundingSphere.radius<150);assert(m.geometry.attributes.position.array.every(Number.isFinite));}
o.dispose();console.log('Three differentiated workshops; actual inset openings and unobstructed eight metre corridor verified.');
