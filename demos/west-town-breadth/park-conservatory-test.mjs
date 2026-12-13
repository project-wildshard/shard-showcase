import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildParkConservatory} from './park-conservatory.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:land}=await new GLTFLoader().register(()=>({name:'texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
land.updateMatrixWorld(true);const pool=[];
land.traverse(o=>{if(o.isMesh){
 const b=new T.Box3().setFromObject(o,true);
 if(b.min.y<=.63&&b.max.y>=-.28&&b.min.x<-86&&b.max.x>-128&&b.min.z<111&&b.max.z>60)pool.push([o,b]);
}});
const r=new T.Raycaster(),p=new T.Vector3(),dn=new T.Vector3(0,-1,0);
const support=(x,z,guard=false)=>{
 r.set(p.set(x,.62,z),dn);r.far=.90;
 return r.intersectObjects(pool.filter(([o,b])=>x>=b.min.x-1e-6&&x<=b.max.x+1e-6&&z>=b.min.z-1e-6&&z<=b.max.z+1e-6&&(!guard||/road|route|observation_path|station|threshold|footpath|pad/i.test(o.name))).map(([o])=>o),false)[0]?.point.y??null;
};
const requested=process.argv.length===4?process.argv.slice(2).map(Number):null;
if(requested)assert(requested.every(Number.isFinite));
const scene=new T.Scene(),a=buildParkConservatory({scene,floorY:(x,z)=>support(x,z),pathRay:(x,z)=>support(x,z,true)!==null,
 isOccupied:requested?(x,z)=>Math.abs(x-requested[0])>5.32||z<requested[1]-.355||z>requested[1]+14.175:undefined});
if(requested)assert.deepEqual(a.site.slice(0,2),requested);
assert(a.supports===63&&a.minRoadSetback>9&&a.benches===10&&a.seedPots===90&&a.staticGlassPatches>=17);
scene.updateMatrixWorld(true);
let routeSamples=0;
for(let z=94;z<=108;z+=.31)for(let x=-101.25;x<=-88.75;x+=.35){
 r.set(p.set(x,8,z),dn);r.far=8.2;assert(!r.intersectObject(scene,true).length);routeSamples++;
}
console.log(JSON.stringify({...a,routeSamples}));
