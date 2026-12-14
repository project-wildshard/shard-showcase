import assert from 'node:assert/strict';
import {ivoryGorgeSeat,ivoryRavineProfile} from './ivory-gorge-field.mjs';
import {groundAtWalk,noise} from './world.mjs';
import {ivoryGorgeRimPath} from './ivory-gorge-rim-path.mjs';
const results=[];
for(const side of [-420,420]){
 const a=Array.from({length:1200},(_,i)=>({v:i-600,vValue:ivoryRavineProfile(side,i-600,noise).inset}));
 const throat=a.sort((a,b)=>b.vValue-a.vValue)[0];
 const bed=ivoryGorgeSeat(throat.v,side),natural=groundAtWalk(bed.x,bed.z);
 const flank=[-110,112].map(o=>{const p=ivoryGorgeSeat(throat.v+o,side);return groundAtWalk(p.x,p.z);});
 assert(throat.vValue>43&&Math.min(...flank)-natural>32);
 const path=ivoryGorgeSeat(throat.v,0);assert(groundAtWalk(path.x,path.z)>19);
 results.push({crossSectionV:throat.v,shoulderOffset:side,depth:Math.min(...flank)-natural});
}
const p=ivoryGorgeRimPath();
assert(Math.abs(p.length-1379.5225)<.02&&Math.abs(p.ascent-173.86013)<.02);
console.log(JSON.stringify({ravines:results,rimClimbUnchanged:true,baselineDry:true}));
