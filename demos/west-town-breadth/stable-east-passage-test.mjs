import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildStableEastPassage} from './stable-east-passage.mjs';
import {poses} from './poses.mjs';
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const scene=new T.Group();scene.add(base);scene.updateMatrixWorld(true);
const native=[];
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),o.visible,new T.Box3().setFromObject(o,true)]);});
const nativeMeshes=native.map(([o])=>o),ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p);
function hit(objects,pos,dir,far,n=0){
 ray.set(V(...pos),dir);ray.far=far;ray.near=n;
 return ray.intersectObjects(objects,false)[0]??null;
}
const eastViews=['stable-east-cut','stable-east-north','stable-east-south'];
const seats={};
for(const k of [...eastViews,'stable-rear-corner','w278-25-south-east']){
 const p=poses[k],at=V(...p.eye),aim=V(...p.aim);
 const sample=native.filter(([, , , ,b])=>b.min.x<=at.x&&b.max.x>=at.x&&b.min.z<=at.z&&b.max.z>=at.z&&b.min.y<.74).map(([o])=>o);
 const g=hit(sample,[at.x,.74,at.z],V(0,-1,0),1.04)?.point.y;
 assert(g!=null&&Math.abs(at.y-g-1.7)<.078,[p,g]);
 const sight=hit(nativeMeshes,p.eye,aim.clone().sub(at).normalize(),at.distanceTo(aim)+.15)?.object.name;
 if(eastViews.includes(k))assert(sight?.startsWith('Stable_'),[k,sight]);
 seats[k]={...p,ground:g,originalSightline:sight};
}
const floor=base.getObjectByName('source_ground_plane_and_added_circulation'),old=floor.material;
let priorHook=0;old.onBeforeCompile=()=>{priorHook++;};
const proof=buildStableEastPassage({scene,base});scene.updateMatrixWorld(true);
assert.notEqual(floor.material,old);
const probe={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <alphamap_fragment>'};
floor.material.onBeforeCompile(probe);
assert.equal(priorHook,1);
assert(probe.vertexShader.includes('e308World')&&probe.fragmentShader.includes('e308Mask'));
assert(floor.material.customProgramCacheKey().endsWith('|stable-east-pass-v1'));
assert.deepEqual(proof.ground.bounds,[-10.13,-55.88,-7.5,-37.18]);
const hidden=[];
for(const [o,g,m,visible] of native){
 assert.equal(o.geometry,g);
 assert.deepEqual(o.matrixWorld.elements,m);
 if(o.visible!==visible){assert(!o.visible);hidden.push(o.name);}
}
assert.deepEqual(hidden.slice().sort(),proof.donors.slice().sort());
assert.equal(proof.cornerCourses,5);
assert.equal(proof.archBlocks,39);
assert(proof.courses>=194&&proof.boards>=60&&proof.slats>=24);
const east=scene.children.find(o=>o.name.startsWith('Stable east cut'));
const corner=scene.children.find(o=>o.name==='Stable southwest bonded footing');
assert(east&&corner);
const meshes=[...east.children,...corner.children];
const eastBounds=new T.Box3().setFromObject(east,true),cornerBounds=new T.Box3().setFromObject(corner,true);
assert(eastBounds.max.x<=-9.96&&eastBounds.max.y<5.27&&eastBounds.min.y>=0);
assert(cornerBounds.min.x>=-28.17&&cornerBounds.max.z<=-37.72&&cornerBounds.max.y<.94);
let passageRays=0,footingClear=0,breathingRays=0,cornerRays=0;
for(let z=-58.1;z< -35.4;z+=.115)for(const x of [-9.85,-9.68,-9.39,-9.05,-8.7,-8.35]){
 assert.equal(hit(meshes,[x,.05,z],V(0,1,0),2.56),null,[x,z]);
 passageRays++;
}
for(let x=-31.51;x<-28.25;x+=.072)for(let z=-40.6;z< -35.46;z+=.088){
 assert.equal(hit(meshes,[x,.038,z],V(0,1,0),2.3),null);
 footingClear++;
}
for(const [i,q] of proof.vents.entries()){
 for(const u of [-.28,-.15,.09,.17,.29])for(const f of [.31,.47,.64,.77]){
  const Z=-46.4-q.u-u*q.w,Y=q.b+f*(q.s-q.b),h=hit(east.children,[-9.63,Y,Z],V(-1,0,0),1.32);
  assert(h&&h.point.x<-10.24,[i,u,f,h?.point.toArray()]);
  breathingRays++;
 }
}
for(const Y of [.12,.29,.45,.64,.78])for(const [at,n] of [[[-27.88,Y,-37.54],[0,0,-1]],[[-28.43,Y,-37.86],[1,0,0]]]){
 assert(hit(corner.children,at,V(...n),.42),[at,n]);cornerRays++;
}
console.log(JSON.stringify({proof,seats,eastBounds:[eastBounds.min.toArray(),eastBounds.max.toArray()],cornerBounds:[cornerBounds.min.toArray(),cornerBounds.max.toArray()],nativeMeshes:native.length,passageRays,footingClear,breathingRays,cornerRays},null,2));
