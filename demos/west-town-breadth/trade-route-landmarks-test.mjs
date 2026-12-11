import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildTradeRouteLandmarks} from './trade-route-landmarks.mjs';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
base.updateMatrixWorld(true);
const original=[];base.traverse(o=>{if(o.isMesh)original.push([o,o.geometry,o.material,o.visible]);});
const native=original.map(q=>q[0]),v=new T.Vector3(),down=new T.Vector3(0,-1,0),ray=new T.Raycaster();
const floorY=(x,z)=>{ray.set(v.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(native,false)[0]?.point.y??null;};
const scene=new T.Group(),receipt=buildTradeRouteLandmarks({scene,lots,floorY});
scene.updateMatrixWorld(true);
const [exchange,kiln]=scene.children[0].children;
const seats={};
for(const [key,eye] of Object.entries({
 'exchange33-north-west':[-96,1.770,17],
 'movers-trade-bend':[-94.6,1.76,-77.1],
 'town-park':[-95.12,1.77,46.55]
})){
 const ground=floorY(eye[0],eye[2]);
 assert(ground!=null&&Math.abs(eye[1]-ground-1.7)<.105,[key,ground]);
 seats[key]={eye,ground};
}
// Footprint and sightline checks complement the shared 1,929 joined-route probes.
const exchangeBounds=new T.Box3().setFromObject(exchange,true);
assert(exchangeBounds.max.x < -88.94 && exchangeBounds.min.z > 20.05);
const haulRoad=[[-95,-66],[-95,-76],[-92,-81],[-85,-84],[-75,-88]];
const distance=(x,z)=>Math.min(...haulRoad.slice(1).map(([bx,bz],i)=>{
 const [ax,az]=haulRoad[i],dx=bx-ax,dz=bz-az;
 const q=T.MathUtils.clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
 return Math.hypot(x-ax-q*dx,z-az-q*dz);
}));
let haulOffset=Infinity;
for(const mesh of kiln.children){
 const a=mesh.geometry.attributes.position;
 for(let i=0;i<a.count;i++) haulOffset=Math.min(haulOffset,distance(a.getX(i),a.getZ(i)));
}
assert(haulOffset>4.2,haulOffset);
let clear=0,recess=0;
for(const [group,rot,x,z,depth,min,max] of [[exchange,Math.PI,-89.75,21.31,1.29,-.73,.73],[kiln,-.11,-79,-95.8,3.22,-4.1,4.1]]){
 const transform=new T.Matrix4().makeRotationY(rot).setPosition(x,0,z);
 for(let i=0;i<=22;i++)for(const y of [.25,.8,1.3,1.8,2.25]){
  const u=min+(max-min)*i/22;
  ray.set(new T.Vector3(u,y,depth).applyMatrix4(transform),new T.Vector3(0,0,1).transformDirection(transform));
  ray.far=3;assert(!ray.intersectObject(group,true).length,[group.name,u,y]);clear++;
 }
 if(group===kiln){
  for(const u of [-2.42,-2.16,-1.94,1.38,1.57,1.91])for(const y of [.38,.91,1.49]){
   ray.set(new T.Vector3(u,y,3.2).applyMatrix4(transform),new T.Vector3(0,0,-1).transformDirection(transform));
   ray.far=4;const hit=ray.intersectObject(group,true)[0];
   assert(hit?.distance>2.68,[u,y,hit?.distance]);recess++;
  }
 }
}
assert(original.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
console.log(JSON.stringify({receipt,seats,minimumHaulRoadOffset:haulOffset,clearanceRays:clear,recessRays:recess,nativeMeshIdentities:original.length}));
