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
const a=planRangeGateToExerciseGrounds(scene,base,floor);
const w=buildRangeSpringAqueduct(scene,base,floor,a.view),r=w.receipt;
assert(r.masonryArches===4&&r.artSpanMetres===21.8&&r.cutVoussoirs===92&&r.addedColliders===0);
assert(r.nativeFootingSamples>=135&&r.nearestOriginalWalkMetres>=7.1);
w.toggle(false);assert(!w.root.visible);w.toggle(true);assert(w.root.visible);console.log(JSON.stringify(r));
import {buildRangeSpringCourt} from './range-spring-court.mjs';
const c=buildRangeSpringCourt(scene,floor,r,a.view);
assert(c.receipt.nativeFootings===54&&c.receipt.minimumPathSetback>6.7&&c.receipt.addedColliders===0);
assert(c.root.visible&&c.root.getObjectByName('Continuous spring spill')&&c.root.getObjectByName('Flowing catchcourt surface'));
const first=c.root.getObjectByName('Continuous spring spill').material;
c.time(3.2);assert.equal(first.uniforms.seconds.value,3.2);
c.toggle(false);assert(!c.root.visible);c.toggle(true);assert(c.root.visible);
console.log(JSON.stringify(c.receipt));
import {buildRangeSpringCourtApproach} from './range-spring-court-approach.mjs';
const branch=buildRangeSpringCourtApproach(scene,base,floor,a.view,c);
assert(branch.receipt.nativeBranchMeters>15&&branch.receipt.nativeBranchMeters<32&&branch.receipt.fittedFlagstones>=80);
assert(branch.receipt.sourceGroundChecks>270&&branch.receipt.signedOriginalFloor&&branch.receipt.addedColliders===0);
const pavers=branch.root.getObjectByName('Rebuilt block road');
const up=new T.Vector3();let tops=0;
for(let i=0;i<pavers.geometry.attributes.normal.count;i++)if(up.fromBufferAttribute(pavers.geometry.attributes.normal,i).y>.7)tops++;
assert(tops>1500);
console.log(JSON.stringify(branch.receipt));
