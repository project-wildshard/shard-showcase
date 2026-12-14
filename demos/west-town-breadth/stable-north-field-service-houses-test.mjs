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
import {buildStablePaddockThreshold} from './stable-paddock-threshold.mjs';
import {buildStableDressedThresholdPiers} from './stable-dressed-threshold-piers.mjs';
import {buildStableThresholdSaddleGate} from './stable-threshold-saddle-gate.mjs';
const ground=base.getObjectByName('WIP_precinct_ground'),old=ground.geometry;
buildStablePaddockThreshold({scene,base});buildStableDressedThresholdPiers(scene,base);
const gate=buildStableThresholdSaddleGate(scene,base,floor),r=gate.receipt;
assert(r.originalPiersAndNativeGroundRetained&&ground.geometry===old&&r.nativePierMarkers.length===2);
assert(r.addedColliders===0&&r.headroomOverOriginalLane>4.58&&r.modelledRoofScales===400);
gate.toggle(false);assert(!gate.root.visible);gate.toggle(true);assert(gate.root.visible);
import {buildNorthStableFieldServiceHouses} from './stable-north-field-service-houses.mjs';
const buildings=buildNorthStableFieldServiceHouses(scene,base,floor);
assert(buildings.receipt.realShelters===2&&buildings.receipt.originalRoadAndTerrainRetained&&buildings.receipt.addedColliders===0);
assert(buildings.receipt.rows.every(x=>x.nativeFootprintRays===49&&x.clearOriginalHoofTrackMeters>8.2));
console.log(JSON.stringify(buildings.receipt));
