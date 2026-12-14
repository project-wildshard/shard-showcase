import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildJunctionTankFabric} from './junction-tank-fabric.mjs';
globalThis.self=globalThis;
const raw=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native junction tank',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const scene=new T.Scene();scene.add(base);const original=new Map();base.traverse(o=>{if(o.isMesh)original.set(o,[o.geometry,o.material,o.visible]);});
const r=buildJunctionTankFabric(scene,base);scene.updateMatrixWorld(true);
const a=scene.getObjectByName('Junction reservoir weathered exterior and cut brass rib-work');
assert(new T.Box3().setFromObject(a,true).max.y<17.55&&r.receipt.originalTankGeometry&&r.receipt.cuesRetained);
let edits=0,clearance=0;
for(const [o,[g,m,v]] of original){assert(o.geometry===g&&o.visible===v);if(o.material!==m)edits++;}
assert.equal(edits,1);
const ray=new T.Raycaster(),v=new T.Vector3(),down=new T.Vector3(0,-1,0);
for(let x=-221.3;x<-190.6;x+=.72)for(let z=-119.1;z<-88.5;z+=.72){
 if(Math.hypot(x+206,z+104)>15.80)continue;
 ray.set(v.set(x,17.8,z),down);ray.far=17.8;assert.equal(ray.intersectObject(a,true).length,0,[x,z]);clearance++;
}
r.toggle(false);for(const [o,[g,m,v]] of original)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...r.receipt,roofPathClearanceSamples:clearance}));
