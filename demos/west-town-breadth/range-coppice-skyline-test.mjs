import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const l=new GLTFLoader().register(()=>({name:'native geometry',loadTexture:()=>Promise.resolve(new T.Texture())}));
const p=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const b=(await l.parseAsync(p.buffer.slice(p.byteOffset,p.byteOffset+p.byteLength),'')).scene;
b.updateMatrixWorld(true);
import assert from 'node:assert/strict';
import {fitRangeBerm} from './range-berm.mjs';
import {buildRangeCoppiceSkyline,skylineHeight} from './range-coppice-skyline.mjs';
const scene=new T.Scene();scene.add(b);
fitRangeBerm({scene,base:b,floorY:()=>.012, chalkCoppice:true});
const root=scene.getObjectByName('Range ridge unchanging source envelope');
const hill=root.getObjectByName('Range south berm rounded planted sandstone slope'),g=hill.geometry;
const r=buildRangeCoppiceSkyline(scene,b);assert(r.receipt.nativeCollisionUnchanged&&r.receipt.newColliders===0&&r.receipt.addedDraws===0);
assert.notEqual(g,hill.geometry);
const a=g.attributes.position,c=hill.geometry.attributes.position;
for(let i=0;i<a.count;i++){
 if(a.getY(i)<=3.35||i%201===0||i%201===200||i<201||i>=201*48)assert.equal(a.getY(i),c.getY(i));
 assert.equal(a.getX(i),c.getX(i));assert.equal(a.getZ(i),c.getZ(i));
}
assert(skylineHeight(-72,9.4,161)>12.5&&skylineHeight(-55.8,9.4,161)<8.2);
r.toggle(false);assert.equal(hill.geometry,g);r.toggle(true);assert.notEqual(hill.geometry,g);
console.log(JSON.stringify(r.receipt));
