import assert from 'node:assert/strict';
import {frostStackRelief} from './frostglass-stack-profiles.mjs';
import {groundAtWalk,noise} from './world.mjs';
import {frostAxis,frostglassSeat,FROST_STACKS} from './frostglass-inlet-field.mjs';
const profiles=[];
for(const [i,q] of FROST_STACKS.entries()){
 if(i===5){assert(frostStackRelief(i,0,0,q.h,noise)===null);continue;}
 const tops=[],c=[];
 for(let j=0;j<16;j++){const a=j*Math.PI/8;tops.push(frostStackRelief(i,.66*Math.cos(a),.66*Math.sin(a),q.h,noise));}
 for(let j=0;j<12;j++){const p=frostglassSeat(q.s+j-6,q.v+frostAxis(q.s));c.push(groundAtWalk(p.x,p.z));}
 assert(frostStackRelief(i,1.37,0,q.h,noise)===0&&Math.min(...c)>105);
 profiles.push({i,center:Math.round(Math.max(...c)),shoulderRange:Math.round(Math.max(...tops)-Math.min(...tops))});
}
assert(new Set(profiles.map(p=>p.shoulderRange)).size>=6&&profiles.some(p=>p.center>185));
console.log(JSON.stringify({distinctProfiles:profiles.length,profiles}));
