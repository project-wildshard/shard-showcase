import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)), V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster();scene.add(base);scene.updateMatrixWorld(true);
const src=[];base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.material,o.matrixWorld.elements.slice(),o.visible]);});const meshes=src.map(s=>s[0]);
const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
import {hangMarketAxis,surfaceMarketAxis,finishCivicCollar} from './market-civic-axis.mjs';
const seats={};
for(const key of ['west-in','street-06','civic-entry','plaza-center-ground']){
 const {eye,aim}=poses[key],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.116,[key,eye,ground]);
 seats[key]={eye,aim,ground};
}
const rig=hangMarketAxis({scene}),span=scene.children.at(-1);
const ground=surfaceMarketAxis(scene),collar=finishCivicCollar(base);
assert(collar.materialOnly);
scene.updateMatrixWorld(true);
assert.equal(rig.links.length,2);assert(rig.noPosts&&ground.renderOnly&&ground.donors.length>=3);
let routeRays=0;
for(const {x,span:width,panels,mountY} of rig.links){
 assert(panels.length===2&&panels.every(q=>q.minY>=3.55&&q.paintedCells>90));
 for(let i=0;i<9;i++)for(let j=-12;j<=12;j++){
  ray.set(V(x-1.05+.2625*i,3.29,j*.25),V(0,-1,0));ray.far=3.36;
  assert.equal(ray.intersectObject(span,true).length,0);
  routeRays++;
 }
 for(const [i,y] of mountY.entries()){
  const sign=i?1:-1;
  ray.set(V(x,y,sign*(width/2-.55)),V(0,0,sign));ray.far=1.0;
  const hit=ray.intersectObjects(meshes,false)[0];
  assert(hit&&Math.abs(Math.abs(hit.point.z)-width/2)<.32,[x,y,hit?.point.toArray()]);
 }
}
src.forEach(([o,g,,w,s])=>{assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,w);assert.equal(o.visible,s);});
console.log(JSON.stringify({rig,ground,collar,seats,routeRays,noNativeGeometryChanged:true},null,2));
