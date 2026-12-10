import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fitCrossLaneSaddle} from './cross-lane-saddle.mjs';
import {fitMarketAprons} from './market-aprons.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
base.updateMatrixWorld(true);
const meshes=[];base.traverse(o=>{if(o.isMesh)meshes.push(o);});
const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
const hit=(x,z)=>{
 ray.set(p.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(meshes,false)[0];
};
const scene=new T.Group(),floorY=(x,z)=>hit(x,z)?.point.y??null;
scene.add(base);
const apron=fitMarketAprons({scene,floorY});
const snapshot=[];scene.traverse(o=>{if(o.isMesh)snapshot.push([o,o.geometry,o.material,o.visible]);});
const samples=[];
for(let x=-104.6;x<=-91.15;x+=.395)for(let z=-37.9;z<=-21.0;z+=.425){
 const a=hit(x,z);if(a)samples.push({x,z,mesh:a.object,y:a.point.y});
}
const proof=fitCrossLaneSaddle({base,scene,floorY,apron});
const names=new Set(proof.painted.map(q=>q.name));
let changed=0;
for(const [o,g,m,v] of snapshot){
 assert.equal(o.geometry,g);assert.equal(o.visible,v);
 if(!names.has(o.name)){assert.equal(o.material,m);continue;}
 assert.notEqual(o.material,m);assert.equal(o.material.map,m.map);assert.equal(o.material.roughness,m.roughness);
 const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <alphamap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(shader,null);
 assert(shader.vertexShader.includes('clWorld=(modelMatrix'));
 assert(shader.fragmentShader.includes('clSetts')&&shader.fragmentShader.includes('dFdx(clRelief)'));
 changed++;
}
assert.equal(changed,6);
for(const s of samples){
 const a=hit(s.x,s.z);
 assert.equal(a.object,s.mesh);assert.equal(a.point.y,s.y);
}
console.log(JSON.stringify({...proof,unchangedGroundAndDonorSamples:samples.length},null,2));
