import assert from 'node:assert/strict';
import {crownTrailAt,crownTrailLength,nearestCrownTrail} from './arc-crown-rim-trail.mjs';
import {buildCrownFaultOrgan,crownFaultClear,crownFaultColumns} from './arc-crown-fault-organ.mjs';
const all=crownFaultColumns(),g=buildCrownFaultOrgan();
assert(g.receipt.faultClusters===10&&all.length>109&&g.receipt.faultHeight>46);
assert(all.every(x=>nearestCrownTrail(x.x,x.z).distance>16.99&&!crownFaultClear(x.x,x.z)));
let n=0;
for(let m=0;m<crownTrailLength;m+=1.3){
 const p=crownTrailAt(m);assert(crownFaultClear(p.x,p.z));n++;
}
for(const b of g.root.children)assert(b.geometry.boundingSphere.radius>1);
console.log(JSON.stringify({...g.receipt,protectedWalkSamples:n}));g.dispose();
