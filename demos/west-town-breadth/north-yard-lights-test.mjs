import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const n=raw.readUInt32LE(12), asset=JSON.parse(raw.subarray(20,20+n).toString()), bin=raw.subarray(20+n);
function detexture(a){if(Array.isArray(a))return a.forEach(detexture);if(!a||typeof a!=='object')return;
 for(const k of Object.keys(a))if(/texture$/i.test(k))delete a[k];else detexture(a[k]);}
delete asset.images;delete asset.textures;delete asset.samplers;detexture(asset.materials);
const b=Buffer.from(JSON.stringify(asset)),m=(b.length+3)&~3,j=Buffer.alloc(8+m,32);j.writeUInt32LE(m,0);j.writeUInt32LE(0x4e4f534a,4);b.copy(j,8);
const hdr=Buffer.from(raw.subarray(0,12));hdr.writeUInt32LE(12+j.length+bin.length,8);
const bytes=Uint8Array.from(Buffer.concat([hdr,j,bin]));
const scene=(await new GLTFLoader().parseAsync(bytes.buffer,'')).scene;scene.updateMatrixWorld(true);
const rr=new T.Raycaster,top=new T.Vector3,down=new T.Vector3(0,-1,0),objs=[];scene.traverse(o=>{if(o.isMesh)objs.push(o);});
function hit(x,z){rr.set(top.set(x,.63,z),down);rr.far=1;const h=rr.intersectObjects(objs,false)[0];return h?[+h.point.y.toFixed(4),h.object.name]:[null,null];}
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {rebuildNorthServiceHouses} from './north-service-houses.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const native=objs.map(o=>[o.geometry,o.geometry.attributes.position,o.material]),base=scene;
const floorY=(x,z)=>hit(x,z)[0];
function run(enabled){
 const stage=new T.Scene(),receipt=rebuildNorthServiceHouses({scene:stage,base,lots,floorY,northYardWorkLights:enabled});
 const cert=[];
 for(const [i,root] of stage.children[0].children.entries()){
  const out={};
  root.traverse(o=>{
   if(!o.isMesh)return;
   const g=o.geometry,[p,n,c]=['position','normal','color'].map(a=>g.getAttribute(a)),hash=createHash('sha256');
   let count=0;
   for(let j=0;j<p.count;j+=3){
    if([j,j+1,j+2].some(k=>i===0?p.getX(k)>=-57.023:p.getZ(k)>=-37.025))continue;
    for(const a of [p,n,c])hash.update(new Uint8Array(a.array.buffer,a.array.byteOffset+j*12,36));
    count++;
   }
   out[o.name]=[count,hash.digest('hex')];
  });
  cert.push(out);
 }
 return {receipt,cert};
}
const a=run(false),study=run(true);
assert.deepEqual(a.cert,study.cert,'Off-scope vertex, normal or color drift');
const bands=[];
for(const [i,lot] of study.receipt.houses.entries()){
 const f=lot.faces.find(f=>f.work),old=a.receipt.houses[i];
 assert(f.work.retainsLowerOpenings&&f.work.maxProjection<=.35);
 assert.equal(f.name,i===0?'east':'south');
 assert.equal(f.work.apertures,i===0?1:4);
 assert.deepEqual(lot.faces.filter(x=>x!==f),old.faces.filter(x=>x.name!==f.name));
 for(const q of ['height','style','originalRenderMeshes'])assert.equal(lot[q],old[q]);
 bands.push(f);
}
assert.deepEqual(a.receipt.local,study.receipt.local);
assert.deepEqual(a.receipt.retained,study.receipt.retained);
assert(native.every(([g,p,m],i)=>objs[i].geometry===g&&g.attributes.position===p&&objs[i].material===m));
const floor=[];
for(let z=-58.2;z<=-47.96;z+=.51)for(const x of [-55.47,-54.78,-53.99]){const y=floorY(x,z);if(y!==null&&y>-.14&&y<.23)floor.push([x,z,y]);}
for(let x=-64.52;x<=-55.6;x+=.52)for(const z of [-35.64,-34.93,-34.12]){const y=floorY(x,z);if(y!==null&&y>-.14&&y<.23)floor.push([x,z,y]);}
assert(floor.length>=100);
console.log(JSON.stringify({sourceGLB:createHash('sha256').update(raw).digest('hex'),bands,originalGeometryUnchanged:true,outsideTriangles:study.cert,floorSamples:floor.length},null,2));
