import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {surfaceGatePavedLandings} from './gate-paved-landings.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'tex',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
scene.updateMatrixWorld(true);
const native=[],refs=new Map(),names=[];
scene.traverse(o=>{
 if(o.isMesh){native.push(o);refs.set(o,[o.geometry,o.material,o.visible,o.matrixWorld.elements.slice(),o.geometry.attributes.position.array.slice(),o.material.onBeforeCompile]);}
 names.push(o);
});
const r=new T.Raycaster(),p=new T.Vector3(),dn=new T.Vector3(0,-1,0);
const calls=[];
const floor=(x,z)=>{
 r.set(p.set(x,.63,z),dn);r.far=1;
 const hit=r.intersectObjects(native,false)[0];
 return hit?[hit.object.uuid,hit.point.y]:[null,null];
};
const observed=surfaceGatePavedLandings({scene,floorY:(x,z)=>{const a=floor(x,z);calls.push([x,z,...a]);return a[1];}});
assert(observed.landings.every(o=>o.samples>=270));
assert.equal(observed.collidersChanged,false);
assert.equal(observed.geometryChanged,false);
for(const [x,z,id,y] of calls)assert.deepEqual(floor(x,z),[id,y]);
const after=[];scene.traverse(o=>after.push(o));assert.deepEqual(after,names);
const mats=new Set();
for(const [o,[g,m,v,t,pos,originalCompile]] of refs){
 assert.equal(o.geometry,g);assert.equal(o.visible,v);assert.deepEqual(o.matrixWorld.elements,t);
 assert.deepEqual(g.attributes.position.array,pos);
 assert.equal(o.material,m);
 if(o.material.onBeforeCompile!==originalCompile){
  mats.add(o.material);
  const s={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <roughnessmap_fragment>\n#include <metalnessmap_fragment>'};
  o.material.onBeforeCompile(s,{});
  assert(s.vertexShader.includes('gplWorld=(modelMatrix'));
  assert.equal(s.fragmentShader.split('float gplHash(').length,2);
  assert(s.fragmentShader.includes('mask*.93'));
  const composite={
   vertexShader:'varying vec3 priorWorld;\n#include <worldpos_vertex>\n priorWorld=(modelMatrix*vec4(transformed,1.)).xyz;',
   fragmentShader:'varying vec3 priorWorld;\n#include <roughnessmap_fragment>\n#include <metalnessmap_fragment>'
  };
  o.material.onBeforeCompile(composite,{});
  assert(!composite.vertexShader.includes('gplWorld'));
  assert(composite.fragmentShader.startsWith('#define gplWorld priorWorld\n'));
 }
}
assert.equal(observed.materialOrderUnchanged,true);assert.equal(observed.materials,mats.size);
const seatGround=[["west-in",-132,.8],["park-in",-95.2,65.6],["range-in",-36,64]].map(([id,x,z])=>{
 const y=floor(x,z)[1];assert(y!==null&&Math.abs(y)<.11);
 return {id,eye:[x,1.70,z],groundY:+y.toFixed(5)};
});
console.log(JSON.stringify({...observed,unchangedRays:calls.length,seatGround}));
