import assert from 'node:assert/strict';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {buildColdwaterThreshold,coldwaterThresholdClear,coldwaterThresholdSeat} from './frostglass-coldwater-threshold.mjs';
const mesh=buildColdwaterThreshold();
assert(mesh.receipt.masses===3&&mesh.receipt.draws===17&&mesh.receipt.coveredOpeningMetres>10);
for(let u=126;u<225;u+=.75){
 const p=coldwaterStep(u);assert(coldwaterThresholdClear(p.x,p.z),JSON.stringify({u,p}));
}
for(const s of [-13,13]){const p=coldwaterThresholdSeat(s,2);assert(!coldwaterThresholdClear(p.x,p.z));}
console.log(JSON.stringify(mesh.receipt));mesh.dispose();
