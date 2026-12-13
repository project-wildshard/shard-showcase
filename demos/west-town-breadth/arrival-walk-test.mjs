import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {arrivalStart,arrivalSurface} from './arrival-walk.mjs';
import {watercourtStep,canUseSluice} from './watercourt-walk.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'tex',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
scene.updateMatrixWorld(true);
const pool=[];
scene.traverse(o=>{if(o.isMesh){const b=new T.Box3().setFromObject(o,true);
 if(b.min.y<=.64&&b.max.y>-.28&&b.max.x> -133&&b.min.x<-33&&b.max.z> -3&&b.min.z<60)pool.push([o,b]);}});
const r=new T.Raycaster(),d=new T.Vector3(0,-1,0),p=new T.Vector3();
const floor=(x,z)=>{r.set(p.set(x,.63,z),d);r.far=.93;
 return r.intersectObjects(pool.filter(([,b])=>x>b.min.x-1e-5&&x<b.max.x+1e-5&&z>b.min.z-1e-5&&z<b.max.z+1e-5).map(([o])=>o),false)[0]?.point.y??null;};
const playerPath=[[-37.23,.21],[-37.23,11.1],[-36.95,34.02],[-41.63,34.02],[-41.63,25.92],[-44.96,25.92],[-44.96,28.56]];
let pos={...arrivalStart,y:floor(arrivalStart.x,arrivalStart.z)},meters=0;
const actual=[];
for(const [x,z] of playerPath){
 const yaw=Math.atan2(x-pos.x,z-pos.z),length=Math.hypot(x-pos.x,z-pos.z),a={...pos,yaw};
 const ticks=Math.ceil(length/(2.74*.031));
 for(let i=0;i<ticks;i++)pos=watercourtStep({...i?pos:a,yaw},{forward:true},length/ticks/2.74,floor,true,true);
 assert(Math.hypot(pos.x-x,pos.z-z)<.13,JSON.stringify({x,z,pos}));
 actual.push([pos.x,pos.y,pos.z].map(x=>+x.toFixed(3)));meters+=length;
}
assert(canUseSluice(pos,true));
assert(arrivalSurface(-34,.5,floor)===null);
assert(arrivalSurface(-81,3.16,floor)===null);
assert(arrivalSurface(-106,.89,floor)!==null);
const prev=pos;let turned=watercourtStep(prev,{turn:1},.05,floor,true,true);assert(turned.yaw!==prev.yaw&&turned.x===prev.x);
console.log(JSON.stringify({meters:meters.toFixed(2),actual,endsAtWorkingSluice:canUseSluice(pos,true),usesOriginalFloor:true}));
