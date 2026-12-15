import assert from 'node:assert/strict';
import {crownTrailAt,crownTrailLength,nearestCrownTrail,crownRimLookout} from './arc-crown-rim-trail.mjs';
import {buildCrownRimTrail} from './arc-crown-rim-trail-look.mjs';
import {groundAtWalk} from './world.mjs';
let old,grade=0,n=0;
for(let m=0;m<=crownTrailLength;m+=1.19){
 const p=crownTrailAt(m),y=groundAtWalk(p.x,p.z);n++;
 if(old)grade=Math.max(grade,Math.abs(y-old.y)/Math.hypot(p.x-old.x,p.z-old.z));
 assert(Math.abs(nearestCrownTrail(p.x,p.z).metre-m)<.0001);old={...p,y};
}
const p=crownTrailAt(crownTrailLength),g=buildCrownRimTrail(),r=g.receipt;
assert.equal(p.x,crownRimLookout.x);
assert(grade<.27&&r.rimTrailCairns>47&&r.rimTrailSetts>4380&&n>1160);
console.log(JSON.stringify({...r,grade,samples:n}));g.dispose();
