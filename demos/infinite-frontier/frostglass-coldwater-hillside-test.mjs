import assert from 'node:assert/strict';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {hillsideClear,buildColdwaterHillside} from './frostglass-coldwater-hillside.mjs';
const r=buildColdwaterHillside();assert(r.receipt.roofMasses===7&&r.receipt.roofProfiles===3&&r.receipt.draws===2);
for(let m=95;m<340;m+=.75){const p=coldwaterStep(m);assert(hillsideClear(p.x,p.z));}
console.log(JSON.stringify(r.receipt));r.dispose();
