import assert from 'node:assert/strict';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
import {buildSaltglassEastBeacon,saltglassBeacon,saltglassBeaconClear} from './saltglass-east-beacon.mjs';
const a=buildSaltglassEastBeacon();assert(a.receipt.height===28.78&&a.receipt.stones===510);
assert(!saltglassBeaconClear(saltglassBeacon.x,saltglassBeacon.z));
for(let u=343;u<449;u+=.3){const q=saltglassSeat(u,-620);assert(saltglassBeaconClear(q.x,q.z));}
const light=a.root.children.find(m=>m.isSpotLight),b=light.target.position.clone();
a.tick(4,{blue:true});assert(light.intensity>0&&b.distanceTo(light.target.position)>50);
a.tick(4,{blue:false});assert(light.intensity===0);a.dispose();
console.log(JSON.stringify({...a.receipt,rotatingNightBeam:true,landfallCorridorClear:true}));
