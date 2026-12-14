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

import {terrain} from '../east-gate-verge/terrain.mjs';
import {makeEastTerrainProbe} from './east-terrain-probe.mjs';
import {buildEastWaterArch} from './east-water-arch.mjs';
import {planShardbreakEastRoadReveal} from './shardbreak-east-road-reveal.mjs';
import {planCivicEastApproach} from './civic-east-approach.mjs';
const eastTerrain=terrain();eastTerrain.rotation.y=-Math.PI/2;eastTerrain.name='Clipped existing East road terrain';scene.add(eastTerrain);
const eastProbe=makeEastTerrainProbe(eastTerrain,[3,105,-49,49]);
const east=(x,z)=>x<3?null:eastProbe(x,z,.65,1.2);
buildEastWaterArch({scene,sampleEast:eastProbe});
const rail=planShardbreakEastRoadReveal(scene,east);
const joined=planCivicEastApproach(scene,floor,east,rail);
assert(joined.receipt.totalCameraMeters>=120&&joined.receipt.nativePrologueMeters>=33);
assert(joined.receipt.floorSamples>=750&&joined.receipt.clearanceRays>=4500);
assert(joined.receipt.nativeSeamDifference<.15&&joined.receipt.largestGradeStep<.25);
assert(joined.receipt.scenicCameraOnly&&!joined.receipt.geometryAndCollidersChanged);
console.log(JSON.stringify(joined.receipt));
