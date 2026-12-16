import assert from 'node:assert/strict';
import {buildHarborNetRacks,harborNetRacksNear} from './frostglass-harbor-net-racks.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const a=buildHarborNetRacks(),r=a.receipt,g=a.root.children[0].geometry;
assert(r.frames===4&&r.floats===26&&r.ropeMetres>=500&&r.draws===1&&r.terrainAnchored);
assert(g.attributes.position.count<88000&&g.attributes.position.array.every(Number.isFinite));
const q=coldwaterStep(400);
assert(harborNetRacksNear(q.x,q.z)&&!harborNetRacksNear(q.x+2000,q.z));
a.dispose();console.log(JSON.stringify(r));
