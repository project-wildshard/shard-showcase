import * as T from 'three';
import assert from 'node:assert/strict';
import {buildParkMeadowBasin} from './park-meadow-basin.mjs';
const scene=new T.Scene();
const f=(x,z)=>.14*Math.sin(x*.39)*Math.cos(z*.32);
const protectedRoad=(x,z)=>x>-107;
const receipt=buildParkMeadowBasin({scene,visibleGround:f,sampleNative:f,standaloneObstacle:protectedRoad});
assert(receipt.visibleOverlayOnly&&receipt.sites>3500&&receipt.instancedClumps>=70&&receipt.masked>100);
const root=scene.children[0],sheet=root.children.find(o=>o.geometry.attributes.color.itemSize===4),p=sheet.geometry.attributes.position;
for(const i of sheet.geometry.index.array){
 const x=p.getX(i),z=p.getZ(i);
 assert(!protectedRoad(x,z));assert(Math.abs(p.getY(i)-f(x,z)-.014)<1e-4);
}
console.log(JSON.stringify(receipt));
