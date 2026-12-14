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
import {buildRangeStoneCatchwaters} from './range-stone-catchwaters.mjs';
const a=planRangeGateToExerciseGrounds(scene,base,floor);
const w=buildRangeStoneCatchwaters(scene,base,floor,a.view),r=w.receipt;
assert(r.rows.length===3&&r.fittedWaterLengthMetres===31&&r.addedColliders===0);
assert(r.rows.every(s=>s.nativeFootingRays===75&&s.clearanceMetres>=3.3));
w.toggle(false);assert(!w.root.visible);w.toggle(true);assert(w.root.visible);
w.time(12);assert.throws(()=>w.time(undefined));console.log(JSON.stringify(r));
