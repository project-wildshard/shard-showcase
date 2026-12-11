import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {buildMarketGardenCorners} from './market-garden-corners.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb', import.meta.url)), V=(...a)=>new T.Vector3(...a);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const scene=new T.Scene(),ray=new T.Raycaster();scene.add(base);scene.updateMatrixWorld(true);
const source=[];base.traverse(o=>{if(o.isMesh)source.push([o,o.geometry,o.material,o.matrixWorld.toArray(),o.visible]);});
const floors=source.map(s=>s[0]);
const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(floors,false)[0]?.point.y??null;};
const seats={};
for(const k of ['lot-35-north-west','lot-41-north-east','w278-25-south-east']){
 const {eye,aim}=poses[k],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.09,[k,eye,ground]);seats[k]={eye,aim,ground};
}
const updated=buildMarketGardenCorners({scene,lots,floorY}),newGeometry=scene.children.at(-1);
assert.equal(updated.lot35.counters.length,4);assert.equal(updated.lot41.trellises.length,4);
assert(updated.triangles<65000);scene.updateMatrixWorld(true);
let clearDoorRays=0;
for(const [x,z,dx,dz] of [[-84.5,34,0,1],[-51,45.7,0,1],[-40.59,55.711,-1,0],[-40.59,50.6713,-1,0]])
 for(const dx2 of [-.65,-.325,0,.325,.65])for(const y of [.41,.70,1.15,1.48,1.83]){
  ray.set(V(x+dz*dx2,y,z-dx*dx2),V(dx,0,dz));ray.far=2.6;
  assert.equal(ray.intersectObject(newGeometry,true).length,0,[x,y,z]);clearDoorRays++;
 }
for(const [o,g,m,w,v] of source){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.deepEqual(o.matrixWorld.toArray(),w);assert.equal(o.visible,v);
}
console.log(JSON.stringify({updated,clearDoorRays,seats,sourceMeshes:source.length}));
