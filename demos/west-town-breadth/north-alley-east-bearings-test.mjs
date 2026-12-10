import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {finishEastAlleyBearings} from './north-alley-east-bearings.mjs';
const f=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'geometry-only',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const src=base.getObjectByName('east_south_walls_and_three_gates'),p=src.geometry.attributes.position,ix=src.geometry.index,priorV=Array.from(p.array),priorI=Array.from(ix.array);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),east=new T.Vector3(1,0,0);
const parts=[];base.traverse(o=>{if(o.isMesh)parts.push(o);});
const floor=(x,z)=>{ray.set(new T.Vector3(x,.63,z),down);ray.far=1.;return ray.intersectObjects(parts,false)[0]?.point.y??null;};
const proof=finishEastAlleyBearings({scene,base,floorY:floor});scene.updateMatrixWorld(true);
const root=scene.getObjectByName('East curtain splayed service-arch wings');
assert.equal(proof.ashlarBlocks,60);assert.equal(proof.capSlabs,2);assert.equal(proof.checked.length,5);
assert.deepEqual(Array.from(src.geometry.attributes.position.array),priorV);
assert.deepEqual(Array.from(src.geometry.index.array),priorI);
for(const z of [-36.445,-35.42,-34.31,-32.18])for(const y of [.12,1.82,3.6]){
 ray.set(new T.Vector3(-9.68,y,z),east);ray.far=2.1;
 assert.equal(ray.intersectObject(root,true).length,0,'Existing arch and narrow footway must remain visible');
 assert.ok(Math.abs(ray.intersectObject(src,false)[0].point.x+8.60)<.001);
}
for(const z of [-37.10,-31.55]){
 ray.set(new T.Vector3(-9.68,1.47,z),east);ray.far=1.4;
 assert.ok(ray.intersectObject(root,true)[0].point.x< -8.87);
}
assert.ok(proof.bounds[0][0]>=-9.051&&proof.bounds[1][1]<=4.88);
for(const v of proof.returns.results){
 assert.ok(v.flags>=12&&v.maxVisibleLift<=.035);
 assert.ok(v.measured.every(([,y,z])=>Math.abs(z+34.31)>2.14));
}
assert.equal(proof.returns.nativeFloorChanged,false);
console.log(JSON.stringify(proof,null,2));
