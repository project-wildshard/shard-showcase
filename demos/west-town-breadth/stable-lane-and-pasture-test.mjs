import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildStableLaneLoft,shapeStablePasture} from './stable-lane-and-pasture.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)),V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster(),src=[];scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true),o.visible]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(src.filter(([, , , b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const loft=buildStableLaneLoft({scene,base,floorY}),over=scene.children.at(-1);
const pasture=shapeStablePasture({scene,base,floorY}),low=scene.children.at(-1);
assert(loft.mounts.length===4&&loft.lowestNewHeadroom>=4.47&&loft.slates===408&&loft.skySlot===4.65);
assert(pasture.banks.length===2);
const views=['stable-in','stable-out','stable-verge','stable-threshold-arch','stable-rear-corner'];
const seats={};
for(const k of views){
 const {eye,aim}=poses[k],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.115,[k,eye,ground]);
 seats[k]={eye,aim,ground};
}
scene.updateMatrixWorld(true);
let overheadRays=0,pastureRays=0;
for(let z=-46.05;z<=-41.94;z+=.21)for(let x=-41.99;x<=-30.01;x+=.252){
 ray.set(V(x,4.47,z),V(0,-1,0));ray.far=4.52;
 assert.equal(ray.intersectObject(over,true).length,0,[x,z]);overheadRays++;
}
for(let s=74;s<=108;s+=.60){
 const x=T.MathUtils.lerp(-36,-38,T.MathUtils.smoothstep(s,71,82));
 for(let dx=-5.8;dx<=5.8;dx+=.46){
  ray.set(V(x+dx,3.2,-s),V(0,-1,0));ray.far=3.23;
  assert.equal(ray.intersectObject(low,true).length,0,[x+dx,s]);pastureRays++;
 }
}
let obeliskSightRays=0;
const jewel=base.getObjectByName('22m_obelisk_source_landmark_3');
assert(jewel?.isMesh);
const jewelBox=new T.Box3().setFromObject(jewel,true);
assert(jewelBox.max.y>21.9&&Math.abs(jewelBox.getCenter(V()).x+34)<.1);
const start=V(...seats['stable-in'].eye);
for(const h of [4.5,7.6,9.1,11.3,15.3,18.3,21.9])for(const x of [-34.25,-34,-33.75]){
 const to=V(x,h,0).sub(start);
 ray.set(start,to.clone().normalize());ray.far=to.length();
 assert.equal(ray.intersectObject(over,true).length,0,[x,h]);obeliskSightRays++;
}
for(const [o,g,m,,visible] of src){
 assert.equal(o.geometry,g);assert.equal(o.visible,visible);assert.deepEqual(o.matrixWorld.elements,m);
}
console.log(JSON.stringify({loft,pasture,seats,overheadRays,pastureRays,obeliskSightRays,originalGeometryUnchanged:true},null,2));
