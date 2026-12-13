import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,surf,prism,frontWall} from './rebuilt-block.mjs';
import {buildStableParkWorkfloor} from './stable-park-workfloors.mjs';
import {dressSouthBlindTurn,knitNorthBackLane} from './back-lane-works.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
base.updateMatrixWorld(true);
const ray=new T.Raycaster(),V=(...a)=>new T.Vector3(...a),down=V(0,-1,0),native=[];
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(native.filter(([, , , b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
function wall(coachAxleStores){
 const s={id:22,bay:3,wall:'#9fa393',base:'#8d8978',oak:'#514a3e',trim:'#a8a48e',door:'#535447',sets:[4.95,7.88,10.41]};
 const d=drafter(),g=new T.Group(),r=buildStableParkWorkfloor({d,t:new T.Matrix4(),w:12.2,h:12,s,frontWall,prism,coachAxleStores});
 d.attach(g);g.updateMatrixWorld(true);
 return {g,r};
}
const a=wall(false),b=wall(true),{coachStores,...held}=b.r;
assert.deepEqual(held,a.r);
assert.equal(coachStores.storageBays,2);
function depth(g,x,y){
 ray.set(V(x,y,.42),V(0,0,-1));ray.far=2;
 return ray.intersectObject(g,true)[0]?.point.z??null;
}
const original=(x,y)=>{
 const u=depth(a.g,x,y),v=depth(b.g,x,y);
 assert(u===v||(u!==null&&v!==null&&Math.abs(u-v)<1e-6),[x,y,u,v]);
};
let unchangedRays=0;
for(const x of [-1.11,-.85,-.52,-.14,.13,.41,.76,1.01])for(let y=.055;y<2.86;y+=.16){
 original(x,y);unchangedRays++;
}
for(let x=-5.53;x<5.66;x+=.29)for(const y of [3.46,4.24,4.96,5.72,6.91,7.86,9.69,11.41]){
 original(x,y);unchangedRays++;
}
const recess=[];
for(const x of [-4.25,-3.83,-3.02,-2.68,2.29,2.67,3.38,3.96,4.40])for(const y of [1.38,2.10,2.30]){
 const q=depth(b.g,x,y);assert(q!==null&&q<-.155&&q>-.504,[x,y,q]);recess.push([x,y,q]);
}
const scene=new T.Scene(),surface=dressSouthBlindTurn({scene,lots,floorY,drafter,surf});
const north=knitNorthBackLane({scene,lots,floorY,drafter,surf});
scene.updateMatrixWorld(true);
assert(north.setts>175&&north.retainedSupports>1400&&north.maxRise<=.062&&!north.collidersChanged);
assert(surface.supports>450&&surface.stones>=25&&surface.maxVisualRise<=.055&&!surface.collidersChanged);
let surfaceSamples=0;
for(let x=-104.2;x< -98.5;x+=.31)for(let z=34.5;z<35.74;z+=.15){
 ray.set(V(x,.49,z),down);ray.far=1;
 const hit=ray.intersectObject(scene,true)[0];
 if(!hit)continue;
 const original=floorY(x,z); assert(original!==null&&hit.point.y-original<.056);surfaceSamples++;
}
assert(surfaceSamples>54,[surfaceSamples]);
for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
const seats={};
for(const key of ['alley-n-reverse','south-blind-turn','w328-coach-store-approach','w328-south-turn-runnel']){
 const p=poses[key],ground=floorY(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.7)<.11,[key,ground]);seats[key]={...p,ground};
}
console.log(JSON.stringify({coachStores,surface,north,unchangedRays,surfaceSamples,recess,seats,nativeAssetSHA256:createHash('sha256').update(raw).digest('hex'),nativeCollisionChanged:false},null,2));
