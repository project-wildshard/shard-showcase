import {fitMercersCutthrough} from './mercers-cutthrough.mjs';
import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildNorthwestLanes} from './northwest-lanes.mjs';
import {poses} from './poses.mjs';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
const l=lots[12],C=(l.x0+l.x1)*.5,front=l.z0+.37,vec=(...p)=>new T.Vector3(...p);
const ray=new T.Raycaster();
const mk=receivingHood=>{
 const scene=new T.Group(),base=original.clone(true);scene.add(base);scene.updateMatrixWorld(true);
 const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material]);});
 const mesh=native.map(x=>x[0]);
 const floorY=(x,z)=>{
  ray.set(vec(x,.63,z),vec(0,-1,0));ray.far=1;return ray.intersectObjects(mesh,false)[0]?.point.y??null;
 };
 const cutthrough=receivingHood?fitMercersCutthrough({scene,floorY}):null;
 const proof=rebuildNorthwestLanes({scene,base,lots,floorY,flintStair:true,workyard:true,receivingHood});
 scene.updateMatrixWorld(true);
 const seats=Object.fromEntries(Object.entries(poses).filter(([k])=>k.startsWith('w277-')).map(([k,a])=>{
  const q=floorY(a.eye[0],a.eye[2]);assert(Math.abs(q+1.7-a.eye[1])<.003,[k,q]);return [k,q];
 }));
 assert(native.every(([o,g,m])=>o.geometry===g&&o.material===m));
 return {proof,native:native.length,roof:scene.children.at(-1),seats,cutthrough};
};
const a=mk(false),b=mk(true);
assert.deepEqual(a.proof.out.slice(0,2),b.proof.out.slice(0,2));assert.deepEqual(a.proof.pavement,b.proof.pavement);
assert.deepEqual(a.proof.out[2].faces.slice(1),b.proof.out[2].faces.slice(1));
assert.deepEqual(a.seats,b.seats);
const hood=b.proof.out[2].faces[0].receivingHood;
assert(hood.tiles>140&&hood.braces===4);
let clearDoorRays=0;
for(const x of [-.78,-.45,0,.45,.78])for(const y of [.22,.68,1.32,1.96]){
 const hit=m=>{
  ray.set(vec(C+x,y,front-2),vec(0,0,1));ray.far=3;
  return ray.intersectObject(m,true)[0]?.distance;
 };
 const p=hit(a.roof),q=hit(b.roof);
 assert(p!=null&&q!=null&&Math.abs(p-q)<.0001,[x,y,p,q]);clearDoorRays++;
}
const sampledHood=[];
for(const x of [-1.8,0,1.8])for(const z of [.49,.81]){
 ray.set(vec(C+x,7,front-z),vec(0,-1,0));ray.far=4;
 const y=ray.intersectObject(b.roof,true)[0]?.point.y;
 assert(y>3.2&&y<4.04,[x,z,y]);sampledHood.push([x,z,+y.toFixed(3)]);
}
assert(b.cutthrough.flags>66&&b.cutthrough.grates===3&&b.cutthrough.maxRise<.043);
console.log(JSON.stringify({cutthrough:b.cutthrough,hood,clearDoorRays,sampledHood,seats:b.seats,nativeMeshes:b.native}));
