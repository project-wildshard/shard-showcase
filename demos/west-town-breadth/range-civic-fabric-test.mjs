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
import {dressPlazaEdges} from './plaza-shelters.mjs';
import {fitRangeCivicFabric} from './range-civic-fabric.mjs';

const seats={};
const fixedGatehouse={eye:[-22.717514421272202,1.7900000035762784,.28248557872779845],aim:[-16.27,3.12,6.73],f:64};
for(const k of ['range-in','plaza-south-shelters','lot-09-north-west','w278-25-south-east']){
 const p=k==='lot-09-north-west'?fixedGatehouse:poses[k],ground=floorY(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.7)<.106,[k,p.eye,ground]);
 seats[k]={...p,ground};
}
const control=new T.Mesh(new T.BoxGeometry(1,.05,1),new T.MeshStandardMaterial({name:'ground paving'}));
control.position.set(-41,.05,-19);scene.add(control);
const tallPier=new T.Mesh(new T.BoxGeometry(1,3,1),new T.MeshStandardMaterial({name:'road paving'}));
tallPier.position.set(-35,1.5,65);scene.add(tallPier);
const shared=control.material,high=tallPier.material;
const shelter=dressPlazaEdges({scene,floorY}),added=[];
scene.children.at(-1).traverse(o=>{if(o.isMesh)added.push(o);});
scene.updateMatrixWorld(true);
const oldAdded=added.map(o=>[o,o.geometry,o.material,o.matrixWorld.elements.slice(),o.visible]);
const receipt=fitRangeCivicFabric(scene);
assert(shelter.centralPathsUnchanged&&shelter.addedMeshes===3);
assert.equal(receipt.which[3],1);
assert(receipt.which.every(x=>x>0));
assert.equal(control.material,shared);assert.equal(tallPier.material,high);
assert.equal(receipt.nativeGeometryChanged,false);
let n=0,allShaders=0;
for(const [o,geom,m,world,v] of [...src,...oldAdded]){
 assert.equal(o.geometry,geom);assert.deepEqual(o.matrixWorld.elements,world);assert.equal(o.visible,v);
 if(o.material===m)continue;
 const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#define PRIOR_SOURCE_1\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(shader);
 assert(shader.fragmentShader.includes('}\n\n#define PRIOR_SOURCE_1'));
 assert(shader.fragmentShader.includes('rcfRelief'));
 for(const s of ['RCF_RANGE_FLOOR','RCF_COURT_FLOOR','RCF_WALL','RCF_CLOTH'])if(shader.fragmentShader.includes('#define '+s+' 1'))allShaders++;
 n++;
}
assert.equal(n,receipt.materialsChanged);
assert.equal(allShaders,receipt.which.reduce((a,b)=>a+b,0));
console.log(JSON.stringify({receipt,seats,sourceMeshCount:src.length,cameraSupports:4}));
