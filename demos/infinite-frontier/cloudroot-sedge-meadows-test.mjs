import assert from 'node:assert/strict';
import {buildCloudSedgeMeadows} from './cloudroot-sedge-meadows.mjs';
import {cloudFallSeat} from './cloudroot-vale.mjs';
const m=buildCloudSedgeMeadows(),a=cloudFallSeat(),r=m.receipt;
m.tick(13,a.x,a.z,0);
assert(r.sedgeTufts>3300&&r.sedgeBlades>=r.sedgeTufts*4&&r.sedgeSeedHeads>30&&m.visible()>=1&&m.visible()<=4,JSON.stringify(r));
m.tick(14,a.x,a.z,250);assert(m.visible()===0);
console.log(r);m.dispose();
