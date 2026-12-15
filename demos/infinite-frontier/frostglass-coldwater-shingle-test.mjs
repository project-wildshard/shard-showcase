import assert from 'node:assert/strict';
import {buildColdwaterShingle,coldwaterShingleNear} from './frostglass-coldwater-shingle.mjs';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
const a=buildColdwaterShingle(),p=frostglassSeat(573,-722);
assert(a.receipt.shale>1100&&a.receipt.tufts>=140&&a.receipt.draws===2&&coldwaterShingleNear(p.x,p.z)&&!coldwaterShingleNear(0,0));
console.log(JSON.stringify(a.receipt));a.dispose();
