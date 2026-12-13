import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildMoversCourseMaterials} from './movers-course-materials.mjs';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native-movers-course-validation',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const originals=new Map();base.traverse(o=>{if(o.isMesh)originals.set(o,[o.geometry,o.material,o.visible]);});
const pass=buildMoversCourseMaterials(base);
assert(pass.receipt.safetyOrangeRetained&&pass.receipt.originalGeometry&&pass.receipt.originalMeshes===65);
let n=0,retained=0;
for(const [o,[g,m,v]] of originals){
 assert(o.geometry===g&&o.visible===v);
 if(/^MOVERS.*(?:Route_label|warm_edges|indicator|sign)/i.test(o.name)||m.name==='MOVERS warm edges'){assert(o.material===m);retained++;}
 if(o.material===m)continue;
 n++;
 const test={vertexShader:'guard',fragmentShader:'#include <metalnessmap_fragment>'};o.material.onBeforeCompile(test,undefined);
 assert(test.vertexShader==='guard'&&!/^\s*varying /m.test(test.fragmentShader)&&test.fragmentShader.includes('vViewPosition'));
}
assert(n===65&&retained>=6);
pass.toggle(false);for(const [o,[g,m,v]] of originals)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...pass.receipt,unchangedSigns:retained}));
