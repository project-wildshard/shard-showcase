import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateMainStreet} from './main-street.mjs';
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster(),seats={};
const sw={eye:[-99.20660171779821,1.7560000017285347,4.206601717798213],aim:[-88.3,2.66,-6.7],f:67};
function make(mercersRainfronts){
 const base=original.clone(true),scene=new T.Group(),native=[];scene.add(base);scene.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
 const floorY=(x,z)=>{
  ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
  return ray.intersectObjects(native.filter(([, , , b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
 };
 const receipt=renovateMainStreet({scene,base,lots,floorY,leaseSides:true,leaseWest:true,marketUpperFronts:true,
  workshopPockets:true,cornerCuts:true,workingCornerBays:true,streetWorkingFronts:true,mercersRainfronts});
 scene.updateMatrixWorld(true);
 for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
 return {mesh:scene.children.at(-1),receipt,floorY,native:native.length};
}
const a=make(false),b=make(true);
assert.deepEqual(a.receipt.cornerBays,b.receipt.cornerBays);
assert.deepEqual(a.receipt.upperHalls,b.receipt.upperHalls);
assert.deepEqual(a.receipt.edges,b.receipt.edges);
assert.deepEqual(a.receipt.work,b.receipt.work);
const [south,east]=b.receipt.rainfronts;
assert(south.centralEntranceUnchanged&&east.backed&&east.bays===2);
const A=T.Matrix4,S=new A().makeTranslation(-82,0,-6.36),E=new A().makeRotationY(Math.PI/2).setPosition(-75.36,0,-12);
function hit(mesh,x,y,t,z=.90,sz=-1,far=2.2){
 const m=t.clone();m.setPosition(0,0,0);
 ray.set(V(x,y,z).applyMatrix4(t),V(0,0,sz).applyMatrix4(m));ray.far=far;
 return ray.intersectObject(mesh,true)[0]?.distance??null;
}
const depths=[];
for(const x of [-3.57,-3.11,-2.54,.52,1.34,1.76]){
 const h=hit(b.mesh,x,1.62,E);
 assert(h!==null&&h>1.14,[x,h]);depths.push([x,h]);
}
let doorRays=0,clearanceRays=0;
for(const x of [-.64,-.36,-.07,.18,.41,.64])for(const y of [.31,.61,1.22,1.87,2.15]){
 const old=hit(a.mesh,x,y,S),same=hit(b.mesh,x,y,S);
 assert(old!==null&&old===same,[x,y,old,same]);doorRays++;
}
for(let x=-6.45;x<-.94;x+=.19)for(const y of [.14,.52,.92,1.26,1.71,2.22,2.56]){
 // From just outside the old wall, out to the full new roof projection:
 // no new posts or walls below 2.56 m.
 const args=[x,y,S,.29,1,1.10];
 assert.equal(hit(a.mesh,...args),hit(b.mesh,...args),[x,y]);clearanceRays++;
}
for(const [k,q] of [['w275-mercers-east',poses['w275-mercers-east']],['corner-lot-03-south-west',sw],['w278-25-south-east',poses['w278-25-south-east']]]){
 const g=b.floorY(q.eye[0],q.eye[2]);assert(g!==null&&Math.abs(q.eye[1]-g-1.7)<.028,[k,g]);seats[k]={...q,ground:g};
}
console.log(JSON.stringify({east,south,depths,doorRays,clearanceRays,nativeMeshes:b.native,seats},null,2));
