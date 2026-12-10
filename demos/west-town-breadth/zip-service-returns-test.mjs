import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildZipServiceReturn} from './zip-service-returns.mjs';
import {drafter,prism} from './rebuilt-block.mjs';
import {poses} from './poses.mjs';

const v=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(v.buffer.slice(v.byteOffset,v.byteOffset+v.byteLength),'');
base.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),support=(x,z)=>{
 ray.set(new T.Vector3(x,.63,z),down);ray.far=1;
 return ray.intersectObject(base,true)[0]?.point.y??null;
};
const cameraSupport={};
for(const key of ['west-zip-rear','west-zip-alley','west-zip-street']){
 const p=poses[key],ground=support(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.70)<.105,[key,ground,p.eye[1]]);
 cameraSupport[key]={...p,ground};
}
const example=[
 {edge:'north',w:17.99,low:[{x:-2.7,foot:.25,width:3.78,height:3.06,door:true},{x:4.78,foot:1.3,width:1.78,height:1.34}]},
 {edge:'east',w:18.94,low:[{x:3.1,foot:.22,width:1.44,height:2.43,door:true},{x:-4.46,foot:2.28,width:1.10,height:1.27}]},
];
const test=[];
for(const input of example){
 const d=drafter(),root=new T.Group();
 const q=buildZipServiceReturn({...input,d,t:new T.Matrix4(),prism});
 const triangles=d.attach(root);
 root.updateMatrixWorld(true);
 const e=new T.Box3().setFromObject(root,true);
 assert(e.min.x>=-input.w/2&&e.max.x<=input.w/2&&e.max.z<=q.maximumProjection+.001);
 assert(e.max.y<=3.84&&e.min.y>=0);
 assert(q.courses>50&&q.piers>=3&&q.originalOpenings.length===2,JSON.stringify(q));
 assert(input.edge==='north'?q.boards>50:q.boards===0);
 let clear=0,relief=0;
 for(const {a,b,y,h} of q.originalOpenings)for(const fx of [.04,.2,.5,.8,.96])for(const fy of [.04,.16,.4,.62,.81,.96]){
   ray.set(new T.Vector3(T.MathUtils.lerp(a,b,fx),T.MathUtils.lerp(y,h,fy),.5),new T.Vector3(0,0,-1));ray.far=.55;
   assert(!ray.intersectObject(root,true).length,JSON.stringify([q.edge,fx,fy]));
   clear++;
 }
 for(const x of [-8.7,-7.1,-6.4,-5.61,-.6,1.17,6.2,7.55])for(const y of [.366,.723,.987,1.432,1.97]){
   ray.set(new T.Vector3(x,y,.44),new T.Vector3(0,0,-1));ray.far=.43;
   if(ray.intersectObject(root,true).length)relief++;
 }
 assert(relief>=25);
 test.push({...q,triangles,clearOpeningRays:clear,reliefRays:relief,actualExtents:[e.min.toArray(),e.max.toArray()]});
}
console.log(JSON.stringify({cameraSupport,test},null,2));
