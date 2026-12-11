import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildParkGrove,fitFarrierWeatherRoof,parkGroveRenewalBeds} from './park-grove-farrier-roof.mjs';
import {landscapeParkLawns} from './park-lawns.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)), V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const scene=new T.Scene(),ray=new T.Raycaster();scene.add(base);scene.updateMatrixWorld(true);
const src=[];base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.material,o.matrixWorld.elements.slice(),o.visible]);});const meshes=src.map(s=>s[0]);
const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
const seats={};
for(const k of ['park-to-range','park-out','lot-18-south-east','north18-service-face','w278-25-south-east']){
 const {eye,aim}=poses[k],y=floorY(eye[0],eye[2]);assert(y!==null&&Math.abs(eye[1]-y-1.7)<.115,[k,eye,y]);
 seats[k]={eye,aim,ground:y};
}
const a=landscapeParkLawns({scene,floorY});scene.remove(scene.children.at(-1));
const b=landscapeParkLawns({scene,floorY,renewBeds:parkGroveRenewalBeds});
assert.deepEqual(a.pockets.filter(q=>!parkGroveRenewalBeds.has(q.name)),b.pockets.filter(q=>!parkGroveRenewalBeds.has(q.name)));
assert(b.pockets.filter(q=>parkGroveRenewalBeds.has(q.name)).every(q=>q.trees.length===0));
const grove=buildParkGrove({scene,floorY}), farrier=fitFarrierWeatherRoof({scene,lots,floorY});
assert.equal(grove.proof.reduce((n,p)=>n+p.trees.length,0),5);assert(grove.proof.every(p=>p.cells>260));
assert(farrier.spans.every(p=>p.projection<1.22));assert.equal(farrier.newGroundPosts,0);
for(const [o,g,m,w,s] of src){assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,s);assert.deepEqual(o.matrixWorld.elements,w);}
scene.updateMatrixWorld(true);
const roof=scene.children.at(-1);let clearDoorRays=0;
for(const x of [-49,-48.1,-47.5,-47,-46.5,-46.1,-45.9])
 for(const y of [.4,.8,1.25,1.8,2.35,2.77]){
  ray.set(V(x,y,-45.5),V(0,0,-1));ray.far=4;
  assert.equal(ray.intersectObject(roof,true).length,0);clearDoorRays++;
 }
for(const z of [-55.4,-54.7,-54,-53.3,-52.7,-52.1,-51.5])
 for(const y of [.4,.8,1.25,1.8,2.35,2.77]){
  ray.set(V(-39.5,y,z),V(-1,0,0));ray.far=4;
  assert.equal(ray.intersectObject(roof,true).length,0);clearDoorRays++;
 }
console.log(JSON.stringify({nativeMeshes:src.length,seats,clearDoorRays,grove,farrier}));
