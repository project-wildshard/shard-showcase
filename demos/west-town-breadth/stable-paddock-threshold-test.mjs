import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildStablePaddockThreshold} from './stable-paddock-threshold.mjs';
globalThis.self=globalThis;
const raw=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'stable-rails-test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);const before=new Map();
base.traverse(o=>{if(o.isMesh)before.set(o,[o.geometry,o.material,o.visible]);});
const s=buildStablePaddockThreshold({scene,base});
const root=scene.getObjectByName('Paddock entrance ashlar piers and aged field rails');
assert(root&&s.receipt.stones===42&&s.receipt.nativeRailMeshes>=150);
let edited=0;
for(const [o,[g,m,v]] of before){assert(o.geometry===g&&o.visible===v);if(o.material!==m)edited++;}
assert.equal(edited,s.receipt.nativeRailMeshes);
const box=new T.Box3().setFromObject(root,true);
assert(box.min.y>-.012&&box.max.y>2.25&&box.max.y<2.39);
const down=new T.Vector3(0,-1,0),ray=new T.Raycaster(),p=new T.Vector3();
let probes=0;
for(let a=-42;a<=-30;a+=.16)for(let z=-73;z<=-71;z+=.13){
 ray.set(p.set(a,4,z),down);ray.far=4.1;assert.equal(ray.intersectObject(root,true).length,0,[a,z]);probes++;
}
s.toggle(false);assert(!root.visible);
for(const [o,[g,m,v]] of before)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...s.receipt,probes}));
