import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {carriagewayMask,fitWestMarketCarriageway} from './west-market-carriageway.mjs';
import {mainPavingMaterial} from './main-street-worn-paving.mjs';
import {poses} from './poses.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const review=await readFile(new URL('./review.mjs',import.meta.url),'utf8');
const {scene}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
scene.updateMatrixWorld(true);
const road=scene.getObjectByName('ZIP_|_Main_Street_measured_section'),original=road.material;
let called=0;original.onBeforeCompile=()=>{called++;};
road.material=mainPavingMaterial(original);
const native=[];
scene.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),o.material,o.visible,new T.Box3().setFromObject(o,true)]);});
const ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p),D=V(0,-1,0);
function floorY(x,z){
 const near=native.filter(([, , , , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o);
 ray.set(V(x,.63,z),D);ray.far=.93;
 return ray.intersectObjects(near,false)[0]?.point.y??null;
}
const before=[];
const proof=fitWestMarketCarriageway({scene,floorY:(x,z)=>{const y=floorY(x,z);before.push([x,y,z]);return y;}});
let changed=0;
for(const [o,g,m,mat,visible,b] of native){
 assert.equal(g,o.geometry);assert.equal(o.visible,visible);
 assert.deepEqual(o.matrixWorld.elements,m);
 if(o.material===mat)continue;
 assert(b.max.y<=.279+1e-5&&b.min.y>=-.35-1e-5,[o.name,b.min.y,b.max.y]);
 assert.equal(o.material.customProgramCacheKey().split('|west-market-carriageway-v2').length,2);
 assert.equal(o.material.name,mat.name+' · West Market carriageway');changed++;
}
assert(changed>=4&&changed===proof.meshCount&&before.length===proof.supportSamples);
for(const [x,y,z] of before)assert.equal(floorY(x,z),y);
const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <roughnessmap_fragment>\n#include <metalnessmap_fragment>\n#include <normal_fragment_maps>'};
road.material.onBeforeCompile(shader,{});
assert.equal(called,1);
assert(shader.vertexShader.includes('mainPavingP')&&shader.vertexShader.includes('wm310World'));
assert(shader.fragmentShader.indexOf('mask*.984')<shader.fragmentShader.indexOf('mask*.94'));
assert(shader.fragmentShader.includes('U*grad310.x')
 &&shader.fragmentShader.includes('if(mask>.00001)'));
assert.equal(carriagewayMask(-100,9),0);
assert.equal(carriagewayMask(-48,0),0);
assert.equal(carriagewayMask(-100,0,1),0);
assert(carriagewayMask(-95.1,4.01)<.11&&carriagewayMask(-95.1,-4.01)>.98);
assert(carriagewayMask(-124,0)>.98&&carriagewayMask(-128,0)<.20);
assert(carriagewayMask(-122,-1)>.99&&carriagewayMask(-85,-1)>.99);
const seats={};
for(const k of ['vacant6-corner','corner-lot-03-south-west','main-west-pedestrian','w278-25-south-east']){
 const found=(new RegExp('"'+k+'":(\\{[^\\n]*\\})')).exec(review);
 const p=found?JSON.parse(found[1]):poses[k],g=floorY(p.eye[0],p.eye[2]);
 assert(g!==null&&Math.abs(g-p.eye[1]+1.7)<.108,[k,g,p.eye]);
 seats[k]={...p,ground:g};
}
console.log(JSON.stringify({proof,seats,nativeMeshes:native.length,priorHookCalls:called,recheckedSupports:before.length},null,2));
const finished=road.material;
proof.toggle(false);
assert(native.every(([mesh,shape,world,prior])=>mesh.geometry===shape&&mesh.material===prior));
proof.toggle(true);assert.equal(road.material,finished);
assert.equal(carriagewayMask(-79.2,0)<=1,true);
