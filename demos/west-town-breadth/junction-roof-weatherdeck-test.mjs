import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native bridge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
import {buildJunctionRoofWeatherdeck} from './junction-roof-weatherdeck.mjs';
const before=new Map();
base.traverse(o=>{if(o.isMesh)before.set(o,[o.geometry,o.material,o.visible]);});
const r=buildJunctionRoofWeatherdeck(base);
let count=0;
for(const [o,[g,m,v]] of before){assert(g===o.geometry&&v===o.visible);if(m!==o.material)count++;}
assert(count===1&&r.receipt.untouchedHookMeshes===2&&r.receipt.untouchedRoofGeometry);
r.toggle(false);
for(const [o,[g,m,v]] of before)assert(g===o.geometry&&m===o.material&&v===o.visible);
console.log(JSON.stringify(r.receipt));
