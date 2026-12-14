import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native bridge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
import {buildWestJunctionCatchment} from './west-junction-catchment.mjs';
const all=new Map();
base.traverse(o=>{if(o.isMesh)all.set(o,[o.geometry,o.material,o.visible]);});
const fact=buildWestJunctionCatchment(base);
assert(fact.receipt.originalGeometryUnchanged&&fact.receipt.originalTraversalUnchanged);
let change=0;
for(const [o,[g,m,v]] of all){assert(g===o.geometry&&v===o.visible);if(m!==o.material){assert.equal(o.name,'WIP_precinct_ground');change++;}}
assert.equal(change,1);
fact.toggle(false);for(const [o,[g,m,v]] of all)assert(g===o.geometry&&m===o.material&&v===o.visible);
console.log(JSON.stringify(fact.receipt));
