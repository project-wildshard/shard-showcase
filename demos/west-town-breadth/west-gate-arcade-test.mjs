import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import fs from 'node:fs/promises';
export const load=async()=>{
 globalThis.self=globalThis;
 const {buffer,byteOffset,byteLength}=await fs.readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
 const g=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buffer.slice(byteOffset,byteOffset+byteLength),'');
 g.scene.updateMatrixWorld(true);return g.scene;
};
import assert from 'node:assert/strict';
import {buildWestGateArcade} from './west-gate-arcade.mjs';
const base=await load(), scene=new T.Scene();
scene.add(base);scene.updateMatrixWorld(true);
const read=buildWestGateArcade({base,scene});
assert.equal(read.header.length,15);
assert.equal(read.towerBearings.length,18);
assert.equal(read.blocks,54);
assert.equal(read.vents,4);
assert(read.minimumSpanY>=read.nativeHeadroom);
assert(read.tiles>750);
assert(read.visualOnly&&!read.nativeCollisionChanged);

const arcade=scene.getObjectByName('West Gate arc and slate watch turrets');
scene.updateMatrixWorld(true);
const ray=new T.Raycaster(), clearance=[], crown=[];
for(const z of [-5.98,-4.5,-3,0,3,4.5,5.98])for(const y of [.25,1.70,3.8,5.49]){
 ray.set(new T.Vector3(-131,y,z),new T.Vector3(1,0,0));ray.far=6;
 assert.equal(ray.intersectObject(arcade,true).length,0);
 clearance.push([z,y]);
}
for(const z of [-5.5,-3.5,0,3.5,5.5]){
 ray.set(new T.Vector3(-128,5.49,z),new T.Vector3(0,1,0));ray.far=4;
 const arch=ray.intersectObject(arcade,true)[0];
 assert(arch&&arch.point.y>5.505&&arch.point.y<7.71);
 crown.push([z,arch.point.y]);
}
assert(crown[2][1]>crown[0][1]+1);
const roofDeckHits=[];
for(const z of [-6.65,-5,-2,0,2,5,6.65])for(const s of [-1,1]){
 // Cast horizontally below the ridge, across the player-facing roof
 // surface that would be sky if the shingles had no opaque backing.
 ray.set(new T.Vector3(-128+s*2.0,9.25,z),new T.Vector3(-s,0,0));ray.far=4;
 const h=ray.intersectObject(arcade,true)[0];
 assert(h&&Math.abs(h.point.x+128)>.12);
 roofDeckHits.push([z,s,h.point.x]);
}
console.log(JSON.stringify({...read,clearance,crown,roofDeckHits}));
