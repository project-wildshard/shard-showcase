import assert from 'node:assert/strict';
import {buildCinderKilnQuarter,cinderKilnsClear} from './cinder-kiln-quarter.mjs';
import {cinderBasinSeat} from './cinder-basin-field.mjs';
const k=buildCinderKilnQuarter();
assert(k.stats.vaults===2&&k.stats.ovenCount===4&&k.stats.roofTiles===1520);
for(const q of k.root.children)assert(q.geometry.attributes.position.array.every(Number.isFinite)&&q.geometry.attributes.normal.array.every(Number.isFinite));
let prev=cinderBasinSeat(0,20);
for(let v=20;v<74;v+=.3){const q=cinderBasinSeat(0,v);assert(cinderKilnsClear(prev,q.x,q.z));prev=q;}
const from=cinderBasinSeat(8,55.5),target=cinderBasinSeat(13.69,58.60);
assert(!cinderKilnsClear(from,target.x,target.z));
k.dispose();
console.log(JSON.stringify({walkThroughAxleClear:true,...k.stats}));
