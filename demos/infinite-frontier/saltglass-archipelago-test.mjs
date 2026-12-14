import assert from 'node:assert/strict';
import {SALTGLASS,saltglassSeat,saltglassLocal,saltglassEntry,saltglassIslandsHeight} from './saltglass-archipelago-field.mjs';
import {groundAtWalk,WATER,noise} from './world.mjs';
for(const [u,v] of [[0,0],[-2598,957],[1800,-1200]]){
 const p=saltglassSeat(u,v),q=saltglassLocal(p.x,p.z);assert(Math.hypot(q.u-u,q.v-v)<.000001);
}
let dry=0,wet=0,min=Infinity,max=-Infinity;
for(let u=-1480;u<=1480;u+=35)for(let v=-1840;v<=1840;v+=35){
 const p=saltglassSeat(u,v),h=groundAtWalk(p.x,p.z);
 dry+=h>WATER+2?1:0; wet+=h<WATER-1?1:0;min=Math.min(min,h);max=Math.max(max,h);
}
assert(dry>2000&&wet>6000&&min<2&&max>45);
const exit=saltglassSeat(0,3950);
for(const p of [exit,{x:0,z:0},{x:-151750,z:33710},{x:73941,z:108653}])assert.equal(saltglassIslandsHeight(p.x,p.z,104,noise),104);
const entry=saltglassEntry();assert(groundAtWalk(entry.x,entry.z)>WATER+18);
console.log(JSON.stringify({centralFootprintKm2:2.96*3.68,dryGridCells:dry,deepGridCells:wet,lowestDatum:min,highestDatum:max}));
