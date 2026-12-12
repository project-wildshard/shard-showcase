import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,frontWall} from './rebuilt-block.mjs';
import {linenNorthWorkwall,weaveNorthWorkwall} from './lane-workwalls.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const ray=new T.Raycaster(),V=(...v)=>new T.Vector3(...v),original=[];
base.updateMatrixWorld(true);base.traverse(o=>{if(o.isMesh)original.push(o);});
const floor=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(original,false)[0]?.point.y??null;};
const seats={};
for(const k of ['northwest-house13-end','w290-31-north','w278-25-south-east']){
 const q=poses[k],g=floor(q.eye[0],q.eye[2]);
 assert(g!==null&&Math.abs(q.eye[1]-g-1.7)<.03,[k,g]);seats[k]={...q,ground:g};
}
const t=new T.Matrix4(),frames={};
function check(id,name,build,holes,solid,lotWidth){
 const d=drafter(),g=new T.Group(),r=build(d);
 const counts=d.attach(g);g.updateMatrixWorld(true);
 assert(r.colliderChanged===false&&r.wallDepth>.55&&r.visibleRecess>=.34);
 const box=new T.Box3().setFromObject(g,true),apertures={},tol=.015;
 assert(box.min.x>=-lotWidth/2-tol&&box.max.x<=lotWidth/2+tol&&box.max.z<.32);
 const hits=(x,y,z=1)=>{ray.set(V(x,y,z),V(0,0,-1));ray.far=2;return ray.intersectObject(g,true);};
 for(const [x,y] of holes){
  const h=hits(x,y)[0];
  assert(h&&h.point.z<-.25,[id,x,y,h?.point]);
  apertures[[x,y]]=Number(h.point.z.toFixed(6));
 }
 for(const [x,y] of solid){
  const h=hits(x,y)[0];assert(h&&h.point.z>-.05,[id,x,y,h?.point]);
 }
 let clearanceRays=0;
 for(let x=-lotWidth/2+.05;x<lotWidth/2;x+=.30)for(const y of [.13,.65,1.31,1.70,2.04,2.37]){
  ray.set(V(x,y,.32),V(0,0,1));ray.far=.70;assert.equal(ray.intersectObject(g,true).length,0);clearanceRays++;
 }
 frames[name]={lot:id,receipt:r,bounds:[box.min.toArray(),box.max.toArray()],counts,apertures,clearanceRays};
}
const a=lots[12],b=lots[30],ww=b.x1-b.x0-.88;
check(13,'weaver',d=>weaveNorthWorkwall({d,t,w:a.x1-a.x0-.74,h:a.h}),[[-4.59,1.86],[-4.19,5.72],[3.48,5.91]],[[3.8,1.72],[-2.25,1.94]],a.x1-a.x0);
check(31,'linen',d=>linenNorthWorkwall({d,t,w:ww,h:b.h,
 s:{id:31,wall:'#a6a28c',base:'#818575',oak:'#4c4e41',trim:'#b0aa90',door:'#606052',sets:[4.47,7.15,9.32],bay:4},frontWall}),
 [[-ww*.276-.26,1.60],[ww*.268+.22,1.58]],[[2.05,1.60],[-2.10,1.57]],b.x1-b.x0);
console.log(JSON.stringify({frames,seats,nativeMeshCount:original.length},null,2));
