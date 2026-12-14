import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {dressGuildStreetLimePlaster} from './guild-street-lime-plaster.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const state=[];
scene.traverseVisible(o=>{if(o.isMesh)state.push({o,g:o.geometry,mat:o.material});});
const d=dressGuildStreetLimePlaster(scene);
assert(d.receipt.affectedBatches>=4&&d.receipt.newDrawCalls===0);
const changed=state.filter(r=>r.o.material!==r.mat);
assert.equal(changed.length,d.receipt.affectedBatches);
assert(state.every(r=>r.o.geometry===r.g));
for(const {o} of changed){
 const s={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <metalnessmap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(s);
 assert(s.vertexShader.includes('guildLimeWorld=')&&s.fragmentShader.includes('guildHeight'));
}
d.toggle(false);assert(state.every(r=>r.o.material===r.mat));
d.toggle(true);assert.equal(state.filter(r=>r.o.material!==r.mat).length,changed.length);
console.log(JSON.stringify(d.receipt));
