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
import {rebuildSouthCrossReturns} from './south-cross-returns.mjs';
import {fitSouthCrossYardPaving} from './south-cross-working-returns.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const floorY=(x,z)=>hit(x,z)[0];
const base=scene,before=[],after=[];
const pos=objs.map(o=>[o.geometry,o.geometry.attributes.position,o.geometry.index]);
const check=(working,dst)=>{
 const scene=new T.Scene();
 const report=rebuildSouthCrossReturns({scene,base,lots,floorY,sawyerNorth:true,
   tradeEaveBearings:true,southCourtWorkshops:true,sealTrade:true,
   kilnEastButtresses:true,kilnSouthLoading:true,southCrossWorkingReturns:working});
 for(const [i,o] of report.lots.entries()){
  const cutoff=lots[o.lot-1].z1-.96;
  // Hash only triangles entirely outside the rebuilt southern band,
  // independent of where new primitives were inserted in shared batches.
  const digest=createHash('sha256');
  scene.children[0].children[i].traverse(mesh=>{
   if(!mesh.isMesh)return;
   const g=mesh.geometry,p=g.getAttribute('position'),n=g.getAttribute('normal'),c=g.getAttribute('color');
   digest.update(mesh.name);
   for(let j=0;j<p.count;j+=3){
    if([j,j+1,j+2].some(k=>p.getZ(k)>=cutoff))continue;
    for(const a of [p,n,c])for(let k=j;k<=j+2;k++)for(let q=0;q<3;q++){
     const at=(k*a.itemSize+q)*a.array.BYTES_PER_ELEMENT;
     digest.update(new Uint8Array(a.array.buffer,a.array.byteOffset+at,a.array.BYTES_PER_ELEMENT));
    }
   }
  });
  dst.push({...o,unchangedOtherTrianglesHash:digest.digest('hex')});
 }
 return report;
};
const old=check(false,before),newer=check(true,after);
assert.deepEqual(old.originalFootway,newer.originalFootway);
assert(pos.every(([g,p,i],k)=>g===objs[k].geometry&&p===g.attributes.position&&i===g.index));
const changes=after.map(q=>q.edges.find(x=>x.edge==='south'));
assert(changes[0].drying.openTimberRack===1&&changes[0].drying.closedDryingBay===1);
assert(changes[1].loading.draft.draftArches===2&&changes[1].loading.draft.recessedGrilleBars===26);
for(let i=0;i<2;i++){
 const a=before[i],b=after[i];
 assert.deepEqual(a.edges.filter(x=>x.edge!=='south'),b.edges.filter(x=>x.edge!=='south'));
 assert.deepEqual(a.bearing,b.bearing);
 assert.equal(a.unchangedOtherTrianglesHash,b.unchangedOtherTrianglesHash);
 assert.deepEqual(a.newMeshBounds[0],b.newMeshBounds[0]);
 assert.deepEqual(a.newMeshBounds[1].slice(0,2),b.newMeshBounds[1].slice(0,2));
 assert(b.newMeshBounds[1][2]<=b.originalBounds[3]);
 assert.equal(a.form,b.form);
}
const floor=[];
for(const [min,max,xs] of [[47.55,48.34,[-75.93,-74.39,-72.65,-71.24,-68.8,-66.21]],
  [45.71,47.29,[-63.5,-62.3,-60.2,-59.2,-57.78,-54.2]],
  [48.53,58.59,[-63.66,-62.12,-60.30]]]){
 for(let z=min;z<=max;z+=.231)for(const x of xs){
  const h=floorY(x,z);assert(h!==null&&h>=-.07&&h<=.22);
  floor.push([x,z,h]);
 }
}
const source=base.getObjectByName('source_ground_plane_and_added_circulation');
const g=source.geometry,sourceMat=source.material,ground=fitSouthCrossYardPaving(base);
assert(source.geometry===g&&source.material!==sourceMat&&ground.originalGeometry&&!ground.collisionChanged);
assert(floor.every(([x,z,y])=>floorY(x,z)===y));
console.log(JSON.stringify({ground,sourceGLB:createHash('sha256').update(raw).digest('hex'),floorSamples:floor.length,
 originalGeometry:true,allNonSouthFacesIdentical:true,withinOriginalLotEnvelope:true, unchangedOutsideSouthTriangleHashes:after.map(p=>p.unchangedOtherTrianglesHash),southFaces:changes},null,2));
