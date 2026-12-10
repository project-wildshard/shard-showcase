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
import {fitMarketWorkingLofts} from './market-working-lofts.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const stage=new T.Scene();
const positions=objs.map(o=>[o.geometry,o.geometry.attributes.position,o.geometry.index,o.visible]);
const touched=fitMarketWorkingLofts({scene:stage,lots,floorY:(x,z)=>hit(x,z)[0]});
assert.equal(touched.length,2);
assert.equal(touched[0].cantedFaces,5);
assert.equal(touched[0].glazedFaces,3);
assert.equal(touched[1].cantileverJoists,7);
assert(touched.every(p=>p.supports.length===12&&p.roofTiles>70&&p.minFloorClearance>3.1&&p.wallBehindRetained&&p.existingRoofRetained&&!p.collisionChanged));
assert(positions.every(([g,p,i,v],k)=>g===objs[k].geometry&&p===g.attributes.position&&i===g.index&&v===objs[k].visible));
stage.updateMatrixWorld(true);
const roofView=new Map();
for(const [i,[x,z,tx,ty,tz]] of [[-49.9,-18.55,-57.4,4.03,-13],[-50.1,19.12,-57.37,2.9,13]].entries()){
 const floor=hit(x,z)[0];assert(floor!==null);
 const eye=new T.PerspectiveCamera(68,390/760,.1,100);
 eye.position.set(x,floor+1.7,z);eye.lookAt(tx,ty,tz);eye.updateMatrixWorld(true);
 const target=stage.children[i];
 let covered=0;
 for(let a=-.77;a<=.78;a+=.063)for(let b=-.43;b<=.83;b+=.058){
  rr.setFromCamera(new T.Vector2(a,b),eye);rr.far=60;
  if(rr.intersectObject(target,true).length>0)covered++;
 }
 assert(covered>25);
 roofView.set(target.name,covered);
}
const footprint=[];
for(const z0 of [-13,13])for(let z=z0-5;z<=z0+5;z+=.5)for(let x=-57.1;x<=-54.29;x+=.4){
 const h=hit(x,z)[0];assert(h!==null);footprint.push([x,z,h]);
}
console.log(JSON.stringify({sourceGlb:createHash('sha256').update(raw).digest('hex'),routes:footprint.length,
 unchangedOriginalGeometry:true,cameraIntersections:Object.fromEntries(roofView),volumes:touched},null,2));
