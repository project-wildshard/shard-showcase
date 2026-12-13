import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildNorthCourseSawtooth,northCourseRidgeHeight} from './north-course-sawtooth.mjs';
globalThis.self=globalThis;
const b=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native-north-layout',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const before=new Map();base.traverse(o=>{if(o.isMesh)before.set(o,[o.geometry,o.material,o.visible,o.matrixWorld.clone()]);});
const x=buildNorthCourseSawtooth(scene,base);
assert(x.receipt.sceneryOnly&&x.receipt.rootedTrees>=85&&x.receipt.peak>36);
let seamSamples=0;
for(let a=-247;a<=3;a+=.36)for(const z of [-245.06,-245,-244.99,-244.94]){assert(northCourseRidgeHeight(a,z)<0);seamSamples++;}
for(const [o,[g,m,v,x]] of before)assert(o.geometry===g&&o.material===m&&o.visible===v&&o.matrixWorld.equals(x));
const box=new T.Box3().setFromObject(x.root,true);assert(box.max.z<=-244.98&&box.min.z>=-355);
console.log(JSON.stringify({...x.receipt,seamSamples}));
