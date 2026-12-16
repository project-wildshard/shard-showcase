import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AnimationMixer,Quaternion,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {STALK_STEP} from './executioner-spar.mjs';

globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
const decode=path=>{
 const b=readFileSync(path);
 return new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
};
const [baselinePath,candidatePath,...flags]=process.argv.slice(2);
const palmLift=flags.includes('--palm-lift'), freeArm=flags.includes('--free-arm');
const [base,next]=await Promise.all([decode(baselinePath),decode(candidatePath)]);
const byName=(rig,n)=>rig.animations.find(c=>c.name===n);
const clip='Executioner Stalk';
assert.equal(next.animations.length,base.animations.length);
const unchanged=[];
for(const {name,tracks,duration} of base.animations){
 const b=byName(next,name);assert(b);assert.equal(duration,b.duration);
 if(name!==clip){
  assert.equal(b.tracks.length,tracks.length);
  for(let i=0;i<tracks.length;i++){
   assert.equal(b.tracks[i].name,tracks[i].name);
   assert.deepEqual(b.tracks[i].times,tracks[i].times);
   assert.deepEqual(b.tracks[i].values,tracks[i].values);
  }
  unchanged.push(name);
 }
}
const sample=rig=>{
 const mix=new AnimationMixer(rig.scene);
 const act=mix.clipAction(byName(rig,clip)).play();act.paused=true;
 const joints=['pelvis','handR','handL','footL','footR'];
 const v=new Vector3();
 const palm=rig.scene.getObjectByName('handR'),q=new Quaternion();
 rig.scene.updateMatrixWorld(true);
 const digits=new Vector3(0,-.92,.39).applyQuaternion(palm.getWorldQuaternion(q).invert()).normalize();
 const loose=rig.scene.getObjectByName('handL');
 const looseDigits=new Vector3(0,-.92,.39).applyQuaternion(loose.getWorldQuaternion(q).invert()).normalize();
 return Array.from({length:41},(_,i)=>{
  act.time=STALK_STEP.firstKey+STALK_STEP.seconds*i/41;
  mix.update(0);rig.scene.updateMatrixWorld(true);
  const point=Object.fromEntries(joints.map(j=>[j,rig.scene.getObjectByName(j).getWorldPosition(v).clone()]));
  point.digitUp=digits.clone().applyQuaternion(palm.getWorldQuaternion(q)).y;
  point.looseDigitUp=looseDigits.clone().applyQuaternion(loose.getWorldQuaternion(q)).y;
  return point;
 });
};
const a=sample(base),b=sample(next),cap=(x,p)=>x.reduce((n,x)=>Math.max(n,p(x)),0);
const maxFootMotion=Object.fromEntries(['footL','footR'].map(k=>[k,cap(b,(p)=>p[k].distanceTo(a[b.indexOf(p)][k]))]));
assert(maxFootMotion.footL<.0005&&maxFootMotion.footR<.0005,'the same steps must survive the new upper-body pose');
const leadClearance=Math.min(...b.map(p=>p.handR.y-p.handL.y));
assert(leadClearance>.13,'the advancing red-side hand stays distinct from the lower furnace hand');
const mean=Math.round(1000*b.reduce((n,p,i)=>n+p.handR.y-a[i].handR.y,0)/b.length)/1000;
if(!freeArm)assert(mean>(palmLift?.025:.115));
const digitsAbove=Math.min(...b.map(x=>x.digitUp));
const priorDigitsUpper=Math.max(...a.map(x=>x.digitUp));
if(palmLift){
 assert(digitsAbove>.42,'the actual authored fingers should point upward throughout pursuit');
 assert(digitsAbove>priorDigitsUpper+.20,'compare the digit axis, not the forearm direction');
}
const metrics={unchangedActions:unchanged.length,maxFootMotion,leadClearance,leadHandLiftMetres:mean,...(palmLift?{digitsAbove,priorDigitsUpper}:{})};
if(freeArm){
 const shoulderSideDrop=Math.min(...b.map((p,i)=>a[i].handL.y-p.handL.y));
 const wristDrop=Math.max(...b.map(p=>p.looseDigitUp));
 const leadDelta=Math.max(...b.map((p,i)=>p.handR.distanceTo(a[i].handR)));
 const hipsDelta=Math.max(...b.map((p,i)=>p.pelvis.distanceTo(a[i].pelvis)));
 assert(shoulderSideDrop>.03,'pursuit should carry the lower wrist distinct from the chest');
 assert(wristDrop<-.62,'fingers of the unloaded arm must slope down');
 assert(leadDelta<.0005&&hipsDelta<.0005,'only the unloaded arm can change');
 assert(digitsAbove>.42,'the other palm must still read upright');
 Object.assign(metrics,{shoulderSideDrop,wristDrop,leadDelta,hipsDelta,digitsAbove});
}
console.log(JSON.stringify(metrics,null,2));
