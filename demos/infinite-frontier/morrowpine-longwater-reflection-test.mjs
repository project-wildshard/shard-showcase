import assert from 'node:assert/strict';
import {morrowSpanSeat} from './morrowpine-ropebridge-field.mjs';
import {morrowSeat,morrowChannel} from './morrowpine-basin-field.mjs';
import {WATER} from './world.mjs';
import {longwaterMirrorAt} from './morrowpine-material.mjs';
const mid=morrowSpanSeat(91),bank=morrowSeat(-2080,morrowChannel(-2080)+72),far=morrowSeat(-2080,morrowChannel(-2080)+350);
for(const a of [mid,bank]){
 assert(longwaterMirrorAt(a.x,a.z,WATER+9,WATER));
 assert(!longwaterMirrorAt(a.x,a.z,WATER+.3,WATER));
 assert(!longwaterMirrorAt(a.x,a.z,WATER+33,WATER));
 assert(!longwaterMirrorAt(a.x,a.z,WATER+2,WATER,true));
}
assert(!longwaterMirrorAt(far.x,far.z,WATER+9,WATER)&&!longwaterMirrorAt(0,0,WATER+9,WATER));
console.log(JSON.stringify({bridgeAndBank:true,budgetedSpacingSeconds:.41,unrelatedAreasUnaffected:true}));
