import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {buildCurtainBatteredToes} from "./curtain-battered-toes.mjs";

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
const stock=[[-95,-62],[-36,-62],[-95,62],[-36,62],[-74,-63],[-120,63],[-75,-70.7],[-114.5,70.3]];
const before=stock.map(k=>floorY(...k));
assert.ok(before.every(g=>g!==null));
const scene=new T.Scene(),geo=all.map(o=>o.geometry);
const q=buildCurtainBatteredToes({base,scene,floorY});
assert.ok(q.records.every(v=>v.courses===3&&v.blocks>=51));
assert.ok(q.samples.length>=18);
assert.deepEqual(stock.map(k=>floorY(...k)),before);
assert.ok(all.every((o,i)=>o.geometry===geo[i]&&o.visible));
let min=Infinity,maxToeDepth=0;scene.updateMatrixWorld(true);
scene.traverse(o=>{
 if(!o.isMesh)return;
 const a=o.geometry.attributes.position;
 for(let i=0;i<a.count;i++){
  p.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);
  assert.ok(p.y>=-.237&&p.y<1.0);
  const r=q.records[p.z<0?0:1];
  assert.ok(p.x>=r.run[0]-.01&&p.x<=r.run[1]+.01);
  assert.ok(Math.abs(p.z)>59.89&&Math.abs(p.z)<61.44);
  maxToeDepth=Math.max(maxToeDepth,Math.abs(p.z)-60);
  min=Math.min(min,Math.abs(p.x+95),Math.abs(p.x+36));
 }
});
assert.ok(min>=8.7);
console.log(JSON.stringify({checkedFloors:stock.length,exactSourceBuffers:true,minGateDistance:min,maxToeDepth,records:q.records,samples:q.samples.length}));
