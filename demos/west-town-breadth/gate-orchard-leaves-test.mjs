import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildGateFoothillFolds} from './gate-foothill-folds.mjs';
import {buildGateRoadReaches} from './gate-road-reaches.mjs';
import {plantParkGateBanks} from './park-gate-garden-banks.mjs';
import {buildGateHorizonGroves} from './gate-horizon-groves.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster(),v=V(),down=V(0,-1,0),scene=new T.Scene();
scene.add(base);scene.updateMatrixWorld(true);
const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,new T.Box3().setFromObject(o,true)]);});
const ground=(x,z)=>{
 ray.set(v.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(native.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0];
};
const floorY=(x,z)=>ground(x,z)?.point.y??null;
buildGateFoothillFolds({scene,base,floorY});
buildGateRoadReaches({scene,base,floorY});
plantParkGateBanks({scene,base,floorY});
const fingerprint=([o])=>[o.geometry.uuid,o.visible,o.material.uuid,o.matrixWorld.elements.slice()];
const before=native.map(fingerprint);
const legacy=buildGateHorizonGroves({scene,base,floorY});
const legacyGrove=scene.children.at(-1);
scene.remove(legacyGrove);
const proof=buildGateHorizonGroves({scene,base,floorY,roundedPark:true});
assert.deepEqual(legacy.result.map(q=>q.planted),proof.result.map(q=>q.planted));
assert(proof.roundedPark.leafCount>12000&&proof.roundedPark.maxBladeLength<=.32);
assert.deepEqual(native.map(fingerprint),before);
assert(proof.renderOnly&&!proof.collidersChanged);
assert(proof.result.every(q=>q.planted.length>=5&&q.clearMin>=6.88));
scene.updateMatrixWorld(true);
const root=scene.children.at(-1);let routeChecks=0;
for(const [zone,start,end] of [['West',155,210],['Park',74,120]]){
 for(let a=start;a<=end;a+=1.2)for(let b=-6.45;b<=6.45;b+=.63){
  const [x,z]=zone==='West'?[-a,b]:[-95+b,a];
  ray.set(v.set(x,12,z),down);ray.far=12.2;
  assert.equal(ray.intersectObject(root,true).length,0,[zone,x,z]);routeChecks++;
 }
}
const seats={};
for(const k of (process.argv[2]??'park-out,park-exterior-onward,west-exterior-onward,range-in').split(',')){
 const {eye,aim,f}=poses[k],h=ground(eye[0],eye[2]);
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,k);
 seats[k]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
console.log(JSON.stringify({proof,routeChecks,seats},null,2));
