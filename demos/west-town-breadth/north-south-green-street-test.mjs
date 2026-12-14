import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// This fixture uses only the signed geometry. The embedded display image
// is immaterial to native ray intersection and need not decode under Node.
globalThis.self??=globalThis;
globalThis.createImageBitmap??=(async()=>({width:1,height:1,close(){}}));
globalThis.ProgressEvent??=class ProgressEvent{constructor(kind,v){this.type=kind;Object.assign(this,v);}};
const glb=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loaded=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'');
const scene=new T.Scene(),base=loaded.scene;scene.add(base);scene.updateMatrixWorld(true);
const exact=[],ray=new T.Raycaster(),d=new T.Vector3(0,-1,0);
base.traverse(o=>{if(o.isMesh)exact.push(o);});
const bbox=exact.map(o=>[o,new T.Box3().setFromObject(o)]);
const floor=(x,z)=>{
 ray.set(new T.Vector3(x,.63,z),d);ray.far=1;
 const near=bbox.filter(([,g])=>x>=g.min.x&&x<=g.max.x&&z>=g.min.z&&z<=g.max.z).map(([o])=>o);
 return ray.intersectObjects(near,false)[0]?.point.y??null;
};

import {fitGreenStreet} from './north-south-green-street.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const g=fitGreenStreet(scene,lots,floor);
assert.equal(g.receipt.route.length,142);
assert.equal(g.receipt.route.samples,693);
assert.equal(g.receipt.allOriginalTownFloorSamples,1929);
assert(g.receipt.seats.length>=4);
assert(g.receipt.seats.some(x=>x.ward==='Movers')&&g.receipt.seats.some(x=>x.ward==='Dyers'));
assert(g.receipt.minSetback>=2.85);
assert(g.receipt.leafInstances>=3500&&g.receipt.bloomInstances>0);
assert.equal(g.receipt.addedCollision,0);
g.toggle(false);assert(!g.root.visible);
console.log(JSON.stringify(g.receipt));
