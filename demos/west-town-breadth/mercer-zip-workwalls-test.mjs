import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateMainStreet} from './main-street.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
import {poses} from './poses.mjs';
import {zipWestHoistOpening} from './mercer-zip-workwalls.mjs';

globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const V=(...q)=>new T.Vector3(...q),ray=new T.Raycaster();
const hit=(o,pos,dir,dist)=>{ray.set(V(...pos),V(...dir));ray.far=dist;return ray.intersectObject(o,true)[0]?.distance??null;};
function make(mercerZipWorkwalls){
 const base=original.clone(true),scene=new T.Group(),native=[];
 scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
  return ray.intersectObjects(native.filter(([, , , b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
 };
 const mercer=renovateMainStreet({scene,base,lots,floorY,leaseSides:true,leaseWest:true,marketUpperFronts:true,workshopPockets:true,cornerCuts:true,workingCornerBays:true,mercersRainfronts:true,mercerZipWorkwalls});
 const zip=renovateWestArrival({scene,base,floorY,gallery:true,zipServiceReturns:true,arrivalWorkshopMasses:true,workingCornerBays:true,zipRoofWorks:true,serviceFrontageJoins:true,mercerZipWorkwalls});
 scene.updateMatrixWorld(true);
 for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 return {zip,mercer,native,floorY,merc:scene.getObjectByName('Main Street lease lots: dressed approaches, different roof frames'),warehouse:scene.getObjectByName('West Gate and four Zip House warehouse faces')};
}
const a=make(false),b=make(true);
assert.deepEqual(a.native.map(([o])=>o.visible),b.native.map(([o])=>o.visible));
assert.deepEqual(a.mercer.rainfronts,b.mercer.rainfronts);
assert.deepEqual(a.mercer.edges,b.mercer.edges);
assert.deepEqual(a.zip.walk,b.zip.walk);
assert.deepEqual(a.zip.roof,b.zip.roof);
assert.deepEqual(a.zip.faces.filter(x=>x.edge!=='west'),b.zip.faces.filter(x=>x.edge!=='west'));
const p=b.mercer.westWalls.find(x=>x.lot===3),z=b.zip.faces.find(x=>x.edge==='west').westHoist;
assert.equal(p.apertures,5);
assert.equal(p.closedDoorAxis,-.75);
assert(p.stoneBlocks>=80&&!p.collisionChanged&&!z.collisionChanged&&z.roofAndLowerOpeningsRetained);
assert.throws(()=>zipWestHoistOpening({x:2,foot:4.27}),/donor moved/);
let lowerZip=0;
for(let zz=-25.72;zz< -7.23;zz+=.34)for(const y of [.34,.77,1.30,1.91,2.63,3.22]){
 const pt=[-124.83,y,zz];
 assert.equal(hit(a.warehouse,pt,[1,0,0],1.5),hit(b.warehouse,pt,[1,0,0],1.5),pt);lowerZip++;
}
const recess={mercer:[],zip:[]};
for(const zz of [-15.60,-15.26,-14.87,-9.30,-9.03,-8.71])for(const y of [1.18,1.38]){
 const depth=hit(b.merc,[-90.17,y,zz],[1,0,0],2.15);assert(depth!==null&&depth>1.57,[depth,zz,y]);recess.mercer.push([zz,y,depth]);
}
for(const zz of [-15.83,-15.68,-15.50,-15.29])for(const y of [4.68,5.03,5.41]){
 const depth=hit(b.warehouse,[-124.83,y,zz],[1,0,0],1.55);assert(depth!==null&&depth>1.03,[depth,zz,y]);recess.zip.push([zz,y,depth]);
}
const seats={};
for(const k of ['west-zip-west','market-tolet3-west-walk','w319-west-gate-outside','w326-mercer-west-store','w326-zip-west-hoist']){
 const pose=poses[k],ground=b.floorY(pose.eye[0],pose.eye[2]);
 assert(ground!==null&&Math.abs(pose.eye[1]-ground-1.7)<.115,[k,ground]);
 seats[k]={...pose,ground};
}
const corner={eye:[-99.20660171779821,1.7560000017285347,4.206601717798213],aim:[-88.3,2.66,-6.7],f:67};
const ground=b.floorY(corner.eye[0],corner.eye[2]);
assert(ground!==null&&Math.abs(corner.eye[1]-ground-1.7)<.105);
seats['corner-lot-03-south-west']={...corner,ground};
console.log(JSON.stringify({mercer:p,zip:z,recess,unchangedLowerZipRays:lowerZip,originalDonors:b.native.length,seats,nativeAssetSHA256:createHash('sha256').update(raw).digest('hex'),nativeCollisionChanged:false},null,2));
