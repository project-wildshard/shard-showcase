import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {buildMarketCornerBearings} from './market-corner-bearings.mjs';

const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
base.updateMatrixWorld(true);
const ground=[],identity=new Map();
base.traverse(o=>{if(o.isMesh){ground.push(o);identity.set(o,[o.geometry,o.material,o.visible]);}});
const ray=new T.Raycaster();
const floorY=(x,z)=>{
 ray.set(new T.Vector3(x,.63,z),new T.Vector3(0,-1,0));ray.far=1;
 return ray.intersectObjects(ground,false)[0]?.point.y??null;
};
const scene=new T.Scene(),old=[...base.children];
scene.add(base);
const proof=buildMarketCornerBearings({scene,lots,floorY});
scene.updateMatrixWorld(true);
assert.deepEqual(base.children,old);
for(const [o,properties] of identity)assert.deepEqual([o.geometry,o.material,o.visible],properties);
assert.equal(proof.results.length,4);
const batch=scene.children[1];const mesh=batch.children.find(o=>o.name==='Rebuilt block limestone');
let hits=0,doorRays=0;
for(const q of proof.results){
 const [x,z]=q.corner,sgn=q.side;
 assert(q.quoinCourses.length>=7);
 const b=new T.Box3().setFromObject(batch);
 assert(b.max.y<6.80);
 for(const a of q.quoinCourses){
  const y=(a.top+a.bottom)/2;
  for(const dir of [[0,1],[1,0]]){
   const u=dir[0]?0:-.38,v=dir[1]?0:-.38;
   ray.set(new T.Vector3(x+sgn*(u+dir[0]*.81),y,z+v+dir[1]*.81),new T.Vector3(-sgn*dir[0],0,-dir[1]));
   ray.far=1.03;
   const hit=ray.intersectObject(mesh,false)[0];
   assert(hit,[q.lot,q.side,dir,y]);
   const out=dir[0]?(hit.point.x-x)*sgn:hit.point.z-z;
   assert(out>.09&&out<.161,[out,dir,y]);hits++;
  }
 }
 // No new geometry reaches the openings along either face or the lane.
 for(const [side,u,v] of [[0,-1.56,.71],[0,-3.4,.71],[1,.71,-1.59],[1,.71,-3.4]]){
  for(const y of [.34,1.05,1.95,2.7,4.8]){
   ray.set(new T.Vector3(x+sgn*u,y,z+v),new T.Vector3(side?-sgn:0,0,side?0:-1));ray.far=.76;
   assert(!ray.intersectObject(batch,true).length,[q.lot,q.side,y,u,v]);doorRays++;
  }
 }
}
assert(hits>=56&&doorRays===80&&Object.values(proof.triangles).reduce((a,b)=>a+b,0)<3800);
console.log(JSON.stringify({hits,doorRays,lots:proof.results.map(q=>({id:q.lot,quoinCourses:q.quoinCourses.length,side:q.side,support:q.originalSupport})),triangles:proof.triangles},null,2));
