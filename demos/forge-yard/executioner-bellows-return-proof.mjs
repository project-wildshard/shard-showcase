import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AnimationMixer,Quaternion,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});

const [basePath,nextPath]=process.argv.slice(2);
if(!basePath||!nextPath)throw Error('Supply the earlier and new generated Executioner GLBs.');
const names=['root','pelvis','chest','neck','head','upperL','foreL','handL',
 'upperR','foreR','handR','thighL','shinL','footL','thighR','shinR','footR','apron'];
const body=['root','pelvis','chest','neck','thighL','shinL','footL','thighR','shinR','footR','apron'];
const clipName='Executioner Bellows Break';

async function open(path){
 const bytes=readFileSync(path);
 const {scene,animations}=await new GLTFLoader().parseAsync(
   bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const clip=animations.find(x=>x.name===clipName);
 assert(clip,'Missing Bellows clip');
 const joints=new Map(names.map(name=>[name,scene.getObjectByName(name)]));
 assert([...joints.values()].every(Boolean),'Missing an authored joint');
 const mix=new AnimationMixer(scene);
 const action=mix.clipAction(clip).play();
 action.paused=true;
 return {duration:clip.duration,sample(t){
  action.time=t;mix.update(0);scene.updateMatrixWorld(true);
  return Object.fromEntries([...joints].map(([name,bone])=>[name,{
   p:bone.getWorldPosition(new Vector3()),
   q:bone.getWorldQuaternion(new Quaternion()).normalize(),
  }]));
 }};
}
const before=await open(basePath), after=await open(nextPath);
assert.equal(after.duration,before.duration,'The clip length must stay fixed');
const duration=before.duration;
const eps=1e-5;
for(let i=1;i<=40;i++){
 const t=i/30,b=before.sample(t),a=after.sample(t);
 for(const name of names){
  assert(a[name].p.distanceTo(b[name].p)<eps,`${name} changed before the recovery at ${t}s`);
  assert(a[name].q.angleTo(b[name].q)<eps,`${name} turned before the recovery at ${t}s`);
 }
}
let left=0,right=0,head=0;
for(let i=41;i<Math.floor(duration*30);i++){
 const t=i/30,b=before.sample(t),a=after.sample(t);
 for(const name of body){
  assert(a[name].p.distanceTo(b[name].p)<eps,`${name} shifted during the recovery`);
  assert(a[name].q.angleTo(b[name].q)<eps,`${name} rotated during the recovery`);
 }
 left=Math.max(left,a.handL.p.distanceTo(b.handL.p));
 right=Math.max(right,a.handR.p.distanceTo(b.handR.p));
 head=Math.max(head,a.head.q.angleTo(b.head.q)*180/Math.PI);
}
const stop=duration-.0001;
const b=before.sample(stop),a=after.sample(stop);
for(const name of names){
 assert(a[name].p.distanceTo(b[name].p)<.001,`${name} does not finish in the same guard`);
 assert(a[name].q.angleTo(b[name].q)<.002,`${name} does not finish in the same direction`);
}
assert(left>.09&&right<eps&&head>7,'The heavy side and mask must settle without moving the cloth-side glove');
console.log(JSON.stringify({clip:clipName,duration,exactReleaseThrough:40/30,
 plantedBodyAndFeet:true,sameEndGuard:true,changedPeak:{leftHandMetres:left,rightHandMetres:right,maskDegrees:head}},null,2));
