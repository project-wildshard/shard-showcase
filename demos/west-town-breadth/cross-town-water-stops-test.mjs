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

import {buildCrossTownWaterStops} from './cross-town-water-stops.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const r=buildCrossTownWaterStops(scene,lots,floor);
assert(r.receipt.courts.length>=2);
assert(r.receipt.minStreetSetback>=2.50);
assert(r.receipt.shapeSurfaces>=360&&r.receipt.columns>=6);
assert.equal(r.receipt.retainedRoute.length,142);assert.equal(r.receipt.retainedRoute.samples,693);
assert.equal(r.receipt.addedColliderCount,0);
assert(r.receipt.noFloorEditing&&r.receipt.courts.some(x=>x.z>6)&&r.receipt.courts.some(x=>x.z< -15));
r.toggle(false);assert(!r.root.visible);
assert.throws(()=>buildCrossTownWaterStops(new T.Scene(),lots,()=>null),/Original floor lost/);
console.log(JSON.stringify(r.receipt));
