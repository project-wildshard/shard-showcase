import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildRangeTrialVerge} from './range-trial-verge.mjs';
import {scanTrialVerge} from './range-trial-verge-support.mjs';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native-yard-verge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const saved=new Map();base.traverse(o=>{if(o.isMesh)saved.set(o,[o.geometry,o.material,o.visible]);});
const scene=new T.Scene();scene.add(base);const support=scanTrialVerge(base);
const verge=buildRangeTrialVerge({scene,base,support});
assert(verge.receipt.stoneCount>=360&&verge.receipt.nominalLength>120&&verge.receipt.reedCount>480);
const root=scene.getObjectByName('Range trial yard dry-laid edge ditches and seeded alder sedge');scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),p=new T.Vector3(),delta=new T.Vector3(0,-1,0);let clear=0;
for(let x=-94;x<=-13;x+=1.3)for(let z=181;z<=234;z+=1.3){ray.set(p.set(x,2,z),delta);ray.far=2.1;assert.equal(ray.intersectObject(root,true).length,0,[x,z]);clear++;}
verge.toggle(false);for(const [o,[g,m,v]] of saved)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...verge.receipt,clear}));
