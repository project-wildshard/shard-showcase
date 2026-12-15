import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {thunderLookoutStep,thunderLocal,thunderLookoutAt,THUNDER_LOOKOUT_LENGTH} from './thunderglass-basin-field.mjs';
let prev=null,grade=0,wiggle=0,lo=Infinity,hi=-Infinity;
for(let d=0;d<THUNDER_LOOKOUT_LENGTH;d+=2){
 const p=thunderLookoutStep(d),q=thunderLocal(p.x,p.z),e=thunderLookoutAt(q.s,q.v),y=groundAtWalk(p.x,p.z);
 assert(e&&Math.abs(e.along-d)<.002);
 if(prev){const g=(y-prev.y)/Math.hypot(p.x-prev.x,p.z-prev.z);grade=Math.max(grade,g);wiggle=Math.max(wiggle,-g);}
 prev={...p,y};lo=Math.min(lo,y);hi=Math.max(hi,y);
}
console.log(JSON.stringify({trailMetres:THUNDER_LOOKOUT_LENGTH,riseMetres:hi-lo,summit:hi,maxGrade:grade,downwardRipple:wiggle}));
assert(THUNDER_LOOKOUT_LENGTH>1350&&hi-lo>192&&hi>245&&grade<.40&&wiggle<.15);
