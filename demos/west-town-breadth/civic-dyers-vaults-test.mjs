import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateRookUpperStreet} from './market-upper-fronts.mjs';
import {hangCivicDyersVaults} from './civic-dyers-vaults.mjs';

// This source-only ray test uses the signed GLB geometry, not its bitmaps.
// The companion browser capture separately verifies rendered materials.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
const b=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
for(const updated of [false,true]){
if(updated){renovateRookUpperStreet({scene,base,lots});scene.updateMatrixWorld(true);}
const startCount=scene.children.length;
const route={states:Array.from({length:560},(_,i)=>({x:-77+i*.069,z:.45}))};
const geometry=base.getObjectByName('LOT_01_shop_1').geometry;
const {receipt,toggle}=hangCivicDyersVaults(scene,base,()=>.012,route,lots);
assert.equal(receipt.seats.length,3);
assert.equal(receipt.addedColliders,0);
assert.equal(receipt.drawBatches,3);
assert(receipt.minimumWalkClearance>=6.12&&receipt.measuredWalkPositions>140);
for(const n of receipt.seats){
 assert.equal(n.sourceBearings.length,6);
 assert(n.sourceBearings.every(([x,y,z])=>x>=-72&&x<=-57&&y>5.87&&Math.abs(Math.abs(z)-6)<.53));
}
assert.equal(base.getObjectByName('LOT_01_shop_1').geometry,geometry);
assert.equal(scene.children.length,startCount+1);
const rig=scene.children.at(-1);
toggle(false);assert(!rig.visible);
toggle(true);assert(rig.visible);
console.log(JSON.stringify({updated,rawGLBWallBearings:receipt.seats.flatMap(q=>q.sourceBearings).length,clearance:receipt.minimumWalkClearance,walkPositions:receipt.measuredWalkPositions}));
rig.removeFromParent();
}
