import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {rebuildNorthwestLanes} from './northwest-lanes.mjs';
import {rebuildMoversYard} from './movers-yard.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
async function build(workyard){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 base.updateMatrixWorld(true);
 const original=[];base.traverse(o=>{if(o.isMesh)original.push([o,o.geometry]);});
 const scene=new T.Group(),floorY=()=>.05;
 const north=rebuildNorthwestLanes({scene,base,lots,floorY,flintStair:true,workyard});
 const movers=rebuildMoversYard({scene,base,lots,floorY,supplyReturns:true,fittedSupplyRoofs:true,frontagePlinths:true,
  tradeLofts:true,sailWing:true,sealTrade:true,deliveryAlleyWalls:true,ropeLoftSouthWorks:true,loadingSaddles:true,
  workshopJambs:true,ropeWheelwrightBeds:true,joinedExteriors:true,reservoirAndSailworks:true,workyard});
 scene.updateMatrixWorld(true);
 assert(original.every(([o,g])=>o.geometry===g));
 return {scene,north,movers};
}
const a=await build(false),b=await build(true);
for(const k of Object.keys(a.north))if(!['out','triangles'].includes(k))assert.deepEqual(a.north[k],b.north[k],k);
for(const k of Object.keys(a.movers))if(k!=='triangles')assert.deepEqual(a.movers[k],b.movers[k],k);
const house13=b.north.out.find(x=>x.id===13).faces.find(x=>x.face==='south').lowerSkin;
const house14=b.movers.workyardReceipts[0];
assert(house13.timber>160&&house13.ashlar>50&&house14.ashlar>190,JSON.stringify([house13,house14]));
assert(house13.visualProjection<.37&&house14.visualProjection<.40);
for(const k of ['north','east','west'])assert.deepEqual(a.north.out[2].faces.find(x=>x.face===k),b.north.out[2].faces.find(x=>x.face===k));
const ray=new T.Raycaster();
const shot=(scene,x,y)=>{
 ray.set(new T.Vector3(x,y,-33.72),new T.Vector3(0,0,-1));ray.far=4;
 return ray.intersectObject(scene,true)[0]?.distance??null;
};
let unchangedDoorRays=0;
for(const x of [-119.5,-105.5])for(const u of [-.38,-.05,.36])for(const y of [.76,1.19,1.72,2.12]){
 const c=shot(a.scene,x+u,y),d=shot(b.scene,x+u,y);
 assert(c!==null&&c===d,[x,u,y,c,d]);unchangedDoorRays++;
}
const reliefRays=[];
for(const [id,center] of [[13,-119.5],[14,-105.5]]){
 let raised=0;
 for(const x of [2.4,3.37,4.29,5.14])for(const y of [1.17,1.49,1.87,2.16,2.78,2.91]){
  const c=shot(a.scene,center+x,y),d=shot(b.scene,center+x,y);
  assert(c!==null&&d!==null);
  if(c-d>.025)raised++;
 }
 assert(raised>=12,[id,raised]);reliefRays.push({id,raised,checked:24});
}
console.log(JSON.stringify({houses:[house13,house14],unchangedDoorRays,reliefRays,sourceLotGeometryRetained:true},null,2));
