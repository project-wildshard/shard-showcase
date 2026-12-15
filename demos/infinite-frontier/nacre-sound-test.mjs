import assert from 'node:assert/strict';
import {nacreShore,nacreSeat,nacreWalk,nacreIslets,NACRE_VISTA} from './nacre-sound-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
assert(landmarks.includes(NACRE_VISTA));
let along=0,dry=0,maxGrade=0,sea=0,previous;
for(let s=-3450;s<=3220;s+=7){
 const q=nacreSeat(s,nacreWalk(s)),a=nacreSeat(s,nacreShore(s)-120);
 const h=groundAtWalk(q.x,q.z);assert(h>WATER+8);
 dry++;if(groundAtWalk(a.x,a.z)<WATER-6)sea++;
 if(previous){
  const d=Math.hypot(q.x-previous.x,q.z-previous.z);
  along+=d;maxGrade=Math.max(maxGrade,Math.abs(h-previous.y)/d);
 }
 previous={...q,y:h};
}
assert(dry>900&&sea>dry*.90&&maxGrade<.061&&along>6800);
const heights=nacreIslets.map(p=>{const q=nacreSeat(p.s,p.v);return groundAtWalk(q.x,q.z)});
assert(heights.every(t=>t>71)&&Math.max(...heights)>160);
console.log({gradedShoreMetres:along,maximumWalkGrade:maxGrade,isletCount:heights.length,tallestIslet:Math.max(...heights),soundSamplesWet:sea});
