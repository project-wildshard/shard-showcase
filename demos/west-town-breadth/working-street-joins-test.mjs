import assert from 'node:assert/strict';
import * as T from 'three';
import {stableReceivingCourses,workingStreetThresholds} from './working-street-joins.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';

const untouched={id:'stable cooling edge',box:[-28.05,-9.35,-37.82,-36.73]};
assert.equal(stableReceivingCourses(untouched)[0],untouched);
const q=stableReceivingCourses({id:'stable main link',box:[-31.02,-9.02,-36.73,-32]});
assert.equal(q.length,5);
assert.equal(q[0].box[2],-36.73);
assert.equal(q.at(-1).box[3],-32);
for(let i=0;i<q.length;i++){
 const {box,axis,lift}=q[i];
 assert.ok(box[0]===-31.02&&box[1]===-9.02&&box[3]>box[2]);
 assert.equal(axis,i%2?'z':'x');
 assert.ok(lift>=.024&&lift<=.040);
 if(i)assert.equal(q[i-1].box[3],box[2]);
}
assert.ok(q[2].lift>q[1].lift&&q[2].lift>q[3].lift);
const scene=new T.Scene(),source=(x,z)=>.030+.003*Math.sin(z)-.004*Math.cos(x);
const proof=fitThresholdSeams({scene,floorY:source},workingStreetThresholds);
assert.equal(scene.children.length,1);
assert.equal(proof.nativeCollisionChanged,false);
assert.equal(proof.nativeFloorChanged,false);
for(const r of proof.results){
 assert.ok(r.flags>19&&r.drain>3&&r.maxVisibleLift<.043);
 for(const [x,y,z] of r.measured)assert.equal(source(x,z),y);
}
assert.equal(workingStreetThresholds.length,1);
console.log(JSON.stringify({stableCourseCount:q.length,gradedSyntheticMouths:proof.results.map(r=>({id:r.id,flags:r.flags,drain:r.drain,maxVisibleLift:r.maxVisibleLift}))}));
