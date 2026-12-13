import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateStableYard} from './stable-yard-renovation.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:native}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const ray=new T.Raycaster(),V=(...x)=>new T.Vector3(...x);
function setup(hayReceiving){
 const base=native.clone(true),scene=new T.Group(),meshes=[];
 scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)meshes.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
  return ray.intersectObjects(meshes.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
 };
 const stable=renovateStableYard({scene,base,lots,floorY,replaceRearSetts:true,fittedEastRoofs:true,coachLoft:true,tradeBase:true,frontagePlinths:true,twoServiceFaces:true,
  hayLoft:true,coachCheeks:true,stableParkWorkfloors:true,arrivalWorkshopMasses:true,farrierAndZip:true,westVentilation:true,
  roofHallsEnabled:true,bearingWalls:true,twoTradeRearWalls:true,serviceFrontageJoins:true,hayReceiving});
 scene.updateMatrixWorld(true);
 for(const [o,g,t] of meshes){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,t);}
 return {scene,stable,meshes,floorY};
}
const a=setup(false),b=setup(true);
assert.deepEqual(a.meshes.map(([o])=>o.visible),b.meshes.map(([o])=>o.visible));
for(const key of ['route','roofHalls','ground','hidden','roofFits','bearingFaces'])assert.deepEqual(a.stable[key],b.stable[key],key);
const west=b.stable.tradeFaces.find(q=>q.lot===26&&q.face==='west'), rear=b.stable.outerWalls.find(q=>q.workBay);
assert.deepEqual(west.wallPlane,[-29.6,0,-25.5]);
assert.equal(west.gallery.apertures,3);
assert.equal(west.lowerOpenings,2);
assert.equal(west.gallery.minimumSocket,3.26);
assert.equal(west.gallery.corbels,4);
assert(rear.workBay.splitDoor.closed&&rear.workBay.splitDoor.ventBars===13);
const g=b.scene.getObjectByName('Procedural Stable rear wall and neighboring coach yard'), hits=[];
const westRay=(u,y)=>{
 ray.set(V(-31,y,-25.5+u),V(1,0,0));ray.far=2.3;
 return ray.intersectObject(g,true)[0];
};
for(const u of [-2.83,-2.51,-.75,-.25,.23,.71,2.50,2.80])for(const y of [4.22,4.84]){
 const h=westRay(u,y);assert(h&&h.point.x>-29.46&&h.point.x<-29.15,[u,y,h?.point.x,h?.object.name]);hits.push(h.point.x);
}
const corbels=[];
for(const u of [-4.20,-1.64,1.64,4.20]){
 const h=westRay(u,3.44);
 assert(h?.object.name==='Rebuilt block limestone'&&h.point.x<-29.65,[u,h?.point.x,h?.object.name]);corbels.push(h.point.x);
}
const lower=[];
for(const u of [-3.2,-2.82,-2.60,-2.4,-2.1,2.3,2.60,2.8,3.0,3.30])for(const y of [1.09,1.73]){
 ray.set(V(-31,y,-25.5+u),V(1,0,0));ray.far=2.3;
 const h=ray.intersectObject(a.scene.getObjectByName(g.name),true)[0],j=westRay(u,y);
 assert(h&&j&&h.object.name===j.object.name&&Math.abs(h.distance-j.distance)<.0001,[u,y]);
 lower.push(j.point.x);
}
const rearZ=rear.bounds[1][2], door=[];
for(const x of [-20.48,-19.43,-18.31,-17.72]){
 const depth=y=>{
  ray.set(V(x,y,-36.66),V(0,0,-1));ray.far=4;
  return ray.intersectObject(g,true)[0];
 };
 const l=depth(1.79),u=depth(2.86);
 assert(l&&u&&l.point.z>rearZ-.67&&u.point.z<rearZ-.45&&l.point.z<rearZ-.36&&u.point.z>=rearZ-.84,[x,l?.point.z,u?.point.z,rearZ]);
 door.push({x,lower:l.point.z,upper:u.point.z});
}
assert(door.filter(q=>q.lower-q.upper>.13).length>=3);
const seats={};
for(const k of (process.argv[2]??'stable-rear-face,stable26-north-west-return,ward-26-west,w319-west-gate-outside').split(',')){
 const p=poses[k],ground=b.floorY(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.7)<.105,[k,ground,p.eye[1]]);
 seats[k]={...p,ground};
}
console.log(JSON.stringify({west:west.gallery,rear:rear.workBay.splitDoor,cameraSupport:seats,westRecessRays:hits,westCorbelRays:corbels,unchangedLowerRays:lower,doorRays:door,unchangedStableGroundProbes:b.stable.route.length},null,2));
