import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {fitSouthernGateFabric} from './southern-gate-fabric.mjs';

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const n=raw.readUInt32LE(12),asset=JSON.parse(raw.subarray(20,20+n).toString()),bin=raw.subarray(20+n);
// Tests only need the shipped vertex data and donor names, not image decoding.
function dropTexture(a){
 if(Array.isArray(a))return a.forEach(dropTexture);
 if(!a||typeof a!=='object')return;
 for(const k of Object.keys(a))if(/texture$/i.test(k))delete a[k];else dropTexture(a[k]);
}
delete asset.images;delete asset.textures;delete asset.samplers;dropTexture(asset.materials);
const b=Buffer.from(JSON.stringify(asset)),m=(b.length+3)&~3,j=Buffer.alloc(8+m,32);j.writeUInt32LE(m,0);j.writeUInt32LE(0x4e4f534a,4);b.copy(j,8);
const hdr=Buffer.from(raw.subarray(0,12));hdr.writeUInt32LE(12+j.length+bin.length,8);
const base=(await new GLTFLoader().parseAsync(Uint8Array.from(Buffer.concat([hdr,j,bin])).buffer,'')).scene;
base.updateMatrixWorld(true);
const all=[];base.traverse(o=>{if(o.isMesh)all.push(o);});
const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
function floorY(x,z){
 ray.set(p.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(all,false)[0]?.point.y??null;
}
const groundPositions=[];
for(const [x,lo,hi] of [[-36,-80,-47],[-95,54,91]]){
 for(let z=lo;z<=hi;z+=1)for(const u of [-3.6,-2.4,-1.2,0,1.2,2.4,3.6]){
  const value=floorY(x+u,z);
  assert(value!==null);
  groundPositions.push([x+u,z,value]);
 }
}
const geometry=all.map(o=>[o.geometry,o.geometry.attributes.position,o.geometry.index]);
const scene=new T.Scene();
const report=fitSouthernGateFabric({scene,base,floorY});
assert.equal(report.ground.length,5);
assert.equal(report.blocks,64);
assert.equal(report.piers.length,2);
assert(report.ground.every(x=>x.vertices>0));
assert(report.piers.every(x=>x.minimumDistanceFromCentre>=6));
assert.equal(report.routeProbes.length,33);
assert.equal(scene.children.length,1);
assert(geometry.every(([g,p,i],k)=>g===all[k].geometry&&p===g.attributes.position&&i===g.index));
assert(groundPositions.every(([x,z,y])=>floorY(x,z)===y));
// Physical meshes are not touched; confirm replacement visual vertex bounds
// in world space separately from the builder's local analytic envelope.
scene.updateMatrixWorld(true);
const visual=[];
scene.traverse(o=>{if(o.isMesh)visual.push(o);});
assert(visual.length>0);
let near=Infinity,hi=-Infinity;
for(const o of visual){
 const a=o.geometry.attributes.position;
 for(let i=0;i<a.count;i++){
  p.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);
  near=Math.min(near,Math.abs(p.x+36));hi=Math.max(hi,p.y);
 }
}
assert(near>=5.9999&&hi<=6.001);
console.log(JSON.stringify({sourceGLB:createHash('sha256').update(raw).digest('hex'),
 floorProbes:groundPositions.length,originalGeometry:true,minimumHalfOpening:near,maximumPierHeight:hi,report},null,2));
