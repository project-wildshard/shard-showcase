import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {buildCloudFallstone,cloudFallstoneNear} from './cloudroot-fallstone.mjs';
import {cloudFallSeat} from './cloudroot-vale.mjs';
const m=buildCloudFallstone(),a=cloudFallSeat();assert(cloudFallstoneNear(a.x,a.z));
assert.deepEqual(m.receipt,{fallsRockLedges:4,fallsRockFacets:3840,fallsMistPuffs:24});
m.tick(12,new PerspectiveCamera);assert.equal(m.state().mistClock,12);
assert(m.root.children[0].geometry.attributes.position.array.every(Number.isFinite));
console.log(m.receipt);m.dispose();
