import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildNorthPastureFabric} from './north-pasture-fabric.mjs';
import {scanNorthPastureGround} from './north-pasture-support.mjs';
globalThis.self=globalThis;
const raw=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'north-support',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const geom=new Map();base.traverse(m=>{if(m.isMesh)geom.set(m,[m.geometry,m.material,m.visible]);});
const scene=new T.Scene();scene.add(base);
const support=scanNorthPastureGround(base);
let unchangedSamples=0;
for(let z=-96;z>=-124;z-=.33){assert(!support(-42,z));unchangedSamples++;}
const x=buildNorthPastureFabric({scene,base,support});
assert(x.receipt.grovePlants>=75&&x.receipt.trees>=10&&unchangedSamples>=80);
scene.updateMatrixWorld(true);
const r=new T.Raycaster(),v=new T.Vector3(),d=new T.Vector3(0,-1,0);
const root=scene.getObjectByName('Northern grazed fields and pollarded field boundaries');
for(let z=-82;z>=-130;z-=.47)for(let a=-48;a<=-36;a+=.9){
 r.set(v.set(a,7,z),d);r.far=7.1;assert.equal(r.intersectObject(root,true).length,0,[a,z]);unchangedSamples++;
}
x.toggle(false);for(const [m,[g,a,b]] of geom)assert(m.geometry===g&&m.material===a&&m.visible===b);
x.toggle(true);console.log(JSON.stringify({...x.receipt,unchangedSamples}));
