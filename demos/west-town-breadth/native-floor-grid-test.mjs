import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {makeNativeFloorGrid} from './native-floor-grid.mjs';

const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'tex',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
scene.updateMatrixWorld(true);
const meshes=[];scene.traverse(o=>{if(o.isMesh)meshes.push(o);});
const ray=new T.Raycaster(),origin=new T.Vector3(),down=new T.Vector3(0,-1,0);
const legacy=(x,z)=>{ray.set(origin.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
const points=[];
for(let i=0;i<520;i++){
 const x=-150+i*73.29%163,z=-86+i*17.63%175;
 points.push([x,z]);
}
for(let x=-130.27;x<=2.99;x+=1.37)for(const z of [-2.9,.31,2.83])points.push([x,z]);
for(const [x,z] of [[-40.7,34.02],[-39.36,34.02],[-37.53,5.1],[-37.16,8.5],[-36.49,22.65],[-97,23.1],[-41.04,34.02],
 [-50.3,25.9],[-40.04,45],[-119.2,-78.1],[-60.7,107.3],[8000,8000]])points.push([x,z]);
const t0=performance.now(),before=points.map(([x,z])=>legacy(x,z)),legacyMs=performance.now()-t0;
const init=performance.now(),a=makeNativeFloorGrid(meshes),setupMs=performance.now()-init;
const ta=performance.now(),after=points.map(([x,z])=>a.floorY(x,z)),gridMs=performance.now()-ta;
assert.deepEqual(after,before);
const r=a.receipt();
assert(r.queries===points.length&&r.replacedTriangles===0&&r.totalCandidateMeshes/points.length<40);
console.log(JSON.stringify({actualOriginalGLB:true,identicalQueries:points.length,hitQueries:before.filter(x=>x!==null).length,
 legacyMs:Math.round(legacyMs),gridSetupMs:Math.round(setupMs),gridSampleMs:Math.round(gridMs),
 ratios:{flatCandidateAvg:+(r.totalCandidateMeshes/r.queries).toFixed(2),priorCandidates:meshes.length},sourceGeometryUntouched:true,grid:r},null,2));
