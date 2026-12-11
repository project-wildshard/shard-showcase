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
import {buildGateRainBanks,wearWestEntrance} from './gate-rain-banks.mjs';
const seats={};
for(const k of ['west-in','west-out','movers-east-pier-inward','movers-threshold-arch','w278-25-south-east']){
 const {eye,aim}=poses[k],y=floorY(eye[0],eye[2]);
 assert(y!==null&&Math.abs(eye[1]-y-1.7)<.115,[k,eye,y]);
 seats[k]={eye,aim,ground:y};
}
const bank=buildGateRainBanks({scene,base,floorY}),rain=scene.children.at(-1);
const entrance=wearWestEntrance(scene);
assert.equal(bank.banks.length,4);
assert(bank.banks.every(x=>x.patches>=250&&x.maxRise<.77));
assert(bank.triangles<80000);
assert(entrance.slots>=2);
for(const [o,g,m,w,s] of src){
 assert.equal(o.geometry,g);assert.equal(o.visible,s);assert.deepEqual(o.matrixWorld.elements,w);
 if(o.material!==m)assert.match(o.name,/ZIP_|source_ground_plane_and_added_circulation_4$/);
}
scene.updateMatrixWorld(true);
let unobstructedSamples=0;
for(const [a,b,n,w,v] of [[-166,-120,47,5.75,true],[-87,-60,28,3.72,false]])
 for(let i=0;i<n;i++)for(let j=-6;j<=6;j++){
  const u=a+(b-a)*i/(n-1),t=w*j/6;
  ray.set(v?V(u,1.65,t):V(-95+t,1.65,u),V(0,-1,0));ray.far=2;
  assert.equal(ray.intersectObject(rain,true).length,0,[u,t,v]);unobstructedSamples++;
 }
console.log(JSON.stringify({bank,entrance,seats,unobstructedSamples,nativeMeshes:src.length}));
