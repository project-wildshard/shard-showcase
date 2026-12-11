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
import {buildApproachCuttings} from './approach-cuttings.mjs';
const seats={};
for(const key of ['park-out','west-out','west-in','movers-out']){
 const {eye,aim}=poses[key],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.115,[key,eye,ground]);
 seats[key]={eye,aim,ground};
}
const report=buildApproachCuttings({scene,base,floorY}),cut=scene.children.at(-1);
assert.equal(report.sections.length,4);
for(const [o,g,m,t,s] of src){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,s);assert.deepEqual(o.matrixWorld.elements,t);
}
scene.updateMatrixWorld(true);
let clearRoutes=0;
for(const [a,b,n,w,west] of [[-200,-120,81,6.05,true],[60,119,60,6.14,false]]){
 for(let i=0;i<n;i++)for(let j=-6;j<=6;j++){
  const u=a+(b-a)*i/(n-1),t=w*j/6;
  ray.set(west?V(u,7,t):V(-95+t,7,u),V(0,-1,0));ray.far=8;
  assert.equal(ray.intersectObject(cut,true).length,0,[u,t,west]);clearRoutes++;
 }
}
const profiles=report.sections.map((s,i)=>{
 const g=cut.children[i].geometry,idx=g.index,a=g.attributes.position,n=g.attributes.normal;
 assert.equal(idx.count/3,s.triangles);
 assert(s.maxRise>=2.4&&s.maxRise<5.9&&s.minOffset>6.65);
 for(const k of new Set(idx.array)){
  const y=floorY(a.getX(k),a.getZ(k));
  assert(y!==null&&a.getY(k)>=y-.016&&n.getY(k)>=-.0001,[s.id,k,y,n.getY(k)]);
 }
 return {id:s.id,supportedIndices:idx.count};
});
console.log(JSON.stringify({report,profiles,seats,clearRoutes,nativeMeshes:src.length},null,2));
