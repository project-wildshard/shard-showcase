import assert from 'node:assert/strict';
import {coldwaterCedarSites,buildColdwaterCedars} from './frostglass-coldwater-cedars.mjs';
import {WATER,groundAtWalk} from './world.mjs';
import {coldwaterAt} from './frostglass-inlet-field.mjs';
const a=coldwaterCedarSites(),r=buildColdwaterCedars();
assert(a.length>=13&&r.receipt.draws===2&&r.receipt.triangles<90000);
for(const z of a){assert(groundAtWalk(z.x,z.z)>WATER+1);const lane=coldwaterAt(z.s,z.v);assert(!lane||lane.d>=8.3);}
console.log(JSON.stringify(r.receipt));r.dispose();
