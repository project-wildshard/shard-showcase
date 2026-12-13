import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
import {replaceArmoryLoadingCourt} from './armory-loading-court.mjs';

globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),native=[],ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
function h(objects,at,dir,max){
 ray.set(V(...at),V(...dir));ray.near=0;ray.far=max;return ray.intersectObjects(objects,false)[0]??null;
}
const ground=(x,z)=>h(native.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),[x,.63,z],[0,-1,0],1);
const floorY=(x,z)=>ground(x,z)?.point.y??null;
const seats={};
for(const key of ['vacant6-corner','w334-smith-southeast','range-in']){
 const {eye,aim,f}=poses[key],p=ground(eye[0],eye[2]);
 assert(p&&Math.abs(eye[1]-p.point.y-1.7)<.105,key);
 seats[key]={eye,aim,f,ground:p.point.y,source:p.object.name};
}
const owners=new Set(['LOT_02_shop','LOT_02_shop_1','LOT_02_shop_2','LOT_02_shop_4','LOT_02_shop_5']);
for(const dst of [[-57.61,3.12,17.43],[-58.65,3.32,19.77]]){
 const eye=seats['w334-smith-southeast'].eye,d=V(...dst).sub(V(...eye));
 const p=h(native.map(([o])=>o),eye,d.clone().normalize().toArray(),d.length()+.36);
 assert(p&&owners.has(p.object.name),[dst,p?.object.name]);
}
const zip=renovateWestArrival({scene,base,floorY,arrivalWorkshopMasses:true,zipServiceReturns:true,workingCornerBays:true,serviceFrontageJoins:true,zipSmithCorners:true});
const shop=replaceArmoryLoadingCourt({scene,base,floorY,sealTrade:true,marketLoadingFronts:true,zipSmithCorners:true});
scene.updateMatrixWorld(true);
const rooms=zip.faces.find(q=>q.edge==='east').eastCorner;
assert.equal(rooms.cornerWorkRooms,3);
assert.equal(shop.rear.dispatchHatch.width,3.38);
assert.deepEqual(shop.rear.reservedDoor,[-66.33,19.6]);
assert(!shop.rear.collisionChanged);
for(const [o,g,m] of native){
 if(!owners.has(o.name))assert.equal(o.geometry,g);
 assert.deepEqual(o.matrixWorld.elements,m);
}
const zw=scene.getObjectByName('West Gate and four Zip House warehouse faces');
const sw=scene.getObjectByName('Armory rear loading chambers and set-down court');
const log=[];
for(const [label,objects,start,dir,threshold,axis] of [
 ...[[2.45,-8.02],[2.19,-7.69],[4.60,-7.67],[5.75,-7.91],[8.48,-7.66]].map(([y,u])=>['zip',zw.children,[-105.66,y,-16.5-u],[-1,0,0],-106.108,'x']),
 ...[[1.87,-59.40],[1.62,-60.44],[2.05,-58.92]].map(([y,x])=>['smith',sw.children,[x,y,19.96],[0,0,-1],19.54,'z'])
]){
 const v=h(objects,start,dir,1.25);
 assert(v&&v.point[axis]<threshold,[label,start,v?.point.toArray()]);
 log.push([label,v.point.toArray()]);
}
let clear=0;
for(const [objects,edge,space] of [[zw.children,-106.025,[-8.7,-6.30]],[sw.children,19.6,[-61.5,-57.5]]]){
 for(let u=space[0];u<=space[1];u+=.11)for(let d=.42;d<1.5;d+=.16){
  const p=edge<0?[edge+d,.062,-16.5-u]:[u,.062,edge+d];
  assert.equal(h(objects,p,[0,1,0],2.9),null,p);clear++;
 }
}
console.log(JSON.stringify({rooms,dispatch:shop.rear.dispatchHatch,clear,depth:log.length,seats},null,2));
