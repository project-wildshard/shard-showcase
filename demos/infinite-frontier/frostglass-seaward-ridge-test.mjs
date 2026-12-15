import assert from 'node:assert/strict';
import{FROST_RIDGE_TILES,frostRidgeHeight}from'./frostglass-seaward-ridge.mjs';
import{coldwaterStep,frostglassLocal,frostglassSeat,COLDWATER_METRES}from'./frostglass-inlet-field.mjs';
import {height,noise} from './world.mjs';
const tops=FROST_RIDGE_TILES.map(a=>{const p=frostglassSeat(a.s,a.v);return height(p.x,p.z);});
assert(Math.max(...tops)>176&&Math.max(...tops)-Math.min(...tops)>32);
for(let j=0;j<COLDWATER_METRES;j+=1.7){
 const p=coldwaterStep(j),l=frostglassLocal(p.x,p.z);assert.equal(frostRidgeHeight(l.s,l.v,50,noise),50);
}
assert.equal(frostRidgeHeight(-801,-1232,130,noise),130);
assert.equal(frostRidgeHeight(441,-930,58,noise),58);
console.log(JSON.stringify({tops:tops.map(Math.round),harborPathUnchanged:true}));
