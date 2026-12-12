import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,frontWall,prism,surf} from './rebuilt-block.mjs';
import {buildExchangeWeighRoom} from './park-trade-rooms.mjs';
import {parkNorthWorkroom} from './park-north-workrooms.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const ray=new T.Raycaster(),V=(...a)=>new T.Vector3(...a),native=[];
base.updateMatrixWorld(true);base.traverse(o=>{if(o.isMesh)native.push(o);});
const floor=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(native,false)[0]?.point.y??null;};
const seats={};
for(const k of ['lot-28-north-west','audit-33-west','w278-25-south-east']){
 const q=poses[k],g=floor(q.eye[0],q.eye[2]);assert(g!==null&&Math.abs(q.eye[1]-g-1.7)<.035,[k,q.eye,g]);seats[k]={...q,ground:g};
}
const frames={},t=new T.Matrix4();
function test({id,w,h,build,holes,walls,outside}){
 const d=drafter(),g=new T.Group(),receipt=build(d);
 const tris=d.attach(g);g.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(g,true);
 assert(box.min.x>=-w/2-.025&&box.max.x<=w/2+.025&&box.min.y>=-.01&&box.max.y<=h+.025&&box.max.z<outside,JSON.stringify([id,box.min.toArray(),box.max.toArray()]));
 const hit=(x,y)=>{
  ray.set(V(x,y,.60),V(0,0,-1));ray.far=2.25;return ray.intersectObject(g,true)[0]?.point.z??NaN;
 };
 const through=holes.map(([x,y,threshold])=>{const z=hit(x,y);assert(z<threshold,[id,x,y,z]);return [x,y,Number(z.toFixed(6))];});
 for(const [x,y] of walls){const z=hit(x,y);assert(z>-.060,[id,x,y,z]);}
 let clearance=0;
 for(let x=-w/2+.03;x<w/2;x+=.25)for(const y of [.15,.54,1.12,1.70,2.18,2.52]){
  ray.set(V(x,y,outside),V(0,0,1));ray.far=.70;assert.equal(ray.intersectObject(g,true).length,0);clearance++;
 }
 let backedViewRays=0;
 if(id===33)for(const eye of [V(0,1.77,6.40),V(-2.7,1.77,2.25),V(2.5,1.77,2.30)])
  for(let x=-2.28;x<=2.29;x+=.16){
   const crown=2.53+1.18*Math.sqrt(1-((x-.04)/2.58)**2);
   for(const y of [crown-.29,crown-.16,crown-.044]){
    const dir=V(x,y,0).sub(eye);ray.set(eye,dir.clone().normalize());ray.far=dir.length()+2.7;
    assert(ray.intersectObject(g,true).length>0,[eye.toArray(),x,y]);backedViewRays++;
   }
  }
 frames[id]={receipt,tris,through,clearance,backedViewRays,bounds:[box.min.toArray(),box.max.toArray()]};
}
const a=lots[27],b=lots[32],h=a.h,w=a.x1-a.x0-.80;
test({id:28,w,h,outside:.36,build:d=>parkNorthWorkroom({d,t,w,h,frontWall,prism,surf,dyeParcelWindowOn:true,
 s:{id:28,wall:'#ae9b80',base:'#8e8272',oak:'#494940',trim:'#9b9380',door:'#575848',sets:[4.12,6.62],bay:3}}),
 holes:[[3.44,1.82,-.19],[4.62,1.82,-.19]],walls:[[2.22,1.68],[-3.64,2.00]]});
test({id:33,w:b.z1-b.z0-.80,h:b.h,outside:.30,build:d=>buildExchangeWeighRoom({d,t,w:b.z1-b.z0-.80,h:b.h,s:{id:33,wall:'#a8a393'},prism,surf}),
 holes:[[-1.60,1.65,-1.35],[1.71,1.66,-1.35],[.17,3.39,-1.35]],walls:[[-3.27,1.64],[3.28,2.12]]});
console.log(JSON.stringify({frames,seats,nativeMeshes:native.length},null,2));
