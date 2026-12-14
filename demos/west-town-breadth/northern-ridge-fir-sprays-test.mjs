import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native bridge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
import {buildNorthCourseSawtooth} from './north-course-sawtooth.mjs';
import {buildNorthernRidgeFirSprays} from './northern-ridge-fir-sprays.mjs';
const scene=new T.Scene();scene.add(base);const h=buildNorthCourseSawtooth(scene,base).root;
const pine=h.children.find(o=>o.isInstancedMesh&&o.geometry.hasAttribute('color')),stem=h.children.find(o=>o.isInstancedMesh&&!o.geometry.hasAttribute('color'));
const r=buildNorthernRidgeFirSprays(scene),mat=new T.Matrix4(),old=new T.Matrix4();
let copied=0;
for(const [k,band] of r.root.children.entries())for(let i=0;i<band.count;i++){
 band.getMatrixAt(i,mat);pine.getMatrixAt(i*3+k,old);assert(mat.equals(old));
 assert(mat.elements[14]<-245);copied++;
}
assert.equal(copied,116);assert(!pine.visible&&stem.visible);
r.toggle(false);assert(pine.visible&&stem.visible);
console.log(JSON.stringify(r.receipt));
