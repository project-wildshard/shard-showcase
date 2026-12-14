import assert from 'node:assert/strict';
import {saltglassSeat as at} from './saltglass-archipelago-field.mjs';
import {saltglassTransit} from './saltglass-transit-ledger.mjs';
const from=at(-383,-620),to=at(337,-620),jump=saltglassTransit(from,true);
jump.advance(to);assert(!jump.reachedEast(1));assert.equal(saltglassTransit(to,false),undefined);
const path=saltglassTransit(from,true);
for(let u=-381;u<=337;u+=2)path.advance(at(u,-620));
assert(!path.reachedEast(0));assert(path.reachedEast(1));
console.log(JSON.stringify({journeyMetres:720,nativeTestPending:true,instantJumpRejected:true}));
