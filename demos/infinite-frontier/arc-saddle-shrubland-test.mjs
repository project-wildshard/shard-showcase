import {glassCoilSeat} from './glasscoil-caldera.mjs';
import assert from 'node:assert/strict';
import {makeSaddlePlants,buildSaddlePlants} from './arc-saddle-shrubland.mjs';
const a=makeSaddlePlants(),b=buildSaddlePlants();assert(a.length>1000&&a.length<2900);
assert(a.every(q=>Math.abs(q.v)>=11&&!(Math.abs(q.u)<104&&Math.abs(q.v)<28)));
const p=glassCoilSeat(19912,5791);b.update(p.x,p.z);
assert(b.receipt.plants===a.length&&b.showing>8&&b.showing<30&&b.receipt.groups>b.showing);
console.log(JSON.stringify({...b.receipt,walkwayPlants:0}));b.dispose();
