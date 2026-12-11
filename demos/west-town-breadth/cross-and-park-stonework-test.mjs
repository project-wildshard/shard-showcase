import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {fitCrossAndParkStonework} from './cross-and-park-stonework.mjs';
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),mesh=[],ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
scene.add(base);scene.updateMatrixWorld(true);base.traverse(o=>{if(o.isMesh)mesh.push([o,o.geometry,o.material,o.matrixWorld.elements.slice()]);});
const native=mesh.map(q=>q[0]);
const ground=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(native,false)[0]?.point.y??null;};
const first=[];
for(const z of [-20,-15,-9,-2,3,9,15,18,53,56,58,60,62,65,69,87.5])
 for(let x=-99;x<=-91;x+=.625)first.push([x,z,ground(x,z)]);
const result=fitCrossAndParkStonework({scene,floorY:ground});
scene.updateMatrixWorld(true);
assert.deepEqual(first.map(([x,z])=>ground(x,z)),first.map(p=>p[2]));
assert(result.streets.every(q=>q.flags>=125&&q.maximumRenderLift<.07));
assert.equal(result.buttresses.length,4);
for(const [o,g,m,w] of mesh){assert.equal(o.geometry,g);assert.equal(o.material,m);assert.deepEqual(o.matrixWorld.elements,w);}
const [,roads,piers]=scene.children;
let clear=0;
for(const x of [-6.07,-5.87,-4,-1,0,1,4,5.87,6.07]){
 for(const y of [.23,.58,1.7,2.4,3.5,5.9,6.19]){
  ray.set(V(-95+x,y,53),V(0,0,1));ray.far=14;
  assert.equal(ray.intersectObjects([roads,piers],true).length,0,[x,y]);clear++;
 }
}
const seats={};
for(const k of ['cross-north-footway','cross-south-footway','cross-town-junction','park-in','park-out','park-to-range','w278-25-south-east']){
 const {eye,aim}=poses[k],y=ground(eye[0],eye[2]);
 assert(y!==null&&Math.abs(eye[1]-y-1.7)<.12,[k,eye,y]);seats[k]={eye,aim,ground:y};
}
console.log(JSON.stringify({nativeMeshCount:native.length,stableGroundSamples:first.length,clearGateRays:clear,seats,streets:result.streets.map(({support,...p})=>p),buttresses:result.buttresses}));
