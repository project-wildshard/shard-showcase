import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {layMarketStreetSaddles,streetSaddleWeight} from './market-street-saddles.mjs';

const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'mock-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'');
const scene=new T.Group();scene.add(base);scene.updateMatrixWorld(true);
const meshes=[];base.traverse(o=>{if(o.isMesh)meshes.push([o,o.geometry,o.material,o.visible]);});
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),top=new T.Vector3();
const floorY=(x,z)=>{
 ray.set(top.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(meshes.map(q=>q[0]),false)[0]?.point.y??null;
};
const samples=[[-67.3,-29.11],[-58.1,-32.84],[-46.58,-33.26],[-41.63,-25.81],[-49,28],[-16,5],[-126,12]];
const before=samples.map(u=>floorY(...u));
const p=layMarketStreetSaddles({scene,base,floorY});
assert.deepEqual(samples.map(u=>floorY(...u)),before);
assert(meshes.every(([o,g,m,v])=>o.geometry===g&&o.visible===v&&(o.material!==m)===p.nativeDonors.includes(o.name)));
assert(p.aprons.length===3&&p.aprons.every(q=>q.flags>=26&&q.gutters>=12));
assert(!p.nativeGeometryChanged&&!p.nativeCollisionChanged);
assert(p.sections.every(q=>q.samples>=20));
assert(samples.slice(0,4).every(q=>streetSaddleWeight(...q)>.24));
assert(samples.slice(4).every(q=>streetSaddleWeight(...q)===0));
for(const n of p.nativeDonors){
 const o=scene.getObjectByName(n),s={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <alphamap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(s,null);
 assert(s.vertexShader.includes('msWorld=(modelMatrix*vec4(transformed,1.)).xyz'));
 assert(s.fragmentShader.includes('msRelief')&&s.fragmentShader.includes('msGrad'));
}
console.log(JSON.stringify({preservedNativeMeshes:meshes.length,nativeDonors:p.nativeDonors.length,measuredStreetSamples:p.sections.reduce((a,b)=>a+b.samples,0),aprons:p.aprons,floorControls:before}));
