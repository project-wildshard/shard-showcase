import assert from 'node:assert/strict';
import {buildQuinceCourts,quinceCourtsClear} from './frostglass-quince-courts.mjs';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
const g=buildQuinceCourts();assert.deepEqual(g.receipt,{trees:7,leaves:10710,mainBranches:119,draws:2,allGrounded:true});
for(let d=189;d<370;d+=.3){const p=coldwaterStep(d);assert(quinceCourtsClear(p.x,p.z));}
for(const m of g.root.children)assert(m.geometry.attributes.position.array.every(Number.isFinite));
g.dispose();
