import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism} from './rebuilt-block.mjs';
import {buildPotteryFront} from './park-pottery-fronts.mjs';
import {poses} from './poses.mjs';

const V=(...a)=>new T.Vector3(...a),ray=new T.Raycaster();
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
base.updateMatrixWorld(true);
const native=[];
base.traverse(o=>{if(o.isMesh)native.push(o);});
const hit=(objects,p,d,far=3,recursive=false)=>{
 ray.set(p,d);ray.far=far;
 return ray.intersectObjects(objects,recursive)[0]??null;
};
const zAt=(g,x,y)=>hit([g],V(x,y,.43),V(0,0,-1),3,true)?.point.z;
const faceTests={};
for(const [face,w] of [['north',12.2],['east',8.7]]){
 const d=drafter(),g=new T.Group();
 const receipt=buildPotteryFront({d,t:new T.Matrix4(),w,h:7.5,face,prism});
 const triangles=d.attach(g);g.updateMatrixWorld(true);
 const bb=new T.Box3().setFromObject(g);
 assert(bb.min.x>=-w/2-.001&&bb.max.x<=w/2+.001&&bb.min.y>=-.051&&bb.max.y<=(face==='north'?7.501:4.041),JSON.stringify({face,bb}));
 assert(bb.max.z<=receipt.maximumProjection+.002,JSON.stringify({face,maxZ:bb.max.z}));
 const centers=face==='north'?[-3.91,3.91]:[-2.44,2.44];
 let stoneRays=0,backedRays=0,deepest=0,clearanceRays=0;
 for(let x=-w/2+.1;x<w/2;x+=.21)for(const y of [.09,.33,.95,1.43,1.72]){
  assert.equal(hit([g],V(x,y,.194),V(0,0,1),3,true),null);
  clearanceRays++;
 }
 for(const x of centers){
  const jamb=zAt(g,x+(face==='north'?1.37:1.34),1.95),recess=zAt(g,x,1.57);
  assert(jamb>.04&&recess<-.30,{face,x,jamb,recess});
  deepest=Math.max(deepest,jamb-recess);stoneRays++;
  for(const y of [.81,1.08,1.23,1.57,1.68,1.93,2.23,2.49])for(const dl of [-.70,-.37,0,.37,.70]){
   const z=zAt(g,x+dl,y);
   assert(z<-.052&&z> -1.28,JSON.stringify({face,x,dl,y,z}));backedRays++;
  }
 }
 if(face==='north')for(const y of [.24,.73,1.24,1.67,2.18])for(const x of [-.5,-.25,0,.25,.5])assert(zAt(g,x,y)<-.10,{x,y});
 faceTests[face]={receipt,triangles,projection:bb.max.z,stoneRays,backedRays,deepest,clearanceRays};
}
const keys=['park32-north-lane','park32-square-corner','civic32-east-approach','park-30-north-lane','w278-25-south-east'];
const seats=Object.fromEntries(keys.map(k=>{
 const p=poses[k],ground=hit(native,V(p.eye[0],.7,p.eye[2]),V(0,-1,0),1)?.point.y;
 assert(Number.isFinite(ground)&&Math.abs(p.eye[1]-ground-1.7)<.055,JSON.stringify({k,eye:p.eye,ground}));
 return [k,{eye:p.eye,ground}];
}));
console.log(JSON.stringify({faces:faceTests,seats},null,2));
