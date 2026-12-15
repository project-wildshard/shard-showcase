import assert from 'node:assert/strict';
import {skiffFrameBudget,skiffStepUsingHull} from './blackglass-skiff-route.mjs';
import {nacreSkiffDocks,nacreSkiffHull,nacreSkiffMoor,NACRE_COAST_COURSE,nacreHelmWaypointReach,nacreCoastPassage} from './nacre-coast-skiff-route.mjs';
import {WATER} from './world.mjs';

const straight={forward:true,fast:true},d=nacreSkiffDocks[0];
for(const delay of [1/120,1/60,.06,.14,.22]){
 assert.equal(skiffFrameBudget(delay,true,straight,23),delay);
}
assert.equal(skiffFrameBudget(4,true,straight,23),.44);
assert.equal(skiffFrameBudget(4,false,straight,23),.22);
assert.equal(skiffFrameBudget(4,true,straight,6),.22);
for(const input of [{back:true},{left:true},{right:true},{fast:false},{forward:false}]){
 assert.equal(skiffFrameBudget(4,true,{...straight,...input},23),.22);
}
assert.equal(skiffFrameBudget(Infinity,true,straight,23),0);
function sail(delay,yawDelta){
 let ship={x:d.x,z:d.z,y:WATER,bearing:d.bearing+yawDelta,yaw:d.bearing+yawDelta,vesselSpeed:0};
 let frames=0,leg=1,clock=0,maxStep=0;
 const journal=nacreCoastPassage(0);
 for(;frames<1000;frames++){
  if(leg===NACRE_COAST_COURSE.length-1&&nacreSkiffMoor(ship)===1)break;
  const goal=NACRE_COAST_COURSE[leg],dx=goal.x-ship.x,dz=goal.z-ship.z,e=Math.hypot(dx,dz);
  if(leg<NACRE_COAST_COURSE.length-1&&e<nacreHelmWaypointReach(leg)){leg++;continue;}
  const a=Math.atan2(dx,dz),err=Math.atan2(Math.sin(a-ship.bearing),Math.cos(a-ship.bearing)),final=leg===NACRE_COAST_COURSE.length-1;
  const input={right:err>.11,left:err<-.11,forward:Math.abs(err)<(e<16?.47:.68)&&(!final||e>4.3||ship.vesselSpeed<.1),back:false,fast:e>44&&Math.abs(err)<.35};
  const budget=skiffFrameBudget(delay,true,input,ship.vesselSpeed),n=Math.ceil(budget/.049);
  const prior=ship;
  for(let i=0;i<n;i++){clock+=budget/n;ship=skiffStepUsingHull(ship,input,budget/n,clock,nacreSkiffHull);}
  const dxy=Math.hypot(ship.x-prior.x,ship.z-prior.z);maxStep=Math.max(maxStep,dxy);assert(dxy<10.13);
  journal.advance(ship);
 }
 assert.equal(nacreSkiffMoor(ship),1,JSON.stringify({delay,yawDelta,leg,ship,passage:journal.state()}));
 assert(journal.passed(1));
 return {frames,maxStep,simulatedSeconds:clock,route:journal.state()};
}
const samples=[];
for(const delay of [.20,.29,.44,1.75,4])for(const yawDelta of [-.09,-.045,0,.045,.09]){
 samples.push(sail(delay,yawDelta));
}
console.log(JSON.stringify({
 completedApproaches:samples.length,
 longestFrameCount:Math.max(...samples.map(s=>s.frames)),
 maximumFrameMetres:Math.max(...samples.map(s=>s.maxStep)),
 minimumCrossingMetres:Math.min(...samples.map(s=>s.route.distance)),
 maxPhysicsSubstepSeconds:.049
}));
