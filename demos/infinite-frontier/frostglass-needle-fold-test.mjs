import assert from 'node:assert/strict';
import {needleFoldBench} from './frostglass-stack-profiles.mjs';
import {FROST_QUAYS, frostQuayFloor, frostglassSeat,frostAxis} from './frostglass-inlet-field.mjs';
import {groundAtWalk,noise} from './world.mjs';
const H=113,flat=()=>.5;
for(const [x,z] of [[1.31,0],[0,1.31],[-1.3,0],[0,-1.3]])assert.equal(needleFoldBench(x,z,H,flat,27),27);
const bench=Array.from({length:50},(_,i)=>needleFoldBench(-1.10+i*.045,.09,H,noise,0));
assert(Math.max(...bench)>120&&bench.filter(a=>a>26&&a<89).length>=7);
const cliff=frostglassSeat(638,-106+frostAxis(638));
assert(groundAtWalk(cliff.x,cliff.z)>95);
const quay=FROST_QUAYS[1];
assert.equal(frostQuayFloor(quay.x,quay.z,0,10),9.36);

console.log(JSON.stringify({crest:groundAtWalk(cliff.x,cliff.z),quayDeck:quay.deck,benchSamples:bench.length,bathymetrySkirt:true}));
import {FROST_SKIFF_COURSE,frostSkiffHull} from './frostglass-inlet-skiff-route.mjs';
let courses=0;
for(let i=1;i<FROST_SKIFF_COURSE.length;i++){
 const a=FROST_SKIFF_COURSE[i-1],b=FROST_SKIFF_COURSE[i],yaw=Math.atan2(b.x-a.x,b.z-a.z),steps=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/6);
 for(let k=0;k<=steps;k++){
  const x=a.x+(b.x-a.x)*k/steps,z=a.z+(b.z-a.z)*k/steps;
  assert(frostSkiffHull(x,z,yaw),`The Needle entry course must stay clear (${i}:${k})`);courses++;
 }
}
assert.equal(courses,90);
