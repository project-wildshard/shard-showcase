import assert from 'node:assert/strict';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
import {buildVaultSill,sillAllows} from './arc-vault-sill.mjs';
const a=buildVaultSill();
assert(a.receipt.setts===1280&&a.receipt.surveyRings===3&&a.receipt.azimuthTicks===72);
let last,g=0,n=0,lo=Infinity;
for(let u=25277;u<=25411;u+=.45){
 const p=glassCoilSeat(u,4528),y=groundAtWalk(p.x,p.z);assert(sillAllows(p.x,p.z));lo=Math.min(lo,y);
 if(last!==undefined)g=Math.max(g,Math.abs(y-last)/.45);
 last=y;n++;
}
assert(lo>690&&g<.52);
console.log(JSON.stringify({...a.receipt,walkwayChecks:n,minimumAltitude:lo,maxGrade:g}));a.dispose();
