import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitMainStreetPaving,mainPavingBounds,mainPavingRegions} from './main-street-worn-paving.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
scene.updateMatrixWorld(true);
const native=[],refs=new Map();
scene.traverse(o=>{if(o.isMesh){native.push(o);refs.set(o,[o.geometry,o.material,o.visible]);}});
const r=new T.Raycaster(),p=new T.Vector3(),dn=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{
 r.set(p.set(x,.63,z),dn);r.far=1;
 return r.intersectObjects(native,false)[0]?.point.y??null;
};
const calls=[];
const observed=fitMainStreetPaving({T,scene,floorY:(x,z)=>{const y=floorY(x,z);calls.push([x,y,z]);return y;}});
assert(calls.length===675);
assert.equal(calls.length,observed.supportSamples);
for(const [x,y,z] of calls)assert.equal(floorY(x,z),y);
for(let i=1;i<mainPavingRegions.length;i++)assert.equal(mainPavingRegions[i-1][2],mainPavingRegions[i][1]);
assert.equal(mainPavingRegions[0][1],mainPavingBounds.z[0]);assert.equal(mainPavingRegions.at(-1)[2],mainPavingBounds.z[1]);
let n=0,shaders=new Set();
const bound=new T.Box3(new T.Vector3(-122.5,-.16,-6.42),new T.Vector3(-64.5,.24,6.42));
for(const [o,[g,m,v]] of refs){
 assert.equal(o.geometry,g);assert.equal(o.visible,v);
 if(o.material===m)continue;
 n++;
 assert(bound.intersectsBox(g.boundingBox.clone().applyMatrix4(o.matrixWorld)));
 for(const x of Array.isArray(o.material)?o.material:[o.material]){
  if(!x.customProgramCacheKey().startsWith('main-street-worn-paving-v1/'))continue;
  const s={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <roughnessmap_fragment>'};
  x.onBeforeCompile(s,{});
  assert.equal(s.vertexShader.split('varying vec3 mainPavingP').length,2);
  assert.equal(s.fragmentShader.split('vec3 mpCell(').length,2);
  assert(s.fragmentShader.includes('mask*.984'));
  shaders.add(x);
 }
}
assert.equal(n,observed.meshCount);
assert.equal(shaders.size,observed.materialCount);
console.log(JSON.stringify(observed,null,2));
