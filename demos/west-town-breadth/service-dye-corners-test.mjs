import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,rebuildSouthWard} from './rebuilt-block.mjs';
import {fitServiceCornerPier} from './service-dye-corners.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:native}=await new GLTFLoader().register(()=>({name:'test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const ray=new T.Raycaster(),V=(...x)=>new T.Vector3(...x),down=V(0,-1,0);
function make(serviceDyeCorners){
 const base=native.clone(true),scene=new T.Group(),donors=[];
 scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)donors.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),down);ray.far=1;
  return ray.intersectObjects(donors.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(v=>v[0]),false)[0]?.point.y??null;
 };
 const ward=rebuildSouthWard({scene,base,lots,floorY,clothCourt:true,parkLaneHouses:true,twoServiceFaces:true,parkDrying:true,parkSoffit:true,parkCornerAttic:true,clothLoadingBay:true,seatedVatsLoft:true,parkDyersSide:true,loadingSaddles:true,parkNorthWorkrooms:true,parkLaneMassing:true,southAlleyBays:true,parkWorkshopReturns:true,parkWorkroomCorners:true,parkWorkingCanopies:true,twoTradeRearWalls:true,parkDryingArcades:true,streetWorkingFronts:true,parkTradeRooms:true,serviceDyeCorners});
 const pier=serviceDyeCorners?fitServiceCornerPier({scene,lots,floorY,drafter}):null;
 scene.updateMatrixWorld(true);
 for(const [o,g,m] of donors){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 return {ward,pier,scene,donors,floorY};
}
const a=make(false),b=make(true);
assert.deepEqual(a.donors.map(([o])=>o.visible),b.donors.map(([o])=>o.visible));
assert.deepEqual(a.ward.street,b.ward.street);
assert.deepEqual(a.ward.lots,b.ward.lots);
assert.deepEqual(a.ward.workrooms,b.ward.workrooms);
assert(!b.ward.nativeGeometryChanged&&!b.ward.collidersChanged&&!b.pier.collisionChanged);
const {loft,...held}=b.ward.alleyBays.find(q=>q.id===28);
assert.deepEqual(held,a.ward.alleyBays.find(q=>q.id===28));
assert(loft.fittedLoftOpenings===5&&loft.dyedLengths===3&&loft.lowerEntrancesRetained);
const anchored=b.scene.getObjectByName('Lot 21 raking ashlar corner pier');
const box=new T.Box3().setFromObject(anchored,true);
assert(box.min.x>-64.89&&box.max.z< -36.11&&box.max.y>6.3);
const hits=[];
for(const t of [[-64.94,0,-37],[-64.94,0,-36.65]]){
 for(const y of [.19,1.32,3.11,5.59]){
  ray.set(V(t[0],y,t[2]),V(1,0,0));ray.far=.6;
  const h=ray.intersectObject(anchored,true)[0];
  assert(h&&h.point.x<-64.6,[t,y,h?.point.x]);hits.push(h.point.toArray());
 }
}
const west=b.scene.getObjectByName('Four re-authored houses and fitted street floor');
const old=a.scene.getObjectByName(west.name);
const shoot=(root,x,y)=>{
 ray.set(V(x,y,32.88),V(0,0,-1));ray.far=2.6;
 return ray.intersectObject(root,true)[0];
};
const glass=[];
for(const u of [-4.21,-3.96,-3.29,-.59,-.35,.43,2.94,3.32,3.84])for(const y of [4.14,4.56]){
 const t=shoot(west,-105.5+u,y);assert(t&&t.point.z<31.52&&t.point.z>31.0,[u,y,t?.point.z]);glass.push([u,y,t.point.z]);
}
let lower=0;
for(const u of [-4.93,-4.41,-2.93,-1.06,-.33,.62,1.53,2.22,2.93,3.55,4.70,5.44])for(const y of [.48,1.29,1.83,2.26]){
 const x=shoot(old,-105.5+u,y),z=shoot(west,-105.5+u,y);
 assert(x?.distance===z?.distance||Math.abs(x.distance-z.distance)<1e-6,[u,y,x?.point.z,z?.point.z]);lower++;
}
assert(b.pier.support.length===6);
const seats={};
for(const k of ['lot-21-south-west','lot-28-north-west','corner-lot-28-south-east','w319-west-gate-outside']){
 const p=poses[k],ground=b.floorY(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.7)<.105,[k,ground]);
 seats[k]={...p,ground};
}
console.log(JSON.stringify({loft,pier:b.pier,pierRayHits:hits,recessRays:glass,unmovedLowerRays:lower,cameraSupport:seats,unchangedStreetProbes:b.ward.street.centralSupports.length,nativeCollisionChanged:false},null,2));
