import assert from 'node:assert/strict';
import {cloudRootSeat,cloudRootBed,cloudRootReviewSeat,cloudRootProfile,cloudRootLandmark} from './cloudroot-vale.mjs';
import {groundAtWalk} from './world.mjs';
import {landmarks} from './frontier-atlas-model.mjs';
const h=(s,t)=>{const p=cloudRootSeat(s,t);return groundAtWalk(p.x,p.z);};
const wall=h(35,cloudRootBed(35)+1980),floor=h(35,cloudRootBed(35));
assert(wall-floor>130&&wall<700&&floor>130);
assert(cloudRootProfile(25000,4500,716,()=>.2)===716);
assert(landmarks.some(a=>a.id===cloudRootLandmark.id));
const p=cloudRootReviewSeat();let max=0,last=groundAtWalk(p.x,p.z);
for(let n=.8;n<80;n+=.8){
 const y=groundAtWalk(p.x+Math.sin(p.yaw)*n,p.z+Math.cos(p.yaw)*n);
 max=Math.max(max,Math.abs(y-last)/.8);last=y;
}
assert(max<.25);
console.log({floor,wall,relief:wall-floor,entry:groundAtWalk(p.x,p.z),checkedWalk:80,grade:max});
