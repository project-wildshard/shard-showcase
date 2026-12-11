import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildStreetWeatherRooms} from './street-weather-rooms.mjs';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
base.updateMatrixWorld(true);
const original=[];base.traverse(o=>{if(o.isMesh)original.push([o,o.geometry,o.material,o.visible]);});
const native=original.map(q=>q[0]),v=new T.Vector3(),down=new T.Vector3(0,-1,0),ray=new T.Raycaster();
const floorY=(x,z)=>{ray.set(v.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(native,false)[0]?.point.y??null;};
const scene=new T.Group(),receipt=buildStreetWeatherRooms({scene,lots,floorY});
scene.updateMatrixWorld(true);
const [cross,water,weavers]=scene.children[0].children;
const tests=[
 {g:cross,x:-88.64,z:-12,rot:-Math.PI/2,u:[-4.98,-3.96,-2.19,0,2.19,3.96,4.98],offsets:[.22,.54,.91,1.39]},
 {g:water,x:-47,z:36.4,rot:Math.PI,u:[-3.46,-2.69,-1.73,0,1.73,2.69,3.46],offsets:[.19,.48,.82,1.08]},
 {g:weavers,x:-90.56,z:-25.5,rot:-Math.PI/2,u:[-4.53,-3.67,-2.19,0,2.19,3.96,4.98],offsets:[.22,.54,.91,1.39]}
];
let cover=0,clear=0;
for(const {g,x,z,rot,u,offsets} of tests){
 const t=new T.Matrix4().makeRotationY(rot).setPosition(x,0,z),N=new T.Vector3(0,0,-1).transformDirection(t);
 for(const i of u)for(const j of offsets){
  const s=new T.Vector3(i,5.78,j).applyMatrix4(t);
  ray.set(s,down);ray.far=3;
  const q=ray.intersectObject(g,true)[0];
  assert(q&&q.point.y>2.96&&q.point.y<4.29,[i,j,q?.point.y]);cover++;
 }
 for(const i of u)for(const y of [.41,.92,1.44,1.85,2.30,2.60]){
  ray.set(new T.Vector3(i,y,1.80).applyMatrix4(t),N);ray.far=1.90;
  assert(!ray.intersectObject(g,true).length,[i,y]);clear++;
 }
}
assert(original.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
const seats={};
for(const [key,eye] of Object.entries({
 'cross-north-footway':[-95,1.7,-7.1],
 'street-lot-38-north':[-36.5,1.770000000298023,29.4],
 'town-park':[-95.12,1.77,46.55]
})){
 const ground=floorY(eye[0],eye[2]);
 assert(ground!=null&&Math.abs(eye[1]-ground-1.7)<.105,[key,ground]);seats[key]={eye,ground};
}
console.log(JSON.stringify({receipt,seats,roofCoverageRays:cover,doorAndLaneClearances:clear,nativeMeshIdentities:original.length}));
