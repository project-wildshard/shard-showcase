import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {buildStableFootwall,buildZipStairStack} from './service-frontage-joins.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
import {renovateStableYard} from './stable-yard-renovation.mjs';
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const V=(...q)=>new T.Vector3(...q),ray=new T.Raycaster();
function make(serviceFrontageJoins){
 const base=original.clone(true),scene=new T.Group(),native=[];
 scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true),o.visible]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
  return ray.intersectObjects(native.filter(([, , , b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
 };
 const zip=renovateWestArrival({scene,base,floorY,gallery:true,zipServiceReturns:true,
  arrivalWorkshopMasses:true,workingCornerBays:true,zipRoofWorks:true,serviceFrontageJoins});
 const stable=renovateStableYard({scene,base,lots,floorY,arrivalWorkshopMasses:true,
  westVentilation:true,bearingWalls:true,roofHallsEnabled:true,serviceFrontageJoins});
 scene.updateMatrixWorld(true);
 for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 return {base,scene,zip,stable,floorY,native,
  zipMesh:scene.children.find(o=>o.name==='West Gate and four Zip House warehouse faces'),
  stableMesh:scene.children.find(o=>o.name==='Procedural Stable rear wall and neighboring coach yard')};
}
function hit(o,pos,dir,dist){
 ray.set(V(...pos),V(...dir));ray.far=dist;
 return ray.intersectObject(o,true)[0]?.distance??null;
}
const a=make(false),b=make(true);
assert.deepEqual(b.native.map(([o])=>o.visible),a.native.map(([o])=>o.visible));
assert.deepEqual(b.zip.walk,a.zip.walk);
assert.deepEqual(b.stable.route,a.stable.route);
assert.deepEqual(b.stable.roofHalls,a.stable.roofHalls);
const tower=b.zip.faces.find(v=>v.stairStack).stairStack;
const stable=b.stable.outerWalls.find(v=>v.footwall?.side==='rear');
assert(tower.courses>=33&&tower.openings===2&&tower.lowestAddedY>3.34);
assert(stable.footwall.blocks>=78&&stable.footwall.projection<=.26);
const west=b.stable.outerWalls.filter(v=>v.footwall?.side==='west');
assert.equal(west.length,2);
assert(west.every(v=>v.footwall.blocks>=22&&v.footwall.projection<=.26));
const seats={};
for(const key of ['zip-stair-stack','vacant6-corner','stable-rear-face','stable-rear-corner','zip-east-flank','w278-25-south-east']){
 const p=poses[key],g=b.floorY(p.eye[0],p.eye[2]);
 assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.115,[key,g,p.eye[1]]);
 seats[key]={...p,ground:g};
}
let zipClear=0,stableClear=0,zipFaces=0,stableFaces=0,westDoorClear=0;
for(let z=-49.72;z<=-46.27;z+=.10)for(const y of [.14,.39,.69,.89,1.13,1.75,2.24]){
 const p=[-28.76,y,z];assert.equal(hit(a.stableMesh,p,[1,0,0],1.04),hit(b.stableMesh,p,[1,0,0],1.04),p);westDoorClear++;
}
for(let z=-25.75;z< -7.19;z+=.14)for(let y=.15;y<=3.14;y+=.099){
 const pos=[-105.3,y,z];
 assert.equal(hit(a.zipMesh,pos,[-1,0,0],1.5),hit(b.zipMesh,pos,[-1,0,0],1.5),pos);
 zipClear++;
}
for(let x=-28.2;x< -9.7;x+=.13)for(let y=1.02;y<=4.84;y+=.113){
 const Z=stable.bounds[1][2],pos=[x,y,Z+.78];
 assert.equal(hit(a.stableMesh,pos,[0,0,-1],1.3),hit(b.stableMesh,pos,[0,0,-1],1.3),pos);
 stableClear++;
}
for(const z of [-13.55,-13.75,-15.6])for(const y of [4.19,5.36,6.11,7.43,8.84,9.39,10.03]){
 const p=[-105.30,y,z],now=hit(b.zipMesh,p,[-1,0,0],1.1);
 if(now!==null&&now<.30)zipFaces++;
}
const Z=stable.bounds[1][2];
for(let x=-27.0;x<-11;x+=.21){
 const p=[x,.47,Z+.8],now=hit(b.stableMesh,p,[0,0,-1],.9);
 if(now!==null&&now>=.541&&now<.617)stableFaces++;
}
assert(zipFaces>=16,[zipFaces]);
assert(stableFaces>=58,[stableFaces]);
const d=drafter();
assert.throws(()=>buildZipStairStack({d,t:new T.Matrix4(),w:18,h:11.7,high:[],prism,surf}),/moved/);
assert.throws(()=>buildStableFootwall({d,t:new T.Matrix4(),w:19,prism,surf}),/moved/);
console.log(JSON.stringify({seats,tower,footwall:stable.footwall,zipClear,stableClear,westDoorClear,zipFaces,stableFaces,nativeMeshes:b.native.length},null,2));
