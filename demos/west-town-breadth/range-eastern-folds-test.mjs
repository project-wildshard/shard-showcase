import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildRangeEasternFolds,rangeEasternHeight} from './range-eastern-folds.mjs';
globalThis.self=globalThis;
const b=process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url);
const bytes=await readFile(b);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const state=new Map();base.traverse(o=>{if(o.isMesh)state.set(o,[o.geometry,o.material,o.visible]);});
const test=new T.Scene(), a=buildRangeEasternFolds(test,base);
assert(a.receipt.plantedTrees>=100&&a.receipt.peak>10);
let protectedSamples=0,southJoins=0;
for(let z=136;z<=248;z+=.277)for(const x of [2.985,3,3.02,3.03]){
 assert.equal(rangeEasternHeight(x,z),-.30);protectedSamples++;
}
for(let x=2.985;x<=148;x+=.227)for(const z of [247.955,247.98,248,248.015]){
 assert.equal(rangeEasternHeight(x,z),-.30);southJoins++;
}
for(const [o,[geo,mat,v]] of state)assert(o.geometry===geo&&o.material===mat&&o.visible===v);
const box=new T.Box3().setFromObject(a.root);
assert(box.min.x>=2.98499&&box.max.z<=248.016);
assert.equal(a.root.children.filter(o=>o.isInstancedMesh).length,6);
console.log(JSON.stringify({...a.receipt,protectedSamples,southJoins}));
