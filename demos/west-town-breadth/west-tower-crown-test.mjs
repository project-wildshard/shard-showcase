import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildWestTowerCrown} from './west-tower-crown.mjs';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'West tower native',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene();scene.add(base);
const old=new Map();base.traverse(o=>{if(o.isMesh)old.set(o,[o.geometry,o.material,o.visible]);});
const p=buildWestTowerCrown(scene,base);
assert(p.receipt.sceneryOnly&&p.receipt.nativeGeometryUnchanged&&p.receipt.nativeCueMeshesPreserved===7&&p.receipt.recladMeshes===4&&p.receipt.roofSlates>1000);
const r=scene.getObjectByName('West grapple tower high slate lantern');scene.updateMatrixWorld(true);
const box=new T.Box3().setFromObject(r,true);
assert(box.min.y>46.5&&box.max.y>57&&box.max.y<58.2);
for(const [o,[g,m,v]] of old){
 assert(o.geometry===g&&o.visible===v);
 if(o.material===m)continue;
 const s={vertexShader:'guard',fragmentShader:'#include <metalnessmap_fragment>'};o.material.onBeforeCompile(s,undefined);
 assert(s.vertexShader==='guard'&&!/^\s*varying /m.test(s.fragmentShader));
}
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),v=new T.Vector3();let clearance=0;
for(let x=-224.5;x<=-211.4;x+=.37)for(let z=-41.65;z<=-28.34;z+=.37) {
 ray.set(v.set(x,50.8,z),down);ray.far=4;
 assert.equal(ray.intersectObject(r,true).length,0);clearance++;
}
p.toggle(false);for(const [o,[g,m,v]] of old)assert(o.geometry===g&&o.material===m&&o.visible===v);
console.log(JSON.stringify({...p.receipt,clearance}));
