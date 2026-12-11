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
import {rebuildGateLandingSilhouettes} from './gate-landing-silhouettes.mjs';

const seats={};
for(const key of ['park-out','stable-in','w278-25-south-east']){
 const {eye,aim}=poses[key],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.115,[key,ground]);seats[key]={...poses[key],ground};
}
const studies={};
for(const style of ['coppice','stone','grove']){
 const report=rebuildGateLandingSilhouettes({scene,base,floorY,style}),added=scene.children.at(-1);
 scene.updateMatrixWorld(true);
 assert.equal(report.style,style);
 assert(report.collisionUnchanged&&report.stable.materialOnly&&report.triangles<48000&&report.aperture===12.2);
 assert(report.sections.every(r=>r.beginZ>69.72&&(r.highCanopy?r.placed===1&&r.maxHeight<6.5:r.placed>=5&&r.maxHeight<3)));
 let routeRays=0,vertices=0;
 added.traverse(o=>{
  if(!o.isMesh)return;
  const p=o.geometry.attributes.position;
  for(let j=0;j<p.count;j++){
   assert(Number.isFinite(p.getY(j)));
   assert(Math.abs(p.getX(j)+95)>=6.10,[style,p.getX(j),p.getZ(j)]);
   assert(p.getZ(j)>69.72);vertices++;
  }
 });
 for(let i=0;i<=28;i++)for(let j=-10;j<=10;j++){
  ray.set(V(-95+6.10*j/10,4,68.8+i*.81),V(0,-1,0));ray.far=4.25;
  assert.equal(ray.intersectObject(added,true).length,0);routeRays++;
 }
 for(const [o,g,m,w,v] of src){
  assert.equal(o.geometry,g);assert.equal(o.visible,v);assert.deepEqual(o.matrixWorld.elements,w);
  if(o.material!==m){
   assert.match(o.name,/Stable.to.paddock.approach|Stable.Lane.exact.12|road|paving|threshold|landing|wheel|apron/i);
   const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#define EXISTING 1\n#include <roughnessmap_fragment>'};
   o.material.onBeforeCompile(shader);
   assert(shader.fragmentShader.includes('}\n\n#define EXISTING 1'));
   o.material=m;
  }
 }
 studies[style]={report,routeRays,vertices};
 scene.remove(added);
}
console.log(JSON.stringify({studies,seats,nativeMeshes:src.length}));
