import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {tag} from './rebuilt-block.mjs';
import {fitMarketEastWorkrooms} from './market-east-workrooms.mjs';
import {renovateRookUpperStreet} from './market-upper-fronts.mjs';
import {renovateTinkerEast} from './tinker-east-return.mjs';
import {renovateArmsEast} from './arms-east-return.mjs';
import {mainStreetCorner,clipArmsNativeCorner} from './main-street-corner-cuts.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'stub-maps',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
base.updateMatrixWorld(true);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const world=new T.Scene();
world.add(base);
renovateTinkerEast({scene:world,base,lots,floorY:()=>0});
renovateArmsEast({scene:world,base,lots,floorY:()=>0});
renovateRookUpperStreet({scene:world,base,lots});
world.updateMatrixWorld(true);
function first(a,b){
 const p=new T.Vector3(...a),q=new T.Vector3(...b);
 const hits=new T.Raycaster(p,q,0,8).intersectObject(world,true).filter(h=>h.object.visible);
 const h=hits[0];return h?{d:h.distance,m:h.object.material.name}:null;
}
const rays=[];
for(const [id,z,sign] of [[1,-13,1],[2,13,-1]]){
 for(const dx of [-5,-3,-1,0,1,3,5]){
  for(const y of [.2,1.3,2.4,4.17,5.11])rays.push([[-64.5+dx,y,sign*.4],[0,0,-sign]]);
 }
 for(const dz of [-5,-3,0,3,5])for(const y of [.28,.97,2.4])rays.push([[-54,y,z+dz],[-1,0,0]]);
}
const before=rays.map(x=>first(...x));
assert(before.filter(Boolean).length>=95);
const receipt=fitMarketEastWorkrooms({scene:world,base,lots});
world.updateMatrixWorld(true);
assert.deepEqual(receipt.faces.map(a=>a.lot),[1,2]);
for(const r of receipt.faces){
 assert(r.replaced.length>=2&&r.pieces>=10&&r.apertures.length===3);
 const center=r.lot===1?-13:13;
 for(const [u,w,b,t] of r.apertures){
  for(const x of [u-w*.19,u+w*.17])for(const f of [.21,.37,.74]){
   const y=b+(t-b)*f,h=first([-55,y,center-x],[-1,0,0]);
   assert(h&&h.d>2.60&&h.d<2.97,[r.lot,x,y,h]);
  }
 }
}
for(const [i,ray] of rays.entries()){
 const b=before[i],a=first(...ray);
 assert((a===null)===(b===null),[i,a,b]);
 if(a)assert(a.m===b.m&&Math.abs(a.d-b.d)<.001,[i,a,b]);
}
const clippedNW=clipArmsNativeCorner({base,tag,shape:mainStreetCorner(2,lots[1])});
assert(clippedNW>0);
console.log(JSON.stringify({receipt,clippedNW,unchangedFrontAndLowerEastRayCount:rays.length,workroomClearanceRayCount:36},null,2));
