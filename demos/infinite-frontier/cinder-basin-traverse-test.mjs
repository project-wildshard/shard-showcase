import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {buildCinderPrisms} from './cinder-basin-prisms.mjs';
import {findCinderRimTrail} from './cinder-basin-traverse.mjs';
const r=findCinderRimTrail(),g=buildCinderPrisms(),a=r.points[0];
let p={...a,vy:0,yaw:0,pitch:0},steps=0;
assert(r.length>735&&r.verticalSpan>50&&r.maxGrade<.535);
const input={forward:true,back:false,left:false,right:false,fast:false,jump:false};
for(const q of r.points.slice(1)){
 for(let j=0;j<350&&Math.hypot(q.x-p.x,q.z-p.z)>.45;j++){
  const d=Math.hypot(q.x-p.x,q.z-p.z);p.yaw=Math.atan2(q.x-p.x,q.z-p.z);
  p=move(p,input,Math.min(.04,d/7),groundAtWalk,g.clear);
  assert(Math.abs(p.y-groundAtWalk(p.x,p.z))<.76);steps++;
 }
 assert(Math.hypot(q.x-p.x,q.z-p.z)<.47);
}
g.dispose();console.log(JSON.stringify({physicalSolverSteps:steps,length:r.length,riseAndFall:r.verticalSpan,peakSlope:r.maxGrade,courseVertices:r.points.length}));
