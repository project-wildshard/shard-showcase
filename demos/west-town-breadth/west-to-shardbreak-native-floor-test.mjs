import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestToShardbreakPrologue} from './west-to-shardbreak-prologue.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
// Geometry-only load. Use GLTFLoader's unmodified triangles and transforms.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const buffer=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const source=await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'');
const scene=new T.Scene(),base=source.scene;scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 const q=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
 if(q.max.x>=-132. && q.min.x<=-23 && q.max.z>=-9&&q.min.z<=9&&q.max.y>=-.371&&q.min.y<=.631)floor.push([o,q]);
});
const caster=new T.Raycaster(),down=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{
 caster.set(new T.Vector3(x,.63,z),down);caster.far=1;
 const nearby=floor.filter(([,b])=>x>=b.min.x-.0003&&x<=b.max.x+.0003&&z>=b.min.z-.0003&&z<=b.max.z+.0003);
 return caster.intersectObjects(nearby.map(([o])=>o),false)[0]?.point.y??null;
};
renovateWestArrival({scene,base,floorY});
const gate={receipt:{totalCameraMeters:120.57},shot:f=>({
 eye:[-25.5+f*120.57,floorY(-25.5,.35)+1.73,.35],aim:[12.8,6.2,1.8],fov:63,chapter:'Civic Square'})};
const v=planWestToShardbreakPrologue(scene,floorY,gate);
assert(v.receipt.signedFloorSamples>2200&&v.receipt.signedClearanceRays>13000);
assert.equal(v.receipt.originalWestStart[0],-130.27);
console.log(JSON.stringify(v.receipt,null,2));
