import assert from 'node:assert/strict';
import {cloudCanopyGrounding,buildCloudCanopy,cloudCanopyWalkClear} from './cloudroot-canopy.mjs';
import {cloudRootBed,cloudRootSeat,cloudRootReviewSeat} from './cloudroot-vale.mjs';
const q=cloudCanopyGrounding(),f=buildCloudCanopy(),r=f.receipt,all=q.flatMap(b=>b.items);
assert(r.cloudrootTrees>1800&&r.cloudrootCanopyLobes===r.cloudrootTrees*4&&all.every(x=>x.edge>13));
for(let s=-3650;s<3650;s+=8){
 const p=cloudRootSeat(s,cloudRootBed(s)+145);
 assert(cloudCanopyWalkClear(p.x,p.z));
}
assert(all.slice(0,50).every(p=>!cloudCanopyWalkClear(p.x,p.z)));
const p=cloudRootReviewSeat();f.tick(p.x,p.z);
assert(f.state()>=3&&f.state()<9);
console.log({...r,visibleBatches:f.state()});f.dispose();
