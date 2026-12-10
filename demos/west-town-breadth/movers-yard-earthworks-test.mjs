import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildMoversTrade} from './movers-trade.mjs';

const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const native=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);
async function render(earthworks){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(native,'');
 const scene=new T.Scene(),surfaces=[];
 base.updateMatrixWorld(true);base.traverse(o=>{if(o.isMesh)surfaces.push([o,o.geometry,o.geometry.index,o.geometry.attributes.position]);});
 const meshes=surfaces.map(([o])=>o),origin=new T.Vector3(),ray=new T.Raycaster(origin,new T.Vector3(0,-1,0),0,1);
 const floorY=(x,z)=>{origin.set(x,.63,z);return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
 const receipt=rebuildMoversTrade({scene,base,floorY,earthworks});scene.updateMatrixWorld(true);
 assert(surfaces.every(([o,g,i,p])=>o.geometry===g&&g.index===i&&g.attributes.position===p));
 const support=[];
 for(let z=-89;z<=-69;z+=.5)for(let x=-111;x<=-80;x+=.5)support.push(floorY(x,z));
 return {scene,receipt,support};
}
const a=await render(false),b=await render(true);
assert.deepEqual(a.support,b.support);
for(const k of ['road','routeSamples','routeFloor','weighCanopy','aggregate','planted','finish'])assert.deepEqual(a.receipt[k],b.receipt[k],k);
const e=b.receipt.earthworks;assert(e.east.closestToCartway>4.31&&e.east.highest>.5&&e.east.blocks>=44);
assert(e.west.setts>110&&e.west.minPad>5.25&&e.west.maxLift<=.033);
assert.equal(e.nativeFloorChanged,false);assert.equal(e.nativeCollisionChanged,false);
for(const side of ["East","West"]){
const newBank=b.scene.children[0].children.find(x=>x.name===side+" Movers bank · graded fill");
const p=newBank.geometry.attributes.position,n=newBank.geometry.attributes.normal;
let up=0;
for(let i=0;i<n.count;i++){
 assert(Number.isFinite(n.getX(i)+n.getY(i)+n.getZ(i)));
 if(n.getY(i)>.18)up++;
 assert(p.getX(i)<=-77&&p.getX(i)>=-112&&p.getZ(i)<=-67&&p.getZ(i)>=-83);
}
assert(up>.88*n.count,['bank winding',up,n.count]);
 if(side==="West"){assert(e.westBank.blocks>=44&&e.westBank.closestToCartway>4.31&&e.westBank.highest>.5);}
}
const c=await render(true);assert.deepEqual(b.receipt,c.receipt);
const arr=o=>o.scene.children[0].children.filter(x=>x.isMesh).map(o=>o.geometry.attributes.position.array);
assert.deepEqual(arr(b),arr(c));
console.log(JSON.stringify({support:b.support.length,earthworks:e,stoneBefore:a.receipt.stoneCount,stoneAfter:b.receipt.stoneCount,
 newBankUpwardNormals:true,nativeBuffersExact:true,deterministic:true}));
