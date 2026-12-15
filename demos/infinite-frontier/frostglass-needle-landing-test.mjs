import {Box3} from 'three';
import assert from 'node:assert/strict';
import{buildNeedleLanding,needleLandingClear}from'./frostglass-needle-landing.mjs';
import{frostQuaySeat}from'./frostglass-inlet-field.mjs';
const o=buildNeedleLanding();
assert(o.receipt.talusAtWaterline>=50&&o.receipt.talusOnSlope===0&&o.receipt.draws===4);
assert(o.receipt.pierToCourtyard&&o.receipt.shoreHouses===2&&o.receipt.plankToStoneTiles>350&&o.receipt.gateSpan>8&&o.receipt.workingFronts&&o.receipt.baskets===12&&o.receipt.porchLights===2);
assert(o.root.children.filter(m=>m.isMesh).every(m=>m.geometry.attributes.position.array.every(Number.isFinite)));
o.root.updateMatrixWorld(true);
const roof=new Box3().setFromObject(o.root.children.filter(a=>a.isMesh)[1]);
assert(roof.max.y>17&&roof.min.y>9&&roof.max.y<23,'The gate and house roofs must be above the pier and courtyard in world space');
const gate=frostQuaySeat(1,-8.2,0);
assert(roof.min.x<gate.x&&roof.max.x>gate.x&&roof.min.z<gate.z&&roof.max.z>gate.z,'The roof covers the gate position');
for(let u=-23;u<53;u+=.25)for(const w of [-2.5,0,2.5]){
 const p=frostQuaySeat(1,u,w);assert(needleLandingClear(p.x,p.z),`A five-metre lane from dock through court remains clear at ${u}.`);
}
const p=frostQuaySeat(1,-8.2,4.64);assert(!needleLandingClear(p.x,p.z),'Gate post has a real obstacle');
o.dispose();console.log('Needle arrival: six-pier-span approach, 5 m central walking lane, real gate obstacles.');
