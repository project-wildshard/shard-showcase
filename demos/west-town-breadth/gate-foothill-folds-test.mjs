import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildGateFoothillFolds} from './gate-foothill-folds.mjs';
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster(),scene=new T.Group();
scene.add(original);scene.updateMatrixWorld(true);
const native=[];original.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true),o.material,o.visible]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(native.filter(([o,geo,t,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const proof=buildGateFoothillFolds({base:original,scene,floorY});scene.updateMatrixWorld(true);
for(const [o,g,m,box,mat,vis] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);assert.equal(o.material,mat);assert.equal(o.visible,vis);}
const groundRoot=scene.children.at(-1),seats={};
for(const key of ['west-out','park-out','w278-25-south-east']){
 const p=poses[key],g=floorY(p.eye[0],p.eye[2]);assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.12,[key,g]);
 seats[key]={...p,ground:g};
}
let pathClear=0,roots=0,triangleCount=0;
for(const [i,p] of proof.folds.entries()){
 const meshes=groundRoot.children[i].children,road=(x,z)=>p.dir==='west'?Math.abs(z):Math.abs(x+95);
 for(const m of meshes){
  const a=m.geometry.getAttribute('position'),ix=m.geometry.index;triangleCount+=ix.count/3;
  for(let j=0;j<ix.count;j++){
   const k=ix.getX(j);assert(road(a.getX(k),a.getZ(k))>=6.485,[p.id,j]);
  }
 }
 for(const q of p.stemRoots){
  ray.set(V(q.x,q.rootY+.19,q.z),V(0,-1,0));ray.far=.38;
  const h=ray.intersectObject(meshes[0],false)[0];
  assert(h&&Math.abs(h.point.y-q.rootY)<.08,JSON.stringify([p.id,q,h?.point.y]));roots++;
 }
}
for(const [dir,a0,a1] of [['west',128,185],['park',60,111]]){
 for(let a=a0;a<a1;a+=.52)for(let b=-6.39;b<=6.4;b+=.38){
  const [x,z]=dir==='west'?[-a,b]:[-95+b,a];
  ray.set(V(x,7,z),V(0,-1,0));ray.far=7.17;
  const hits=ray.intersectObject(groundRoot,true);
  assert.equal(hits.length,0,[dir,x,z]);pathClear++;
 }
}
assert(proof.folds.length===6&&roots>=19&&proof.collisionChanged===false);
console.log(JSON.stringify({seats,pathClear,roots,triangleCount,nativeMeshes:native.length,proof},null,2));
