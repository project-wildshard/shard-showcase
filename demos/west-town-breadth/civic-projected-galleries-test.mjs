import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter} from './rebuilt-block.mjs';
import {cutLaneLoggia,laneLoggias} from './civic-lane-loggias.mjs';
import {galleryDepth,projectLaneGallery} from './civic-projected-galleries.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const glb=await new GLTFLoader().register(()=>({name:'test-textures',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
glb.scene.updateMatrixWorld(true);
const boxes=[];
glb.scene.traverse(o=>{if(o.isMesh&&/LOT[^0-9]*0?[89]_gatehouse_3$/i.test(o.name))boxes.push([o,new T.Box3().setFromObject(o)]);});
assert.equal(boxes.length,2);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const make=(f)=>{const d=drafter(),g=new T.Group();const proof=f(d);const tri=d.attach(g);g.updateMatrixWorld(true);return {g,proof,tri,bounds:new T.Box3().setFromObject(g)};};
const ray=(g,x,y)=>new T.Raycaster(new T.Vector3(x,y,2),new T.Vector3(0,0,-1),0,3).intersectObject(g,true)[0]?.point.z;
const T0=new T.Matrix4(), out=[];
for(const id of [8,9]){
 const q=laneLoggias[id],p=lots[id-1],old=make(d=>cutLaneLoggia(d,T0,q,id)),
  test=make(d=>projectLaneGallery(d,T0,q,id)),height=test.bounds.min.y,depth=galleryDepth[id];
 assert.equal(p.kind,'gatehouse');
 assert(test.bounds.min.x>-(p.x1-p.x0-.77)/2&&test.bounds.max.x<(p.x1-p.x0-.77)/2);
 assert(height>=3.15&&test.bounds.max.y<8.44);
 assert(test.bounds.max.z>depth+.28&&test.bounds.max.z<1.14);
 assert(test.proof.perimeter>=26&&test.proof.ribs>=43);
 assert.equal(test.proof.windows,old.proof.windows);
 const glazed=[];
 for(const x of [-.60,-.31,.31,.61])
  for(const y of [1.22,1.49,1.73]){
   const a=ray(old.g,q.x+x*q.w/2,q.b+y),b=ray(test.g,q.x+x*q.w/2,q.b+y);
   assert(a<.018&&b<depth+.019&&Math.abs((b-a)-depth)<1e-5,[id,x,y,a,b]);
   glazed.push([x,y,a,b]);
  }
 assert(glazed.filter(([, ,a])=>a<-.40).length>=4);
 for(const x of [-2.8,-1.5,0,1.5,2.8])for(const y of [.18,1,1.7,2.61,3.1])
  assert.equal(ray(test.g,x,y),undefined,[id,x,y]);
 out.push({id,bounds:[test.bounds.min.toArray(),test.bounds.max.toArray()],triangles:test.tri,
  unchangedDeckHeight:p.h,alignedGlazedRays:glazed,clearanceRays:25,proof:test.proof});
}
for(const [native,box] of boxes)assert(native.visible&&box.equals(new T.Box3().setFromObject(native)));
assert.throws(()=>projectLaneGallery(drafter(),T0,{...laneLoggias[8],w:4},8),/Unexpected civic gallery aperture/);
console.log(JSON.stringify(out,null,2));
