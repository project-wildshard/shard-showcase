import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildSouthWardHouse} from './south-ward-houses.mjs';
import {renovateMarketLaneReturns} from './market-lane-returns.mjs';
import {poses} from './poses.mjs';

const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
original.updateMatrixWorld(true);
const build=(change)=>{
 const base=original.clone(true),scene=new T.Group();scene.add(base);scene.updateMatrixWorld(true);
 const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material,o.visible]);});
 const meshes=native.map(a=>a[0]),ray=new T.Raycaster(),v=new T.Vector3(),down=new T.Vector3(0,-1,0);
 const floorY=(x,z)=>{ray.set(v.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
 const rook=renovateMarketLaneReturns({scene,base,lots,floorY,cornerCuts:true,rookBay:change});
 const linen=rebuildSouthWardHouse({scene,base,lots,floorY,linenLoft:change});
 scene.updateMatrixWorld(true);
 const seats=Object.fromEntries(Object.entries(poses).filter(([k])=>k.startsWith('w276-')).map(([k,a])=>{
  const q=floorY(a.eye[0],a.eye[2]);
  assert(Math.abs(q+1.7-a.eye[1])<.003,[k,q]);return [k,q];
 }));
 assert(native.every(([o,_g,m])=>o.material===m));
 return {rook,linen,seats,count:native.length,rookMesh:scene.children[1],linenMesh:scene.children[2]};
};
const a=build(false),b=build(true);
assert.deepEqual(a.rook.sections[1],b.rook.sections[1]);
assert.deepEqual(a.rook.corners,b.rook.corners);
assert.deepEqual(a.linen.originalGround,b.linen.originalGround);
assert.deepEqual(a.linen.faces.slice(1),b.linen.faces.slice(1));
assert.deepEqual(a.seats,b.seats);
const face=b.rook.sections[0],storage=b.linen.faces[0].loft;
assert(face.deepWorkrooms.length===2&&face.maxWestProjection<=.325);
assert(storage.doorKept&&storage.openingCount===2&&storage.clothPanels===4);
const ray=new T.Raycaster(),v=(...p)=>new T.Vector3(...p),r=(g,o,d)=>{
 ray.set(v(...o),v(...d));ray.far=3;return ray.intersectObject(g,true)[0]?.distance??null;
};
let doorRays=0;
for(const x of [-70.65,-70.2,-70,-69.8,-69.35])for(const y of [.27,.61,1.16,1.78]){
 const g=[x,y,47.95],d=[0,0,1],old=r(a.linenMesh,g,d),now=r(b.linenMesh,g,d);
 assert(old!=null&&Math.abs(old-now)<.0001,[x,y,old,now]);doorRays++;
}
const cavities=[];
for(const [mesh,o,d,plane] of [
 [b.rookMesh,[-72.7,4.86,-15.23],[1,0,0],-71.706],
 [b.rookMesh,[-72.7,6.31,-9.83],[1,0,0],-71.706],
 [b.linenMesh,[-67.98,4.86,47.95],[0,0,1],48.95],
 [b.linenMesh,[-72.30,4.91,47.95],[0,0,1],48.95]
]){
 const y=r(mesh,o,d),dist=d[0]?plane-o[0]:plane-o[2];
 assert(y!=null&&y-dist>.10,[o,y,dist]);cavities.push(y-dist);
}
console.log(JSON.stringify({rook:face,linen:storage,doorRays,cavities,seats:b.seats,nativeMeshes:b.count}));
