import assert from 'node:assert/strict';
import * as T from 'three';
import {fitCivicStoneRainline} from './civic-stone-rainline.mjs';
const s=new T.Scene(),material=new T.MeshStandardMaterial({roughness:.68});
const geometry=new T.PlaneGeometry(4,5).rotateX(-Math.PI/2);
const mesh=(name,x,y,z)=>{
 const m=new T.Mesh(geometry,material);m.name=name;m.position.set(x,y,z);s.add(m);return m;
};
const ground=[mesh('Lease lot footway',-78,.02,0),mesh('Paving below guild gate',-52,.03,2),mesh('Apron beside old Pump',-40,.12,27)];
const ignored=[mesh('Paved road at North Stable',-49,.03,-72),mesh('Paving on upper roof',-55,8,1),mesh('Unrelated tree canopy',-61,.02,4)];
let calls=0;
material.onBeforeCompile=s=>{calls++;s.fragmentShader='// preceding wash\n'+s.fragmentShader;};
const {toggle,receipt}=fitCivicStoneRainline(s);
assert.equal(receipt.stoneDrawBatches,3);assert.equal(receipt.materials,1);assert(receipt.wetFromDrainageNotPerMesh);
for(const m of ignored)assert.equal(m.material,material);
for(const m of ground)assert.equal(m.material,ground[0].material);
const q={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <metalnessmap_fragment>'};ground[0].material.onBeforeCompile(q,null);
assert.equal(calls,1);assert(q.fragmentShader.includes('preceding wash')&&q.fragmentShader.includes('crDamp')&&q.fragmentShader.includes('roughnessFactor'));
toggle(false);for(const m of ground){assert.equal(m.geometry,geometry);assert.equal(m.material,material);}
toggle(true);assert(ground.every(m=>m.material!==material));
console.log(JSON.stringify(receipt,null,2));
