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
import {rebuildMoversYard} from './movers-yard.mjs';
import {joinRopeWheelwrightBeds} from './rope-wheelwright-beds.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const base=scene,floorY=(x,z)=>hit(x,z)[0];
const prop=objs.map(o=>[o.geometry,o.geometry.attributes.position]);
const scoped=(x,y,z)=>x>=-99.48&&x<=-99.25&&z>=-58.61&&z<=-48.09&&y<1.305;
function run(enable){
 const scene=new T.Scene();
 const receipt=rebuildMoversYard({scene,base,lots,floorY,supplyReturns:true,fittedSupplyRoofs:true,frontagePlinths:true,tradeLofts:true,sailWing:true,sealTrade:true,
 deliveryAlleyWalls:true,ropeLoftSouthWorks:true,loadingSaddles:true,workshopJambs:true,ropeWheelwrightBeds:enable});
 const cert={};
 scene.children[0].traverse(o=>{
  if(!o.isMesh)return;
  const g=o.geometry,[p,n,c]=['position','normal','color'].map(a=>g.getAttribute(a));
  const hash=createHash('sha256');let triangles=0;
  for(let i=0;i<p.count;i+=3){
   if([i,i+1,i+2].some(j=>scoped(p.getX(j),p.getY(j),p.getZ(j))))continue;
   for(const a of [p,n,c])hash.update(new Uint8Array(a.array.buffer,a.array.byteOffset+i*12,36));
   triangles++;
  }
  (cert[o.name]??=[]).push([triangles,hash.digest('hex')]);
 });
 return {receipt,cert};
}
const prior=run(false),after=run(true);
assert.deepEqual(prior.cert,after.cert,'Outside Rope Loft plinth triangles or colors changed');
const {plinths,triangles,...stage}=after.receipt;
assert.deepEqual(stage,(({plinths,triangles,...s})=>s)(prior.receipt));
const rope=plinths.find(p=>p.lot===12);
assert(rope?.stones>=16&&rope.existingOpeningsKept&&rope.maxProjection<.12);
assert.deepEqual(plinths.filter(p=>p.lot!==12),prior.receipt.plinths);
const bed=joinRopeWheelwrightBeds({base,floorY});
assert(bed.probes.every(([x,z,y])=>floorY(x,z)===y)&&!bed.nativeGeometryChanged&&!bed.collisionChanged);
assert(prop.every(([g,p],i)=>objs[i].geometry===g&&g.attributes.position===p));
console.log(JSON.stringify({glb:createHash('sha256').update(raw).digest('hex'),unchangedOutsidePlinth:after.cert,rope,bed},null,2));
