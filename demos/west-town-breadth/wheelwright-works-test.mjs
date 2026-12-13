import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {fitWheelwrightNorth,fitWheelwrightSouth} from './wheelwright-works.mjs';
import {rebuildMoversYard} from './movers-yard.mjs';
import {poses} from './poses.mjs';
import {rebuildAlleyWorkEdges} from './alley-work-edges.mjs';

globalThis.self=globalThis;
const b=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:native}=await new GLTFLoader().register(()=>({name:'test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const V=(...r)=>new T.Vector3(...r),ray=new T.Raycaster(),down=V(0,-1,0),north=V(0,0,-1),south=V(0,0,1);
function hit(root,p,dir,far,kind=null){
 ray.set(p,dir);ray.far=far;
 return ray.intersectObject(root,true).find(h=>!kind||h.object.name.endsWith(kind));
}
const pieces={};
for(const face of ['north','south']){
 const d=drafter(),t=new T.Matrix4(),a=new T.Group(),w=12.2,h=12;
 const receipt=(face==='north'?fitWheelwrightNorth:fitWheelwrightSouth)({d,t,w,h,prism,surf});
 const triangles=d.attach(a);a.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(a,true);
 assert(box.min.x>=-6.101&&box.max.x<=6.101&&box.min.y>=2.967&&box.max.y<=12.001);
 if(face==='north'){
  const rays=[];
  for(const x of [-4.53,-4.19,-3.43,-3.03,-.83,-.41,.43,.81,3.06,3.43,4.18,4.56])for(const y of [3.90,4.094]){
   const h=hit(a,V(x,y,1),north,1.54);
   assert(h&&h.point.z<-.20&&h.point.z>=-.497,[x,y,h?.point.z]); rays.push([x,y,h.point.z]);
  }
  assert(box.max.z<=.397);pieces.north={receipt,glazingRays:rays,triangles};
 }else{
  const looks=[];
  for(const x of [-5.41,-4.28,-3.01,-1.94,-.58,.71,2.49,3.94,5.48])for(const z of [.24,.48,.68]){
   const h=hit(a,V(x,3.02,z),V(0,1,0),1.4,'oak');
   assert(h&&h.point.y>=3.64&&h.point.y<4.24,[x,z,h?.point.y]);looks.push([x,z,h.point.y]);
  }
  assert(box.min.y>=3.03&&box.max.z<=.824);
  pieces.south={receipt,soffitRays:looks,triangles,minY:box.min.y,maxProjection:box.max.z};
 }
}
function run(wheelwrightWorks){
 const base=native.clone(true),scene=new T.Group(),donors=[];
 scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)donors.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),down);ray.far=1;
  return ray.intersectObjects(donors.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.y<=.63&&b.min.z<=z&&b.max.z>=z).map(v=>v[0]),false)[0]?.point.y??null;
 };
 const walls=rebuildMoversYard({scene,base,lots,floorY,deliveryAlleyWalls:true,supplyReturns:true,fittedSupplyRoofs:true,frontagePlinths:true,tradeLofts:true,sailWing:true,sealTrade:true,ropeLoftSouthWorks:true,loadingSaddles:true,workshopJambs:true,ropeWheelwrightBeds:true,reservoirAndSailworks:true,joinedExteriors:true,workyard:true,sailmakerFront:true,merchantWorkrooms:true,sailLoftProjection:true,wheelwrightWorks});
 scene.updateMatrixWorld(true);
 for(const [o,g,m] of donors){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 return {scene,walls,base,donors,floorY};
}
const a=run(false),z=run(true);
assert.deepEqual(a.donors.map(([o])=>o.visible),z.donors.map(([o])=>o.visible));
for(const k of Object.keys(a.walls).filter(k=>!['supplyFaces','workyardReceipts','triangles'].includes(k)))assert.deepEqual(z.walls[k],a.walls[k],k);
let unchanged=0;
for(const [plane,dir,n] of [[-45.1,south,-1],[-36.4,north,1]])
 for(const x of [-110.3,-109.64,-109.21,-108.62,-106.26,-105.56,-105.13,-102.21,-101.75,-101.12,-100.56])
  for(const y of [.59,1.10,1.62,2.06,2.72]){
   const A=hit(a.scene,V(x,y,plane+n),dir,2.05),B=hit(z.scene,V(x,y,plane+n),dir,2.05);
   assert(A?.distance===B?.distance||Math.abs(A.distance-B.distance)<.00001,[plane,x,y,A?.distance,B?.distance]);unchanged++;
  }
const northReceipt=z.walls.supplyFaces.find(q=>q.lot===14).works,southReceipt=z.walls.workyardReceipts.find(q=>q.id===14).works;
assert.deepEqual(northReceipt,pieces.north.receipt);
assert.deepEqual(southReceipt,pieces.south.receipt);
const alleyA=rebuildAlleyWorkEdges({scene:new T.Group(),lots,floorY:a.floorY});
const alleyB=rebuildAlleyWorkEdges({scene:new T.Group(),lots,floorY:z.floorY,wheelwrightWorks:true});
assert.deepEqual(alleyA.edges.slice(1),alleyB.edges.slice(1));
const removed=alleyB.edges[0],entry=alleyA.edges[0];
assert(removed.lot===14&&removed.replacedByShopShelter&&removed.roofWidth===0&&entry.roofWidth>4);
assert.deepEqual(removed.support,entry.support);
assert.equal(removed.stonePavingSlabs,entry.stonePavingSlabs);
assert(alleyB.collisionUnchanged&&alleyB.streetPosts===0);
const seats={};
for(const key of ['north14-ne-mouth','corner-lot-14-south-east','w319-west-gate-outside']){
 const p=key==='corner-lot-14-south-east'?{eye:[-92.18751083189721,1.7700000002980232,-25.793398282201785],aim:[-99.7,3.2,-36.7],f:67}:poses[key];
 const ground=z.floorY(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.70)<.101,[key,ground]);seats[key]={...p,ground};
}
console.log(JSON.stringify({pieces,unchangedLowerRays:unchanged,protectedGround:z.walls.protectedGround.length,retainedAlleyFooting:removed,cameraSupport:seats,nativeCollisionChanged:false},null,2));
