import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native bridge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
import {buildJunctionLiftHeadhouse} from './junction-lift-headhouse.mjs';
const scene=new T.Scene();scene.add(base);
const initial=new Map();base.traverse(o=>{if(o.isMesh)initial.set(o,[o.geometry,o.material,o.visible]);});
const r=buildJunctionLiftHeadhouse(scene,base);
let changed=0;
for(const [o,[g,m,v]] of initial){assert(g===o.geometry&&v===o.visible);if(m!==o.material){changed++;assert(/Station5_lift_(?:head_beam|cage_floor)/.test(o.name));}}
assert.equal(changed,2);assert.equal(r.receipt.overheadPulleys,4);assert.equal(r.receipt.visibleGuideCables,4);
r.toggle(false);for(const [o,[g,m,v]] of initial)assert(g===o.geometry&&m===o.material&&v===o.visible);
console.log(JSON.stringify(r.receipt));
