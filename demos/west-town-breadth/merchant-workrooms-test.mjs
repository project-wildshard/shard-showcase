import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism} from './rebuilt-block.mjs';
import {buildCaravanCountingRoom,buildDyeCourtLoomHall} from './merchant-workrooms.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
base.updateMatrixWorld(true);
const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material,o.visible]);});
const ray=new T.Raycaster();
function create(fn,i,yaw,x){
 const l=lots[i-1],d=drafter();
 const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,i===35?l.z1-.4:(l.z0+l.z1)/2);
 const receipt=fn({d,t,w:(i===35?l.x1-l.x0:l.z1-l.z0)-.8,h:l.h,face:'south',split:3.28,prism});
 const group=new T.Group();const n=d.attach(group);group.updateMatrixWorld(true);
 const volume=new T.Box3().setFromObject(group,true);
 const tris=Object.values(n).reduce((s,v)=>s+v,0);assert(tris>500&&tris<11000,JSON.stringify(n));assert(Math.abs(volume.max.y-l.h)<1e-4);
 assert(volume.min.y>=3.2799);
 return {receipt,t,group,volume,n};
}
const g15=create(buildCaravanCountingRoom,15,-Math.PI/2,lots[14].x0+.4);
const g35=create(buildDyeCourtLoomHall,35,0,(lots[34].x1+lots[34].x0)/2);
let revealRays=0,entryRays=0;
const cast=(G,x,y,z0,z1)=>{
 const s=new T.Vector3(x,y,z0).applyMatrix4(G.t),e=new T.Vector3(x,y,z1).applyMatrix4(G.t);
 ray.set(s,e.sub(s).normalize());ray.far=z0-z1;
 return ray.intersectObject(G.group,true)[0]?.point.clone().applyMatrix4(G.t.clone().invert()).z;
};
for(const x of [-3.18,-2.26,-1.32,-.43,.48,1.36,2.31])for(const y of [5.60,6.26,6.53]){
 const z=cast(g15,x,y,2,-.6);
 assert(z!=null&&z>.315&&z<.52,[x,y,z]);revealRays++;
}
for(const [x,y] of [[-1.57,5.1],[.28,5.16],[2.47,5.21],[3.31,5.05],[-3.57,6.14],[-3.79,7.11]]){
 const z=cast(g35,x,y,2,-.62);
 assert(z!=null&&z<-.17&&z>-.58,[x,y,z]);revealRays++;
}
for(const [g,W] of [[g15,4.83],[g35,4.31]])for(const u of [-.91,-.63,-.18,.33,.78])for(const y of [.56,1.1,1.71,2.23,2.74]){
 assert(cast(g,u*W,y,1.8,-.45)==null,[u,y]);entryRays++;
}
assert(native.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
const seats={};
for(const [key,eye] of Object.entries({
 'mov-frontage':[-94.2,1.7,-45.1],
 'audit-dyehouse-southeast':[-77.31,1.712000000104308,48.01],
 'town-park':[-95.12,1.77,46.55]
})){
 ray.set(new T.Vector3(eye[0],eye[1]-.2,eye[2]),new T.Vector3(0,-1,0));ray.far=2;
 const floor=ray.intersectObjects(native.map(q=>q[0]),false)[0];
 assert(floor&&Math.abs(eye[1]-floor.point.y-1.7)<.105,[key,floor?.point.y]);
 seats[key]={eye,ground:floor.point.y};
}
console.log(JSON.stringify({seats,revealRays,entryRays,nativeMeshes:native.length,triangles:[g15.n,g35.n],countingRoom:g15.receipt,dyeHall:g35.receipt}));
