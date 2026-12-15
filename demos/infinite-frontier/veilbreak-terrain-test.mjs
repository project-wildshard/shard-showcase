import assert from 'node:assert/strict';
import {VEIL,VEIL_GATE,VEIL_WEST,veilRoad,veilAxis,veilSeat,veilZone} from './veilbreak-field.mjs';
import {height,groundAtWalk,WATER,treeSeeds,TILE} from './world.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
assert(landmarks.includes(VEIL_WEST)&&landmarks.includes(VEIL_GATE));
assert.equal(veilZone(VEIL.x+18000,VEIL.z),0);
let grade=0,relief=0,length=0,prev;
for(let s=-4020;s<=3710;s+=5){
 const a=veilSeat(s,veilRoad(s)),h=groundAtWalk(a.x,a.z);
 assert(h>WATER+28,'cut drowned');
 if(prev){const d=Math.hypot(a.x-prev.x,a.z-prev.z);length+=d;grade=Math.max(grade,Math.abs(h-prev.y)/d);}
 const flank=veilSeat(s,veilAxis(s)+460);
 relief=Math.max(relief,height(flank.x,flank.z)-h);
 prev={...a,y:h};
}
assert(grade<.093&&relief>380&&length>7790);
assert(treeSeeds(Math.floor(VEIL_WEST.x/TILE),Math.floor(VEIL_WEST.z/TILE)).length===0);
console.log({designedRoadMetres:length,walkGrade:grade,maximumMeasuredRelief:relief});
