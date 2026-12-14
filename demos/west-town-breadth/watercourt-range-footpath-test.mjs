import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// This fixture uses only the signed geometry. The embedded display image
// is immaterial to native ray intersection and need not decode under Node.
globalThis.self??=globalThis;
globalThis.createImageBitmap??=(async()=>({width:1,height:1,close(){}}));
globalThis.ProgressEvent??=class ProgressEvent{constructor(kind,v){this.type=kind;Object.assign(this,v);}};
const glb=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loaded=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'');
const scene=new T.Scene(),base=loaded.scene;scene.add(base);scene.updateMatrixWorld(true);
const exact=[],ray=new T.Raycaster(),d=new T.Vector3(0,-1,0);
base.traverse(o=>{if(o.isMesh)exact.push(o);});
const bbox=exact.map(o=>[o,new T.Box3().setFromObject(o)]);
const floor=(x,z)=>{
 ray.set(new T.Vector3(x,.63,z),d);ray.far=1;
 const near=bbox.filter(([,g])=>x>=g.min.x&&x<=g.max.x&&z>=g.min.z&&z<=g.max.z).map(([o])=>o);
 return ray.intersectObjects(near,false)[0]?.point.y??null;
};

import {planRangeGateToExerciseGrounds} from './range-gate-to-exercise-grounds.mjs';
import {composeWatercourtRangeReveal} from './watercourt-range-reveal.mjs';
const old=planRangeGateToExerciseGrounds(scene,base,floor),q=composeWatercourtRangeReveal(old,floor);
const r=q.receipt;
assert(r.cameraOnly&&r.connectorMeters>18&&r.meters>116);
assert(r.connectorFloorProbes>450&&r.originalPromenadeFloorChecks===1092);
assert(r.transitionJumpMeters<.01);
let max=0;
for(let i=1;i<=650;i++){
 const a=q.frame((i-1)/650),b=q.frame(i/650),space=new T.Vector3(...a.eye).distanceTo(new T.Vector3(...b.eye));
 max=Math.max(max,space);assert(b.eye[2]>a.eye[2]);
}
assert(max<.27);
console.log(JSON.stringify({...r,maximumFrameStep:max}));
import {rangeFootpathExperience,findRangeFootpathOccupancy} from './watercourt-range-footpath.mjs';
const experience=rangeFootpathExperience(q,floor,findRangeFootpathOccupancy(scene,base));
assert(experience.receipt.verifiedPlayerFootprintSamples>=120);
assert(experience.surface(experience.origin.x+2.1,experience.origin.z)===null);
assert(experience.surface(experience.origin.x+.29,experience.origin.z+1.02)!==null);
console.log(JSON.stringify(experience.receipt));
