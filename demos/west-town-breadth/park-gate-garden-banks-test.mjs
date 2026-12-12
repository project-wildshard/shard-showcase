import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {plantParkGateBanks,surveyed} from './park-gate-garden-banks.mjs';
import {poses} from './poses.mjs';
const b=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'t',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
base.updateMatrixWorld(true);
const native=[];base.traverse(o=>{if(o.isMesh)native.push({o,g:o.geometry,mat:o.material,visible:o.visible});});
const meshes=native.map(x=>x.o);
const V=(...a)=>new T.Vector3(...a),p=V(0,0,0),ray=new T.Raycaster(),down=V(0,-1,0);
function hit(list,x,z,y=.63,far=1,recurse=false){
 ray.set(p.set(x,y,z),down);ray.far=far;return ray.intersectObjects(list,recurse)[0]??null;
}
const floorY=(x,z)=>hit(meshes,x,z)?.point.y??null;
const scene=new T.Group(),receipt=plantParkGateBanks({scene,base,floorY});
assert(native.every(({o,g,mat,visible})=>o.geometry===g&&o.material===mat&&o.visible===visible));
assert(receipt.result.length===3&&receipt.checked>1000&&receipt.minClear>=6.5);
scene.updateMatrixWorld(true);
let inspected=0,minOffset=Infinity,floorSamples=0,occupiedSamples=0,renderLift=0;
scene.traverse(o=>{
 if(!o.isMesh)return;
 const a=o.geometry.attributes.position;
 for(let j=0;j<a.count;j++){
  let x=a.getX(j),y=a.getY(j),z=a.getZ(j);
  assert(Number.isFinite(x+y+z)&&Math.abs(x+95)>6.45&&z>=64.48&&z<=106);
  minOffset=Math.min(minOffset,Math.abs(x+95));inspected++;
  if(j%47===0){
   const gy=floorY(x,z);
   assert(gy!==null&&y-gy>=-.105&&y-gy<1.72,JSON.stringify({name:o.name,x,y,z,gy}));
   renderLift=Math.max(renderLift,y-gy);
  }
 }
});
for(let z=64;z<=105;z+=.41)for(const x of [-101.3,-99.1,-97.9,-96.3,-95,-93.5,-91,-88.7]){
 assert(!hit([scene],x,z,2,3,true),JSON.stringify({x,z}));
 assert(floorY(x,z)!==null);
 floorSamples++;
}
const guards=meshes.filter(o=>/road|route|observation_path|station|threshold|footpath|pad/i.test(o.name));
for(let z=64;z<=105;z+=.41)for(let x=-110.5;x<=-84;x+=.39){
 if(!hit(guards,x,z,.65,.69))continue;
 assert(!hit([scene],x,z,2,3,true),JSON.stringify({x,z}));
 occupiedSamples++;
}
const keys=['park-in','park-out','park-outside-west','park-exterior-onward','w317-park-garden-edge','w314-northwest-curtain-end'];
const seats=Object.fromEntries(keys.map(k=>{
 const a=poses[k],y=floorY(a.eye[0],a.eye[2]);
 assert(y!==null&&Math.abs(a.eye[1]-y-1.7)<.08,JSON.stringify({k,y,p:a}));
 return [k,{eye:a.eye,ground:y}];
}));
console.log(JSON.stringify({receipt,inspected,minOffset,floorSamples,occupiedSamples,renderLift,seats},null,2));
