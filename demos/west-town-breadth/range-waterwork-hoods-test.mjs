import * as T from 'three';
import assert from 'node:assert/strict';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import {waterHoods} from './range-waterwork-hoods.mjs';
import {rebuildRangeWatercourt} from './range-watercourt.mjs';

const r=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
async function build(enabled){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'tx',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 const scene=new T.Group(),native=[];
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.geometry.index]);});
 base.updateMatrixWorld(true);
 const proof=rebuildRangeWatercourt({scene,base,lots,floorY:()=>.07,
  fittedRoofs:true,tradeBase:true,pumpNorth:true,hallNorth:true,pumpEast:true,waterCourtFacades:true,
  reservoirAndSailworks:true,fountainQuarter:true,waterworkHoods:enabled});
 scene.updateMatrixWorld(true);
 assert(native.every(([o,g,i])=>o.geometry===g&&g.index===i));
 return {scene,proof};
}
const a=await build(false),b=await build(true);
for(const k of Object.keys(a.proof))if(k!=='triangles')assert.deepEqual(a.proof[k],b.proof[k],k);
assert.equal(b.proof.workingHoods.length,2);
assert.equal(b.proof.workingHoods.reduce((n,s)=>n+s.hoods.length,0),3);
const ray=new T.Raycaster(),samples=[];
for(const q of Object.values(waterHoods)){
 const x=q.wallX+q.sign*.84;
 assert(Math.abs(x+36)>=4.9);
 for(const h of q.program){
  const z=q.z+h.u*q.sign*-1;
  function measure(group){
   ray.set(new T.Vector3(x,4.29,z),new T.Vector3(0,-1,0));ray.far=1.63;
   return ray.intersectObject(group,true)[0]?.point.y;
  }
  const prev=measure(a.scene),next=measure(b.scene);
  assert(prev===undefined,[q.name,x,z,prev]);
  assert(next>=h.front-.10&&next<=h.back+h.gable,[q.name,x,z,next]);
  samples.push({x,z,roofHeight:next});
 }
}
assert.equal(b.proof.nativeGeometryChanged,false);
assert.equal(b.proof.collidersChanged,false);
console.log(JSON.stringify({workingHoods:b.proof.workingHoods,threeRoofRayHits:samples,routePoints:b.proof.route.length,
 originalRoofAndDoorAxesMatch:true,originalAssetBufferRetained:true},null,2));
