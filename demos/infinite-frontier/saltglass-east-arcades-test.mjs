import assert from 'node:assert/strict';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
import {saltglassArcadesAllow as clear,buildEastSpitArcades} from './saltglass-east-arcades.mjs';
const a=buildEastSpitArcades();assert(a.receipt.houses===4&&a.receipt.roofTiles===2952&&a.receipt.laidMasonry>1100);
assert(a.root.children[0].geometry.attributes.position.array.every(Number.isFinite));
for(let u=342;u<515;u+=.5){const p=saltglassSeat(u,-620);assert(clear(p.x,p.z));}
for(const v of [-640.4,-635,-632]){const q=saltglassSeat(436,v);assert.equal(clear(q.x,q.z),v!==-640.4);}
a.dispose();console.log(JSON.stringify({...a.receipt,rampRouteClear:true}));
