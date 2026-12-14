import assert from 'node:assert/strict';
import {makeStillreedVegetation} from './stillreed-vegetation.mjs';
const v=makeStillreedVegetation(),base={...v.status};
v.update(.52,false,true);const air={...v.status};
assert(air.quality==='aerial'&&air.drawnClumps<base.drawnClumps*.43&&air.foliageTriangles<base.foliageTriangles*.14);
assert(air.shorelineClumps===base.shorelineClumps&&air.seedHeadClumps===base.seedHeadClumps&&air.drawBatches===2);
v.update(.80,false,false);assert.deepEqual(v.status,base);v.dispose();
console.log(JSON.stringify({full:base,aerial:air,walkingBudgetRestored:true}));
