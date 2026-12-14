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
import {buildRangeSpringAqueduct} from './range-spring-aqueduct.mjs';
import {buildRangeStoneCatchwaters} from './range-stone-catchwaters.mjs';
import {makeRangeWaterlineWalk} from './range-waterline-walk.mjs';
const a=planRangeGateToExerciseGrounds(scene,base,floor),water=buildRangeStoneCatchwaters(scene,base,floor,a.view);
const g=buildRangeSpringAqueduct(scene,base,floor,a.view);
const q=makeRangeWaterlineWalk(a,water.receipt.rows,g.receipt.mount),r=q.receipt;
assert(r.original98MetrePath&&r.originalFloorSamples===1092&&r.originalClearanceChecks===1092&&!r.collisionsChanged);
for(let j=0;j<=200;j++){
 const t=j/200,b=q.frame(t),old=a.view(t);
 assert.deepEqual(b.eye,old.eye);
 assert(b.aim.every(Number.isFinite)&&b.fov>55&&b.fov<72);
}
assert.deepEqual(q.frame(0).aim,a.view(0).aim);
assert(q.frame(1).aim[0]===g.receipt.mount[0]);
console.log(JSON.stringify(r));
