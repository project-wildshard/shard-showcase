import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitEastYardEaves} from './east-yard-eaves.mjs';
import {fitEastShoulderDrains} from './east-shoulder-drains.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const b=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const gltf=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const scene=new T.Scene();scene.add(gltf.scene);scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),v=new T.Vector3(),solids=[];
gltf.scene.traverse(o=>{if(o.isMesh)solids.push(o);});
const ground=(x,z)=>{
 ray.set(v.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(solids,false)[0];
};
const stamp=o=>JSON.stringify([o.geometry.uuid,o.visible,o.matrixWorld.elements,o.material.uuid]);
const before=solids.map(stamp);
const w=fitEastYardEaves({scene,base:gltf.scene,floorY:(x,z)=>ground(x,z)?.point.y??null});
assert.deepEqual(before,solids.map(stamp));
assert.deepEqual(w.records.map(x=>x.lot),[26,26,42]);
assert.equal(w.records.reduce((n,x)=>n+x.sockets.length,0),45);
assert.equal(w.records.reduce((n,x)=>n+x.pave.length,0),162);
assert(w.minimumNewY>=2.94&&w.minimumZOffset>=19.05&&!w.nativeCollisionChanged);
const root=scene.getObjectByName('East shoulder shaded yard eaves');
scene.updateMatrixWorld(true);
assert(root);
const soffit=[];
for(const [z,xs] of [[-19.65,[-28.02,-25.03,-22.27,-18.01,-15.02,-13.7]],[19.58,[-27.11,-24.77,-21.86,-19.17,-15.91,-13.57]]]){
 for(const x of xs){
  ray.set(v.set(x,2.80,z),new T.Vector3(0,1,0));ray.far=2.0;
  const hits=ray.intersectObject(root,true);
  const wood=hits.find(q=>q.object.name==='Rebuilt block oak');
  assert(wood&&wood.point.y>3.25&&wood.point.y<4.4,[x,z,hits.length]);
  soffit.push([x,z,wood.point.y]);
 }
}
const drain=fitEastShoulderDrains({scene,base:gltf.scene,floorY:(x,z)=>ground(x,z)?.point.y??null});
assert.deepEqual(before,solids.map(stamp));
assert.deepEqual(drain.rows.map(q=>q.slottedDrains),[1,2]);
assert(drain.rows.every(q=>q.backingHits>=60&&q.groundHits===128&&q.maximumProjection<.29&&q.maxPave<.025));
assert(drain.wallClosed&&!drain.nativeCollisionChanged);
const seats={};
for(const k of (process.argv[2]??'east-backwalk-north,east-backwalk-south,w319-west-gate-outside').split(',')){
 const {eye,aim,f}=poses[k],h=ground(eye[0],eye[2]);
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,k);
 seats[k]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
console.log(JSON.stringify({scene:w,soffit,drain,seats},null,2));
