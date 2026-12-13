import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {rebuildCurtainHouses} from './curtain-houses.mjs';
import {renovateMainStreet} from './main-street.mjs';
import {buildWeighTallyRoom,buildLinenLights} from './cloth-tally-rooms.mjs';
import {drafter} from './rebuilt-block.mjs';
globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const scene=new T.Scene(),native=[],ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
function hit(objects,at,dir,max){
 ray.set(V(...at),V(...dir));ray.near=0;ray.far=max;return ray.intersectObjects(objects,false)[0]??null;
}
const ground=(x,z)=>hit(native.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),[x,.63,z],[0,-1,0],1);
const floorY=(x,z)=>ground(x,z)?.point.y??null,seats={};
for(const k of ['w335-weigh-south','w290-31-north','range-in']){
 const {eye,aim,f}=poses[k],g=ground(eye[0],eye[2]);
 assert(g&&Math.abs(eye[1]-g.point.y-1.7)<.105,k);seats[k]={eye,aim,f,ground:g.point.y,source:g.object.name};
}
for(const target of [[-110.62,2.86,17.55],[-113.18,3.38,17.49],[-115.6,2.32,17.52],[-118.1,3.2,17.58]]){
 const eye=seats['w335-weigh-south'].eye,d=V(...target).sub(V(...eye));
 const p=hit(native.map(([o])=>o),eye,d.clone().normalize().toArray(),d.length()+.31);
 assert(p?.object.name.startsWith('LOT_05_tolet'),target);
}
const actual=renovateMainStreet({scene,base,lots,floorY,weighHouseRear:true,marketLoadingFronts:true,clothTallyRooms:true});
const row=rebuildCurtainHouses({scene,base,lots,floorY,laneWorkwalls:true,clothTallyRooms:true});
assert.equal(actual.weighHouseRear.find(q=>q.lot===5).tallyRoom.glazedLights,5);
const linen=row.rebuilt.find(q=>q.id===31).faces.find(x=>x.name==='north');
assert.equal(linen.lights.totalLights,13);
assert(linen.lights.oldDoorsAndLowerAlcovesKept);
for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
const d=drafter(),b=drafter(),a0=new T.Group(),a1=new T.Group(),t=new T.Matrix4();
const tally=buildWeighTallyRoom({d,t,o:{l:-3.58,r:1.48,b:3.96,hi:5.83}});
const lights=buildLinenLights({d:b,t,w:14.12,h:10.5});
d.attach(a0);b.attach(a1);a0.updateMatrixWorld(true);a1.updateMatrixWorld(true);
let samples=0,recess=0;
for(const [o,l,r,depth,y] of [[a0,-3.85,1.72,.291,4.84],[a1,-5.65,5.88,.224,4.91]]){
 const bounds=new T.Box3().setFromObject(o,true);
 assert(bounds.max.z<depth&&bounds.min.y>3.27);
 for(let x=l;x<r;x+=.19)for(let z=depth+.04;z<1.68;z+=.16){
  assert.equal(hit(o.children,[x,.07,z],[0,1,0],6.05),null);samples++;
 }
 for(const x of (o===a0?[-2.174,-1.612,-.488,.636]:[-4.945,-3.609,-2.271,1.396,2.662,4.56])){
  const h=hit(o.children,[x,y,.401],[0,0,-1],1.2);
  assert(h&&h.point.z<-.019,[x,h?.point.toArray()]);recess++;
 }
}
console.log(JSON.stringify({tally,lights,samples,recess,seats},null,2));
