import assert from 'node:assert/strict';
import {needleExposure} from './frostglass-needle-exposure.mjs';
import {NEEDLE_CLIMB_METRES,needleClimbStep} from './frostglass-needle-climb-field.mjs';
const N=(a,b)=>.55+.21*Math.sin(a*2+b*3),caseCounts=[];
for(let d=0;d<=NEEDLE_CLIMB_METRES;d+=.2){const a=needleClimbStep(d);assert.equal(needleExposure(a.w,a.u,a.y,N),a.y);}
for(let w=-55;w<=55;w+=1.5)for(let u=-84;u<=-25;u+=1.2){const z=72,d=needleExposure(w,u,z,N)-z;assert(Math.abs(d)<5);caseCounts.push(Math.abs(d));}
assert(caseCounts.filter(x=>x>1.2).length>=190);
assert.equal(needleExposure(0,15,8,N),8);
console.log({bareRockSamples:caseCounts.length,patches:caseCounts.filter(x=>x>1.2).length,dockAndSwitchbackUnchanged:true});
