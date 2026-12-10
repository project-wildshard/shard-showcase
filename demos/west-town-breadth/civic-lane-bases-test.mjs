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
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const masks=objs.map(o=>o.visible), original=objs.map(o=>o.geometry);
const stage=(active)=>{
 objs.forEach((o,i)=>o.visible=masks[i]);
 const s=new T.Scene(),r=renovateCivicGatehouses({scene:s,base:scene,lots,floorY:(x,z)=>hit(x,z)[0],
  crownFinish:true,outerWorkBays:true,rebuildLaneBases:active});
 s.updateMatrixWorld(true);
 return {s,r};
};
const a=stage(false),after=stage(true);
for(const k of ['paving','workAprons','supportCount','retainedDecks','protectedLane'])assert.deepEqual(after.r[k],a.r[k]);
assert.equal(after.r.supportCount,360);
const lower=after.r.built.flatMap(x=>x.faces.filter(f=>f.lowerLane).map(f=>[x.id,f.face,f.lowerLane]));
assert.deepEqual(lower.map(([id,face])=>[id,face]),[[8,'south'],[9,'north']]);
for(const [id,face,g] of lower){
 assert(g.maximumProjection<=.36&&g.newEntrances===0&&g.existingDoorCenter===.56&&g.stones>45);
}
function cert(s){
 const main=s.children[0].children.slice(0,a.s.children[0].children.length);
 return Object.fromEntries(main.map(o=>{
  const g=o.geometry,attrs=['position','normal','color'].map(n=>g.getAttribute(n)),p=attrs[0],h=createHash('sha256');
  let n=0;
  for(let i=0;i<p.count;i+=3){
   // Exclude all potentially retriangulated stitch faces along the two lane
   // planes, while checking off-lane walls, crowns, approach paving, etc.
   if([i,i+1,i+2].some(k=>{const x=p.getX(k),y=p.getY(k),z=Math.abs(p.getZ(k));
     return o.name!=='Rebuilt block road'&&x>-15.72&&x<-9.28&&y<11.001&&z>6.98&&z<8.13;
   }))continue;
   for(const at of attrs)h.update(new Uint8Array(at.array.buffer,at.array.byteOffset+12*i,36));
   n++;
  }
  return [o.name,[n,h.digest('hex')]];
 }));
}
const ca=cert(a.s),cb=cert(after.s);
assert.deepEqual(ca,cb);
assert(original.every((g,i)=>objs[i].geometry===g));
const rays=[];
const ray=new T.Raycaster;
const groups=after.s.children[0].children.slice(a.s.children[0].children.length);
for(const [id,_,g] of lower)for(const [u,y] of [[.56,.85],[.56,1.58],[.56,2]]){
 const side=id===8?1:-1,x=-12.5+side*u,wall=-side*7.375;
 ray.set(new T.Vector3(x,y,wall+side*.73),new T.Vector3(0,0,-side));ray.far=1.50;
 const h=ray.intersectObjects(groups,false)[0];assert(h);
 const dip=(h.point.z-wall)*side;
 assert(dip<-.30,[id,y,dip]);
 rays.push([id,y,Math.round(dip*1000)/1000]);
}
console.log(JSON.stringify({sourceGLB:createHash('sha256').update(raw).digest('hex'),generatedOffScope:ca,
 unchangedOriginalSupportCount:after.r.supportCount,closedDoorRevealSamples:rays,nativeMeshesUnmodified:true,lower},null,2));
