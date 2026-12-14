import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native bridge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
import {buildJunctionDeckBearings} from './junction-deck-bearings.mjs';
const scene=new T.Scene();scene.add(base);const initial=new Map();
base.traverse(o=>{if(o.isMesh)initial.set(o,[o.geometry,o.material,o.visible]);});
const r=buildJunctionDeckBearings(scene,base);
const bb=new T.Box3().setFromObject(r.root,true);assert(bb.max.y<17.49&&bb.min.y>16.0);
assert.equal(r.receipt.height,18);assert.equal(r.receipt.bearingSaddles,4);
let changed=0;
for(const [o,[g,m,v]] of initial){assert(g===o.geometry&&v===o.visible);if(m!==o.material){assert(o.name.includes('Station6_top_deck'));changed++;}}
assert.equal(changed,1);
r.toggle(false);for(const [o,[g,m,v]] of initial)assert(g===o.geometry&&m===o.material&&v===o.visible);
console.log(JSON.stringify(r.receipt));
