import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {buildExchangeWeighRoom} from './park-trade-rooms.mjs';
import {layWaterworksApron} from './exchange-records-water-apron.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
base.updateMatrixWorld(true);
const ray=new T.Raycaster(),V=(...q)=>new T.Vector3(...q),down=V(0,-1,0),meshes=[];
base.traverse(o=>{if(o.isMesh)meshes.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(meshes.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
function wall(exchangeRecords){
 const d=drafter(),g=new T.Group();
 const r=buildExchangeWeighRoom({d,t:new T.Matrix4(),w:10.2,h:7.5,s:{id:33,wall:'#a8a393'},prism,surf,exchangeRecords});
 d.attach(g);g.updateMatrixWorld(true);
 return {r,g};
}
const a=wall(false),b=wall(true);
const {records,...held}=b.r;
assert.deepEqual(held,a.r);
assert(records.largerBaySpans.length===2&&records.recess>=.55);
const front=(root,x,y)=>{
 ray.set(V(x,y,.35),V(0,0,-1));ray.far=2;
 return ray.intersectObject(root,true)[0]?.point.z??null;
};
let lowerRays=0;
for(let x=-4.9;x<4.9;x+=.23)for(const y of [.08,.31,.89,1.66,2.22,2.95,3.31,3.76]){
 const A=front(a.g,x,y),B=front(b.g,x,y);assert(A===B||(A!==null&&B!==null&&Math.abs(A-B)<1e-6),[x,y,A,B]);
 lowerRays++;
}
const recess=[];
for(const [x,y] of [[-3.72,4.91],[-2.88,5.34],[-2.33,5.40],[-1.58,5.46],[1.49,5.40],[2.09,4.68],[2.83,5.43],[3.55,5.57]]){
 const z=front(b.g,x,y);assert(z!==null&&z<-.209&&z>-.601,[x,y,z]);recess.push([x,y,z]);
}
const scene=new T.Scene();
const apron=layWaterworksApron({scene,lots,floorY,drafter,surf});
scene.updateMatrixWorld(true);
assert(apron.stones>=39&&apron.maxVisualRise<=.055&&apron.grateSlots===11&&!apron.collisionChanged);
let vertices=0;
scene.traverse(o=>{
 if(!o.isMesh)return;
 const xyz=o.geometry.attributes.position;
 for(let i=0;i<xyz.count;i++){
  const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i),old=floorY(x,z);
  assert(x> -51.14&&x< -42.76&&z>34.52&&z<36.36&&old!==null&&y-old<.055,[x,y,z,old]);vertices++;
 }
});
const seats={};
for(const k of ['ward-33-south-west','audit-33-west','street-lot-38-north','w319-west-gate-outside','w327-waterworks-door-apron']){
 const p=poses[k],y=floorY(p.eye[0],p.eye[2]);
 assert(y!==null&&Math.abs(p.eye[1]-y-1.7)<.12,[k,y]);seats[k]={...p,ground:y};
}
for(const [o,g,m] of meshes){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
console.log(JSON.stringify({records,apron,lowerRays,recess,vertices,seats,nativeAssetSHA256:createHash('sha256').update(raw).digest('hex'),nativeCollisionChanged:false},null,2));
