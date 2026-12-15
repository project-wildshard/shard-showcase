import assert from 'node:assert/strict';
import {chartCourtBench,chartCourtEntry,chartCourtDistance,chartCourtClear,buildChartCourt} from './frostglass-chart-quay-court.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const a=buildChartCourt();assert(a.receipt.slabs>700&&a.receipt.approachFlags===72&&a.receipt.basinSegments===24);
assert(chartCourtDistance(chartCourtBench.x,chartCourtBench.z)<.75);assert(chartCourtClear(chartCourtBench.x,chartCourtBench.z));
assert(chartCourtClear(chartCourtEntry.x,chartCourtEntry.z));
for(let k=290;k<350;k+=.125){const p=coldwaterStep(k);assert(chartCourtClear(p.x,p.z));}
a.dispose();console.log('Chart Court portal, actual walk entry, pool containment and existing trail pass.');
