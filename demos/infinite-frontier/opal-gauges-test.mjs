import assert from 'node:assert/strict';
import {opalGaugeEntry,opalGauges} from './opal-gauge-field.mjs';
import {opalGaugeAt,opalGaugeClear,buildOpalGauges} from './opal-gauges.mjs';
import {opalWaterAt} from './opal-terraces.mjs';
const [first]=opalGauges,p=opalGaugeEntry(),g=buildOpalGauges([first.id]);
assert(opalGaugeAt(first.x,first.z).id===first.id&&!opalGaugeClear(first.x,first.z)&&!opalGaugeAt(p.x,p.z));
assert(opalGauges.every(q=>!opalWaterAt(q.x,q.z))&&g.receipt.opalGaugeStations===3);
assert(g.marked().length===1&&g.trace(opalGauges[1].id)&&g.marked().length===2);
console.log(g.receipt);g.dispose();
