import assert from 'node:assert/strict';
import {buildChartRelay,chartRelayClear,CHART_RELAY} from './frostglass-chart-relay.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const o=buildChartRelay(),q=o.receipt;
assert(q.tiers===2&&q.faces===8&&q.heightMetres===26.8&&q.litPanes===96&&q.shinglePanels===3456&&q.groundSocketDepth>2);
assert(!chartRelayClear(CHART_RELAY.x,CHART_RELAY.z));assert.equal(q.draws,o.root.children.length);
for(let d=195;d<350;d+=.25){const p=coldwaterStep(d);assert(chartRelayClear(p.x,p.z));}
for(const m of o.root.children)assert(m.geometry.attributes.position.array.every(Number.isFinite));
o.dispose();console.log('Coldwater chart relay topology, grounding, route, and disposal passed');
