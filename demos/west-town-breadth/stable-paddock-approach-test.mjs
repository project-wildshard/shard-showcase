import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {renewStablePaddock} from "./stable-paddock-approach.mjs";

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
const probes=[];
for(let z=-64;z>=-105;z--)for(const x of [-39,-38,-37,-36,-35]){
 const y=floorY(x,z);assert.ok(y!==null&&y<.63&&y>-.37,[x,z,y]);probes.push([x,z,y]);
}
const scene=new T.Scene(),geom=all.map(m=>m.geometry),materials=all.map(m=>m.material);
const report=renewStablePaddock({scene,base,floorY});
assert.equal(report.sourceSurfaces.length,3);
assert.deepEqual(all.filter((m,i)=>m.material!==materials[i]).map(m=>m.name).sort(),report.sourceSurfaces.map(s=>s.name).sort());
assert.ok(all.every((m,i)=>m.geometry===geom[i]));
assert.ok(probes.every(([x,z,y])=>floorY(x,z)===y));
assert.ok(report.shoulder.blades>900&&report.shoulder.margin>=6.65);
const patch=scene.children[0].children[0],a=patch.geometry.attributes.position;
for(let i=0;i<a.count;i++){
 p.fromBufferAttribute(a,i);
 const centre=T.MathUtils.lerp(-36,-38,T.MathUtils.smoothstep(-p.z,71,82));
 assert.ok(Math.abs(p.x-centre)>6.53&&p.z>=-104&&p.z<=-63.3&&p.y<.62);
}
assert.ok(!patch.castShadow);
console.log(JSON.stringify({...report,additionalFloorSamples:probes.length,sourceBuffersUnchanged:true,offScopeMaterialsUnchanged:true}));
