import assert from 'node:assert/strict';
import * as T from 'three';
import {planWestCivicWatercourse} from './west-civic-watercourse-walk.mjs';
import {throughTownExperience} from './wildshard-through-town-play.mjs';
import {resolveWildshardWorkingDistricts} from './wildshard-working-district-presets.mjs';

const scene=new T.Scene(),floor=()=>.08;
const a=throughTownExperience(scene,floor,floor,{totalTourMeters:229.15},{watercourt:true});
const old=planWestCivicWatercourse(floor,{fromWestGate:true});
let checked=0;
for(const s of old.states){
 if(s.z<2.41)continue;
 const h=a.surface(s.x,s.z);
 assert(h!==null&&Math.abs(h-s.y)<1e-8,JSON.stringify(s));
 checked++;
}
assert(checked>410&&a.proof.originalWatercourtFork);
assert.equal(a.surface(-40,40),null,'No water standing off the bridge.');
assert(Number.isFinite(a.surface(-40,34.02)),'Keep the signed bridge deck.');
assert.equal(a.surface(-48,27),null,'Keep the original pump obstruction.');
assert.equal(a.surface(-45.19,27.83),.231,'Keep the original workroom floor.');
const vanilla=throughTownExperience(scene,floor,floor,{totalTourMeters:229.15});
assert.equal(vanilla.surface(-45.19,27.83),null,'Existing journey remains nonforking.');
const opts=resolveWildshardWorkingDistricts('?preset=wildshard-journey-via-watercourt');
for(const f of ['working-watercourt','pump-workroom','wildshard-through-town-play','journey-civic-watercourt-fork'])
 assert(opts.has(f));
console.log(JSON.stringify({mirroredStockRouteStates:checked,retainedBridge:true,roomFloor:.231,openWaterAndPumpObstructionsKept:true}));
