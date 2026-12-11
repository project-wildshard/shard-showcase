import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildParkGate} from './rebuilt-block.mjs';
import {rebuildRangeYardHouse} from './range-yard-house.mjs';
import {poses} from './poses.mjs';

const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
base.updateMatrixWorld(true);
const source=[];base.traverse(o=>{if(o.isMesh)source.push([o,new T.Box3().setFromObject(o,true),o.geometry]);});
const ray=new T.Raycaster(),origin=new T.Vector3(),dir=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{
 ray.set(origin.set(x,.63,z),dir);ray.far=1;
 return ray.intersectObjects(source.filter(([,b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&z<=b.max.z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const scene=new T.Scene(),seats={};
for(const [key,{eye,aim,f}] of Object.entries(poses).filter(([k])=>k.startsWith('w291-'))){
 const off=[[0,0],[-.22,0],[.22,0],[0,-.22],[0,.22]];
 const samples=off.map(([a,b])=>floorY(eye[0]+a,eye[2]+b));
 assert(samples.every(y=>y!==null&&Math.abs(y-samples[0])<.11),[key,samples]);
 assert(Math.abs(samples[0]+1.7-eye[1])<.002,key);
 seats[key]={eye,aim,f,floor:samples[0],nearbySupport:samples};
}
assert.equal(Object.keys(seats).length,4);
const flags={fittedRoofs:true,tradeBase:true,parkLaneHouses:true,civicTrading:true,stableParkWorkfloors:true,wardCivicMasses:true,parkHallVaults:true,rangeParkWorkends:true};
const hall=rebuildParkGate({scene,base,lots,floorY,...flags});
const yard=rebuildRangeYardHouse({scene,base,lots,floorY,rangeParkWorkends:true});
const north=hall.workfloorReceipts.find(q=>q.lot===39&&q.face==='north').northWorkbase;
const east=yard.faces.find(q=>q.face==='east'),west=yard.faces.find(q=>q.face==='west').loadingRoof;
assert.equal(north.recessedWorkShutters,2);
assert.equal(north.retainsCentralDoor,true);
assert.equal(east.recessedVentCount,2);
assert(west.projection<.48&&west.bearingBrackets===4);
assert(source.every(([o,,g])=>o.geometry===g));
function reveal(id,face,test){
 const l=lots[id-1], west=face==='west',east=face==='east', north=face==='north';
 const X=east?l.x1-.48:west?l.x0+.48:(l.x0+l.x1)*.5;
 const Z=north?l.z0+.4:(l.z0+l.z1)*.5;
 const m=new T.Matrix4().makeRotationY(north?Math.PI:east?Math.PI/2:-Math.PI/2).setPosition(X,0,Z);
 const out=new T.Vector3(0,0,-1).transformDirection(m);
 const q=new T.Raycaster(),hits=[];
 for(const [x,y,min,max] of test){
  const o=new T.Vector3(x,y,.42).applyMatrix4(m);q.set(o,out);q.far=1.5;
  const hit=q.intersectObject(scene,true)[0];assert(hit,[id,face,x,y]);
  const z=.42-hit.distance;assert(z>=min&&z<=max,[id,face,x,y,z,min,max]);hits.push(Number(z.toFixed(4)));
 }
 return hits;
}
const depths={
 north:reveal(39,'north',[[ -4.39,1.6,-.30,-.12],[4.17,1.61,-.30,-.12],[.03,1.08,-.25,-.07],[-2,1.42,-.09,.15]]),
 east:reveal(44,'east',[[-2,1.74,-.31,-.13],[1.51,1.74,-.31,-.13],[-3.73,1.7,-.03,.11]])
};
console.log(JSON.stringify({north,east,west,depths,seats,nativeGeometryUnchanged:true},null,2));
