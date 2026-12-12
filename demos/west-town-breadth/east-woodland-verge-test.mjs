import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {terrain} from '../east-gate-verge/terrain.mjs';
import {buildEastWoodlandVerge,easeEastWoodlandRoad} from './east-woodland-verge.mjs';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)),V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster(),src=[];scene.add(base);
const ground=terrain();ground.rotation.y=-Math.PI/2;ground.name='Clipped existing East road terrain';scene.add(ground);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true),o.visible]);});
const finishGround=[ground.geometry,ground.geometry.attributes.position.array.slice(),ground.geometry.index.array.slice()];
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(src.filter(([, , , b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const sample=(x,z)=>{
 ray.set(V(x,11,z),V(0,-1,0));ray.far=14;
 return ray.intersectObject(ground,false)[0]?.point.y??null;
};
const grove=buildEastWoodlandVerge({scene,sample}),root=scene.children.at(-1),road=easeEastWoodlandRoad(scene);
assert.equal(grove.trunks.length,4);
assert(grove.trunks.every(t=>t.leafCount>=1450));
assert(grove.bands.length===2&&grove.bands.every(q=>q.minOffset>=6.30));
assert(road.found.length>=4);
const seats={};
for(const k of ['east-join','east-threshold-arch','east-near-return','east-road-onward','east-in']){
 const {eye,aim}=poses[k],y=eye[0]>3?sample(eye[0],eye[2]):floorY(eye[0],eye[2]);
 assert(y!==null&&Math.abs(eye[1]-y-1.7)<.15,[k,eye,y]);
 seats[k]={eye,aim,ground:y};
}
scene.updateMatrixWorld(true);
let clearRays=0;
for(let x=13.8;x<=55;x+=.58)for(let z=-6.25;z<=6.25;z+=.39){
 ray.set(V(x,9.41,z),V(0,-1,0));ray.far=9.61;
 assert.equal(ray.intersectObject(root,true).length,0,[x,z]);clearRays++;
}
for(const [o,g,m,,visible] of src){assert.equal(o.geometry,g);assert.equal(o.visible,visible);assert.deepEqual(o.matrixWorld.elements,m);}
assert.equal(ground.geometry,finishGround[0]);
assert.deepEqual(ground.geometry.attributes.position.array,finishGround[1]);
assert.deepEqual(ground.geometry.index.array,finishGround[2]);
console.log(JSON.stringify({grove,road,seats,clearRays,originalGeometryUnchanged:true},null,2));
