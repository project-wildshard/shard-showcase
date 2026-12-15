import assert from 'node:assert/strict';
import {TILE,groundAtWalk} from './world.mjs';
import {growMorrowCanopy} from './morrowpine-canopy.mjs';
import {morrowLocal,morrowTrail} from './morrowpine-basin-field.mjs';
import {WALK_CANOPY} from './morrowpine-walk-canopy-field.mjs';
const sites=new Set(WALK_CANOPY.map(p=>Math.floor(p.x/TILE)+':'+Math.floor(p.z/TILE)));
let nearest=Infinity;for(const p of WALK_CANOPY){
 const q=morrowLocal(p.x,p.z);nearest=Math.min(nearest,Math.abs(q.v-morrowTrail(q.s)));
 assert(groundAtWalk(p.x,p.z)>8.3);
}
const counts=[];
for(const key of sites){
 const [x,z]=key.split(':').map(Number);
 const n=[0,2,3].map(lod=>{const m=growMorrowCanopy(x,z,64,lod);const n=m.stagedStems;m.dispose();return n;});
 assert(n[0]===n[1]&&n[1]===n[2]);counts.push(n[0]);
}
assert(nearest>11&&counts.reduce((a,b)=>a+b,0)===WALK_CANOPY.length);
console.log(JSON.stringify({authoredStems:WALK_CANOPY.length,groves:new Set(WALK_CANOPY.map(p=>p.stand)).size,cells:sites.size,nearestTrailMetres:nearest,sameAcrossLod:true}));
