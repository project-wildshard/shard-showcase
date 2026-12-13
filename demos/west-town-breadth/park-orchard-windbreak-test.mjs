import assert from 'node:assert/strict';
import * as T from 'three';
import {buildParkOrchardWindbreak} from './park-orchard-windbreak.mjs';
const scene=new T.Scene(),site=[-128.6,94.2,108.02];
const floor=(x,z)=>.1*Math.sin(x*.173+z*.241);
const r=buildParkOrchardWindbreak({scene,site,nativeFloor:floor,visibleFloor:floor,blocked:(x,z)=>z>113});
assert(r.count>=6&&r.count<13&&r.batchedPairs===3&&r.sceneryOnly);
for(const [x,y,z,h]of r.fitRoots){
 assert(x<=site[0]-8&&Math.abs(y+.018-floor(x,z))<1e-8&&z<=113&&h>4&&h<7.3);
}
console.log(JSON.stringify({count:r.count,batchedPairs:r.batchedPairs,allRoots:true}));
