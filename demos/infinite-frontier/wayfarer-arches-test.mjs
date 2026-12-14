import assert from 'node:assert/strict';
import {createWayfarerArches,ford} from './wayfarer-arches.mjs';
import {height,riverX} from './world.mjs';
const a=createWayfarerArches();
assert(a.mesh.geometry.attributes.position.count>2100&&a.receipt.vaults===5&&a.receipt.piers===6);
assert.equal(a.receipt.terrainSampledSeats,54);
assert(ford.deck>height(ford.east,ford.z)&&ford.deck>height(ford.west,ford.z));
assert.equal(ford.x,riverX(ford.z));
console.log(JSON.stringify({ford,...a.receipt}));
