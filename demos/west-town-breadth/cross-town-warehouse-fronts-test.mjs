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

import {rebuildCrossTownWarehouseFronts} from './cross-town-warehouse-fronts.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const a=rebuildCrossTownWarehouseFronts(scene,lots,floor);
assert.equal(a.receipt.facades.length,1);assert.equal(a.receipt.windowReliefs,10);
assert(a.receipt.structuralRoofTiles>=300&&a.receipt.sculptedArchBlocks>=95&&a.receipt.contactRays>=20);
assert(a.receipt.minStreetCenterDistance>=4.75&&a.receipt.originalHostGeometry&&!a.receipt.addedCollision);
assert.equal(a.receipt.unchangedRoute.samples,693);
a.toggle(false);assert(!a.root.visible);
console.log(JSON.stringify(a.receipt));
