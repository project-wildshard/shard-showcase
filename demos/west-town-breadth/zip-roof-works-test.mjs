import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateWestArrival} from './west-arrival.mjs';
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
function make(zipRoofWorks){
 const base=original.clone(true),scene=new T.Group(),native=[];
 scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
  return ray.intersectObjects(native.filter(([, , , b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
 };
 const receipt=renovateWestArrival({scene,base,floorY,gallery:true,zipServiceReturns:true,
  arrivalWorkshopMasses:true,workingCornerBays:true,zipRoofWorks});
 scene.updateMatrixWorld(true);
 for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 return {scene,native,receipt,base,floorY,artist:scene.children.find(o=>o.name==='West Gate and four Zip House warehouse faces')};
}
const a=make(false),b=make(true),roof=b.receipt.roof;
assert.deepEqual(a.receipt.gate,b.receipt.gate);
assert.deepEqual(a.receipt.walk,b.receipt.walk);
assert(roof.tiles>200&&roof.bearingCount>=18&&roof.finishHeightMax<=12.01);
assert(b.receipt.faces.find(f=>f.edge==='west').westVent.slats===6);
function hit(o,pos,dir,dist){
 ray.set(V(...pos),V(...dir));ray.far=dist;
 return ray.intersectObject(o,true)[0]?.distance??null;
}
const seats={};
for(const key of ['zip-arrival','west-zip-west','vacant6-corner','w278-25-south-east']){
 const p=poses[key],g=p.surface==='air'?null:b.floorY(p.eye[0],p.eye[2]);
 if(p.surface!=='air')assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.115,[key,g,p.eye[1]]);
 seats[key]={...p,ground:g,view:p.surface==='air'?'staged cable arrival':'standing'};
}
let flightClearance=0,roofJoins=0,entrances=0,keptRoute=0;
for(let x=-126;x<=-112;x+=.24)for(let z=-19.22;z<-13.75;z+=.22){
 // No new gallery geometry through the existing flight and landing strip.
 const old=hit(a.artist,[x,17,z],[0,-1,0],4.98),now=hit(b.artist,[x,17,z],[0,-1,0],4.98);
 assert.equal(old,now,[x,z,old,now]);flightClearance++;
 const depth=hit(a.base,[x,12.015,z],[0,-1,0],.018);
 if(depth!==null&&depth<.017){
  assert.equal(hit(b.base,[x,12.015,z],[0,-1,0],.018),depth);
  assert.equal(hit(b.artist,[x,12.015,z],[0,-1,0],.018),null);
  keptRoute++;
 }
}
for(let x=-123.63;x< -106.45;x+=.215)for(const z of [-25.3,-23,-20,-12.9,-10,-8]){
 const now=hit(b.artist,[x,12.04,z],[0,-1,0],.04);
 if(now!==null){assert(now>=.029&&now<=.037,[x,z,now]);roofJoins++;}
}
assert(roofJoins>390);
for(const q of [{x:-124.6,z:-14.6,n:[1,0,0],stride:[0,0,1]},{x:-115,z:-6.35,n:[0,0,-1],stride:[1,0,0]}]){
 for(let t=-.75;t<=.75;t+=.13)for(let y=.18;y<=2.8;y+=.24){
  const pos=[q.x+t*q.stride[0],y,q.z+t*q.stride[2]];
  assert.equal(hit(b.artist,pos,q.n,1.5),hit(a.artist,pos,q.n,1.5),[pos]);entrances++;
 }
}
console.log(JSON.stringify({roof,seats,flightClearance,roofJoins,entrances,keptRoute,nativeMeshes:b.native.length},null,2));
