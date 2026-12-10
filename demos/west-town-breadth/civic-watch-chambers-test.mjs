import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
import {chamberPlans,chamberProfile} from './civic-watch-chambers.mjs';

const r=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const cfg={crownFinish:true,outerWorkBays:true,rebuildLaneBases:true};
async function build(enabled){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 base.updateMatrixWorld(true);
 const scene=new T.Group(),native=[];
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.geometry.index]);});
 const proof=renovateCivicGatehouses({scene,base,lots,floorY:()=>.07,...cfg,watchChambers:enabled});
 scene.updateMatrixWorld(true);
 assert(native.every(([o,g,i])=>o.geometry===g&&g.index===i));
 return {scene,proof};
}
const prev=await build(false),next=await build(true);
for(const key of Object.keys(prev.proof))if(!['built','triangles'].includes(key))assert.deepEqual(next.proof[key],prev.proof[key],key);
let total=0;
for(const [i,b] of next.proof.built.entries()){
 for(const [j,f] of b.faces.entries())if(f.face!=='west')assert.deepEqual(f,prev.proof.built[i].faces[j]);
 const f=b.faces.find(x=>x.face==='west'),pr=prev.proof.built[i].faces.find(x=>x.face==='west');
 assert.deepEqual(f.workBays,pr.workBays);
 assert.deepEqual(b.crownFinish,prev.proof.built[i].crownFinish);
 total+=f.rooms.length;
}
assert.equal(total,3);
const ray=new T.Raycaster();
function wall(group,y,z){
 ray.set(new T.Vector3(-18.73,y,z),new T.Vector3(1,0,0));ray.far=6;
 return ray.intersectObject(group,true)[0]?.point.x;
}
const samples=[];
for(const i of [8,9]){
 const l=lots[i-1],center=(l.z0+l.z1)/2,wallPlane=l.x0+.385;
 for(const [j,q] of chamberPlans[i].entries()){
  assert(chamberProfile(q).every(([x,y])=>Math.abs(x)<5.05&&y<8.1&&y>3.4));
  const y=(q.b+q.shoulder)*.5,z=center+q.x+(q.lights===2?.29:.275);
  const x=wall(next.scene,y,z);
  assert(x>wallPlane+.32&&x<wallPlane+.90,[i,j,x]);
  samples.push({lot:i,chamber:j,rayDepth:x-wallPlane});
 }
 for(const y of [.2,.64,1.37,2.29,8.98])for(const move of [-3.7,-.21,.77,4.13]){
  const a=wall(prev.scene,y,center+move),b=wall(next.scene,y,center+move);
  if(a==null||b==null)assert.equal(a,b);else assert(Math.abs(a-b)<.002,[i,y,move,a,b]);
 }
}
console.log(JSON.stringify({westFaces:next.proof.built.map(x=>x.faces.find(f=>f.face==='west')),samples,supportCount:next.proof.supportCount,portalRetained:!next.proof.gatePortalChanged},null,2));
