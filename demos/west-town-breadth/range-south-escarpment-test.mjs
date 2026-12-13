import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rangeSouthHeight,buildRangeSouthEscarpment} from './range-south-escarpment.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native-extent',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material,o.visible]);});
const scene=new T.Scene();scene.add(base);
const x=buildRangeSouthEscarpment(scene,base);
assert.equal(new T.Box3().setFromObject(base,true).max.z,248);
assert(native.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
assert(x.receipt.sceneryOnly&&x.receipt.peak>35&&x.receipt.anchors>50);
let checked=0;
for(let x=-177;x<78;x+=.53){
 for(const z of [247.98,248,248.03]){assert(rangeSouthHeight(x,z)<0);checked++;}
}
const g=x.root.children[0].geometry;
g.computeBoundingBox();
assert(g.boundingBox.min.z>=247.97);
console.log(JSON.stringify({...x.receipt,nativeBelowGroundAnchors:checked}));
