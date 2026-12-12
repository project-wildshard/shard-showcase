import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {poses} from './poses.mjs';
import {rebuildNorthwestLanes} from './northwest-lanes.mjs';
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const original=async()=>{
 const {scene}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 scene.updateMatrixWorld(true);return scene;
};
const native=await original(),ray=new T.Raycaster(),V=(...p)=>new T.Vector3(...p),source=[];
native.traverse(o=>{if(o.isMesh)source.push(o);});
function floorY(x,z){
 ray.set(V(x,.8,z),V(0,-1,0));ray.far=1.1;
 return ray.intersectObjects(source,false)[0]?.point.y??null;
}
async function build(projectingRooms){
 const base=await original(),scene=new T.Group(),saved=[];
 base.traverse(o=>{if(o.isMesh)saved.push([o,o.geometry,o.geometry.index]);});
 const proof=rebuildNorthwestLanes({scene,base,lots,floorY,flintStair:true,workyard:true,receivingHood:true,laneWorkwalls:true,projectingRooms});
 assert(saved.every(([o,g,index])=>o.geometry===g&&g.index===index));
 scene.updateMatrixWorld(true);
 return {scene,proof};
}
const [a,b]=await Promise.all([build(false),build(true)]);
const sum=q=>Object.values(q.proof.triangles).reduce((n,j)=>n+j,0);
const delta=sum(b)-sum(a);
assert(delta>200&&delta<2500,delta);
assert.equal(a.proof.protectedLaneSupports,b.proof.protectedLaneSupports);
assert.deepEqual(a.proof.pavement,b.proof.pavement);
const patches=[];
for(let i=0;i<a.proof.out.length;i++){
 const u=a.proof.out[i],v=b.proof.out[i];
 for(let j=0;j<u.faces.length;j++){
  const p=u.faces[j],q=v.faces[j];
  if(!q.projectedRoom&&!q.stairProjection){assert.deepEqual(p,q);continue;}
  assert.deepEqual(p,Object.fromEntries(Object.entries(q).filter(([k])=>k!=='projectedRoom'&&k!=='stairProjection')));
  patches.push([v.id,q.face,q.projectedRoom??q.stairProjection]);
 }
}
assert.deepEqual(patches.map(([i,f])=>[i,f]),[[10,'south'],[11,'south']]);
let lowRays=0,doorHits=0,roofRays=0;const architectural=[];
for(const [id,face,p] of patches){
 const l=lots[id-1],x=(l.x0+l.x1)/2,z=(l.z0+l.z1)/2;
 const width=(face==="south"?l.x1-l.x0:l.z1-l.z0)-.74;
 const seat=face==='south'?[x,0,l.z1-.37]:[l.x1-.37,0,z];
 const hit=(scene,u,y,start=1.36)=>{
  ray.set(face==='south'?V(seat[0]+u,y,seat[2]+start):V(seat[0]+start,y,seat[2]-u),face==='south'?V(0,0,-1):V(-1,0,0));
  ray.far=1.9;
  return ray.intersectObject(scene,true)[0]?.distance??null;
 };
 for(let u=-width*.5+.10;u<width*.5-.08;u+=.173)for(const y of [.29,.71,1.23,1.66,2.05,2.38,2.61,2.68]){
  assert.equal(hit(a.scene,u,y),hit(b.scene,u,y),[id,u,y].join('/'));lowRays++;
  if(id===10&&Math.abs(u)<.73&&y<2.4)doorHits++;
 }
 const shift=[];
 for(let u=-width*.5+.22;u<width*.5-.18;u+=.312)for(const y of [3.79,5.62,7.87]){
  const q=hit(a.scene,u,y),s=hit(b.scene,u,y);
  if(q!==null&&s!==null)shift.push(q-s);
 }
 const expected=id===10?.60:.24;
 assert(shift.filter(x=>Math.abs(x-p.projection)<.063).length>shift.length*expected,JSON.stringify({id,shift}));
 for(let X=l.x0+.9;X<=l.x1-.9;X+=.65)for(let Z=l.z0+.9;Z<=l.z1-.9;Z+=.65){
  const top=scene=>{ray.set(V(X,22,Z),V(0,-1,0));ray.far=22;return ray.intersectObject(scene,true)[0]?.distance??null;};
  assert.equal(top(a.scene),top(b.scene));roofRays++;
 }
 architectural.push({id,face,representativeRays:shift.length,projection:p.projection,minimumPlayerClearance:p.minimumY??(p.lowerRoomSupport-.26),roofTop:l.h});
}
const seats=Object.fromEntries(['w290-10-south','weak-lanes-11-south','west-lane-house11','w278-25-south-east'].map(k=>{
 const p=poses[k],g=floorY(p.eye[0],p.eye[2]);
 assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.003,JSON.stringify({k,g,p}));
 return [k,{eye:p.eye,ground:g}];
}));
console.log(JSON.stringify({sourceMeshes:source.length,addedTriangles:delta,lowRays,doorHits,roofRays,architectural,seats},null,2));
