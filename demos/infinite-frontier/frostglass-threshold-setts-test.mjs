import assert from 'node:assert/strict';
import {buildThresholdSetts,thresholdSettsNear} from './frostglass-threshold-setts.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const r=buildThresholdSetts(),p=coldwaterStep(179);
assert(r.receipt.stones>400&&r.receipt.verges>150&&r.receipt.plants>70&&r.receipt.draws===2&&thresholdSettsNear(p.x,p.z)&&!thresholdSettsNear(0,0));
console.log(JSON.stringify(r.receipt));r.dispose();
