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
import {tag} from './rebuilt-block.mjs';
import {rebuildMarketServiceElevations} from './market-service-elevations.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const original=objs.map(o=>({g:o.geometry,m:o.material}));
const stage=new T.Scene(),r=rebuildMarketServiceElevations({scene:stage,base:scene,lots,floorY:(x,z)=>hit(x,z)[0]});
stage.updateMatrixWorld(true);
let interior=0,changed=0;
for(const [i,o] of objs.entries()) {
 const {g,m}=original[i];
 assert.equal(o.material,m);
 if(g===o.geometry)continue;
 changed++;
 const id=tag(o,scene),axis=id===1?'z':'x',plane=id===1?-19.6:-64.6;
 assert([1,24].includes(id));
 for(const n of ['position','normal','uv'])if(g.getAttribute(n)){
  assert.deepEqual(o.geometry.getAttribute(n).array,g.getAttribute(n).array);
 }
 const h=g.index,a=o.geometry.index;
 const orig=[];
 for(let j=0;j<h.count;j+=3){
  const idx=[j,j+1,j+2].map(k=>h.getX(k));
  const vs=idx.map(k=>new T.Vector3().fromBufferAttribute(g.attributes.position,k).applyMatrix4(o.matrixWorld));
  if(vs.some(v=>v[axis]>plane+.2)||vs.some(v=>v.y>8.96)&&g.attributes.position.count!==24||g.attributes.position.count!==24&&vs.some(v=>v.y<2.54))orig.push(idx.join(','));
 }
 const inside=new Set();
 for(let j=0;j<a.count;j+=3)inside.add([a.getX(j),a.getX(j+1),a.getX(j+2)].join(','));
 assert(orig.every(x=>inside.has(x)),'off-scope triangle lost');
 interior+=orig.length;
}
assert(changed>=6&&interior>160);
const gallery=r.sections[0],arcade=r.sections[1];
assert.deepEqual([gallery.openings,arcade.openings],[4,6]);
assert(r.sections.every(q=>q.outerProjection<=.345&&q.cut.face===2));
for(const {supports} of r.sections)for(const [x,y,z] of supports)assert.equal(hit(x,z)[0],y);
const ray=new T.Raycaster(),shapes=[];
stage.traverse(o=>{if(o.isMesh)shapes.push(o);});
function depth(u,y,axis){
 const z=axis==='z',plane=z?-19.6:-64.6;
 ray.set(new T.Vector3(z?u:plane-1.4,y,z?plane-1.4:u),new T.Vector3(z?0:1,0,z?1:0));ray.far=2.5;
 const p=ray.intersectObjects(shapes,false)[0];assert(p);
 return plane-p.point[axis];
}
// Wall panel and off-center unblocked opening both need to intersect.
const samples={rookWall:depth(-65.0,7.80,'z'),rookGallery:depth(-65.6,5.10,'z'),
 houseWall:depth(-26.9,7.80,'x'),houseArcade:depth(-29.76,3.30,'x')};
assert(Math.abs(samples.rookWall)<.02&&Math.abs(samples.houseWall)<.02);
assert(samples.rookGallery<-.12&&samples.houseArcade<-.14);
console.log(JSON.stringify({sourceGLB:createHash('sha256').update(raw).digest('hex'), supports:r.sections.reduce((n,q)=>n+q.supports.length,0),
 openDepths:samples, offScopeTriangles:interior, changedMeshes:changed, nativeShapesImmutable:true},null,2));
