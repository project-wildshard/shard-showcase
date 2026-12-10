import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {paintNorthwestCourt} from './northwest-court-floor.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
base.updateMatrixWorld(true);
const meshes=[];
base.traverse(o=>{if(o.isMesh)meshes.push(o);});
const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
const hit=(x,z)=>{
 ray.set(p.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(meshes,false)[0];
};
const snapshot=meshes.map(o=>[o,o.geometry,o.material,o.visible]);
const samples=[];
for(let x=-127.8;x<=-95.9;x+=.73)for(let z=-36.05;z<=-19.1;z+=.67){
 const a=hit(x,z);if(a)samples.push({x,z,mesh:a.object,y:a.point.y});
}
const proof=paintNorthwestCourt({base,floorY:(x,z)=>hit(x,z)?.point.y??null});
const physicalSources=new Set([proof.donor]);
for(const [o,g,m,v] of snapshot){
 assert.equal(o.geometry,g);
 assert.equal(o.visible,v);
 if(!physicalSources.has(o.name)){assert.equal(o.material,m);continue;}
 assert.notEqual(o.material,m);assert.equal(o.material.map,m.map);assert.equal(o.material.roughness,m.roughness);
 const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <alphamap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(shader,null);
 assert(shader.vertexShader.includes('nwCourtWorld=(modelMatrix'));
 assert(shader.fragmentShader.includes('ncFlag')&&shader.fragmentShader.includes('dFdx(ncRelief)')&&!shader.fragmentShader.includes('@@DONOR@@'));
}
for(const s of samples){
 const a=hit(s.x,s.z);
 assert.equal(a.object,s.mesh);assert.equal(a.point.y,s.y);
}
const negative=meshes.filter(o=>/R02_source_cross_lane_north_fragment|R02_source_north_back_alley_west/.test(o.name));
assert(negative.length===2&&negative.every(o=>snapshot.find(s=>s[0]===o)[2]===o.material));
console.log(JSON.stringify({...proof,unchangedGroundAndDonorSamples:samples.length},null,2));
