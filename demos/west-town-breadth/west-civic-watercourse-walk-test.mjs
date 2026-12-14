import assert from 'node:assert/strict';
import {planWestCivicWatercourse} from './west-civic-watercourse-walk.mjs';
import {canUseSluice} from './watercourt-walk.mjs';
const plan=planWestCivicWatercourse(()=>.07);
assert.ok(plan.proof.traveledMeters>87&&plan.proof.traveledMeters<88);
assert.ok(plan.proof.nativeFloorSamples>1250);
assert.equal(plan.proof.stalledSteps,0);assert.equal(plan.states.length,plan.proof.nativePlayerSteps+1);
assert.ok(canUseSluice(plan.states.at(-1),true));
for(let j=0;j<plan.states.length;j++){
 const {eye,aim,fov}=plan.camera(j);
 assert.ok([...eye,...aim,fov].every(Number.isFinite));assert.equal(eye[0],plan.states[j].x);
 assert.ok(Math.abs(eye[1]-plan.states[j].y-1.68)<.019);
 if(j){const a=plan.states[j-1],b=plan.states[j];assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.26);}
}
assert.throws(()=>plan.camera(plan.states.length),/Unknown route sample/);
assert.throws(()=>planWestCivicWatercourse((x,z)=> x>-59&&x<-56&&Math.abs(z)<2?null:.07),/Native route is not open/);
assert.throws(()=>planWestCivicWatercourse(()=>null),/starting point is missing/);
console.log(JSON.stringify(plan.proof));
const whole=planWestCivicWatercourse(()=>.07,{fromWestGate:true});
assert(whole.proof.traveledMeters>140&&whole.proof.traveledMeters<145);
assert(whole.proof.nativeFloorSamples>=2000&&whole.proof.nativePlayerSteps>=2000&&whole.proof.stalledSteps===0);
assert(whole.proof.starts==='West Gate'&&whole.proof.ends==='Pump House'&&whole.proof.notTeleported&&whole.proof.sluiceReach);
assert.equal(whole.camera(0).eye[0],-130.27);
for(let i=0;i<whole.states.length;i++){const f=whole.camera(i);assert([...f.eye,...f.aim,f.fov].every(Number.isFinite));}
console.log(JSON.stringify(whole.proof));
