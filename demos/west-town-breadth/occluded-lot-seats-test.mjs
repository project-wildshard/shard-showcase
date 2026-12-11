import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {recoverOccludedLotSeats} from './occluded-lot-seats.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const floors=[],ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),from=new T.Vector3();
base.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)floors.push([o,new T.Box3().setFromObject(o,true)]);});
const floorY=(x,z)=>{
 ray.set(from.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(floors.filter(([,b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&z<=b.max.z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const seats=recoverOccludedLotSeats({base,lots,floorY});
assert.equal(seats.length,24);
for(const {pose} of seats){
 if(!pose)continue;
 assert(pose.supportOffsets===4&&pose.f<=88);
 assert(Math.abs(pose.eye[1]-floorY(pose.eye[0],pose.eye[2])-1.7)<.002);
 assert(pose.matchedByFace.every(x=>x.lower>=2&&x.upper>=2));
}
assert(seats.filter(x=>x.pose).length>=2);
console.log(JSON.stringify(seats,null,2));
