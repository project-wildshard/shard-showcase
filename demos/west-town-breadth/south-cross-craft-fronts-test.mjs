import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitCornerWorkEdges} from './corner-work-edges.mjs';
import {rebuildSouthCrossReturns} from './south-cross-returns.mjs';
import {joinSouthCrossCraftCourt} from './south-cross-craft-fronts.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:native}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster();
function sceneFor(craftFronts){
 const base=native.clone(true),scene=new T.Group(),nativeMeshes=[];
 scene.add(base);
 scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)nativeMeshes.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
  return ray.intersectObjects(nativeMeshes.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
 };
 const result=rebuildSouthCrossReturns({scene,base,lots,floorY,sawyerNorth:true,tradeEaveBearings:true,southCourtWorkshops:true,sealTrade:true,kilnEastButtresses:true,kilnSouthLoading:true,southCrossWorkingReturns:true,kilnNorthBase:true,craftFronts});
 fitCornerWorkEdges({scene,lots,floorY});
 const source=base.getObjectByName('source_ground_plane_and_added_circulation');
 if(craftFronts){
  source.material=source.material.clone();
  source.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 wm310World;\n'+shader.vertexShader;
   shader.fragmentShader='varying vec3 wm310World;\n'+shader.fragmentShader;
  };
 }
 const court=craftFronts?joinSouthCrossCraftCourt({scene,floorY}):null;
 if(craftFronts){
  const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <metalnessmap_fragment>\n#include <normal_fragment_maps>'};
  source.material.onBeforeCompile(shader,null);
  assert(!shader.vertexShader.includes('sc323World')&&!shader.fragmentShader.includes('sc323World'));
  assert(shader.fragmentShader.includes('vec2 p=wm310World.xz'));
  assert.equal((shader.vertexShader.match(/varying vec3/g)??[]).length,1);
 }
 for(const [o,g,m] of nativeMeshes){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 scene.updateMatrixWorld(true);
 return {scene,result,court,floorY,nativeMeshes};
}
const a=sceneFor(false),b=sceneFor(true);
assert.deepEqual(a.nativeMeshes.map(([o])=>o.visible),b.nativeMeshes.map(([o])=>o.visible));
assert.deepEqual(a.result.originalFootway,b.result.originalFootway);
assert(b.court.samples>=240&&b.court.receivers.length>=2&&b.court.materialOnly&&!b.court.collisionChanged);
const geometry=[];
for(const [i,t] of b.result.lots.entries()){
 const old=a.result.lots[i],face=t.edges.find(v=>v.edge==='north'),{entrance,...held}=face;
 assert.deepEqual(held,old.edges.find(v=>v.edge==='north'));
 assert.deepEqual(t.edges.filter(v=>v.edge!=='north'),old.edges.filter(v=>v.edge!=='north'));
 assert.deepEqual(t.originalBounds,old.originalBounds);
 assert.deepEqual(t.newMeshBounds,old.newMeshBounds);
 assert.equal(entrance.rebuiltLeaves,2);
 const q=b.scene.getObjectByName('South Cross lot '+t.lot+' '+t.form);
 const q0=a.scene.getObjectByName(q.name);
 const [cx,z0]=face.originalFront,shoot=(root,x,y)=>{
  ray.set(V(cx+x,y,z0-1.5),V(0,0,1));ray.far=2.18;
  return ray.intersectObject(root,true)[0];
 };
 const panels=[],unchanged=[];
 for(const x of [-.72,-.49,-.29,.29,.49,.72])for(const y of [.43,.64,1.28]){
  const m=shoot(q,x,y),n=shoot(q0,x,y);
  assert(m&&n&&(m.point.z-z0)>.12&&(m.point.z-z0)<.50,[t.lot,x,y,m?.point.z]);
  panels.push({x,y,depth:m.point.z-z0,before:n.point.z-z0});
 }
 for(const [x,y] of [[0,.057],[-1.052,1.85],[1.052,1.85],[-.80,2.30],[.80,2.30],[-1.35,2.45],[1.39,2.78]]) {
  const m=shoot(q,x,y),n=shoot(q0,x,y);
  assert(m&&n&&Math.abs(m.distance-n.distance)<.00001,[t.lot,x,y,m?.point.z,n?.point.z]);unchanged.push([x,y,m.distance]);
 }
 geometry.push({lot:t.lot,entrance,panels,unchanged});
}
const seats={};
for(const k of ['lot-36-north-east','lot-37-north-west','audit-kilnhouse-northeast','w319-west-gate-outside']){
 const p=poses[k],ground=b.floorY(p.eye[0],p.eye[2]);
 assert(ground!==null&&Math.abs(p.eye[1]-ground-1.7)<.105,[k,ground,p.eye[1]]);
 seats[k]={...p,ground};
}
console.log(JSON.stringify({court:b.court,geometry,cameraSupport:seats,nativeVisualDonorsUnchanged:true},null,2));
