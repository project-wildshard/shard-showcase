import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildWorkingFrontHoods} from './working-front-hoods.mjs';
import {poses} from './poses.mjs';
import {townWalkStops} from './town-walk.mjs';

globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const scene=new T.Scene(),native=[];scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)native.push([o,new T.Box3().setFromObject(o,true)]);});
const fingerprint=([o])=>[o.geometry.uuid,o.material.uuid,o.visible,o.matrixWorld.elements.slice()];
const before=native.map(fingerprint);
const hoods=buildWorkingFrontHoods({scene,lots});
assert.deepEqual(native.map(fingerprint),before);
assert(hoods.stockRouteKept&&hoods.stockWindowsKept&&!hoods.collidersChanged);
assert(hoods.minimumClearance>2.38);
assert.equal(hoods.sailmaker.anchors,4);
scene.updateMatrixWorld(true);
const root=scene.children.at(-1), ray=new T.Raycaster(),origin=new T.Vector3(),down=new T.Vector3(0,-1,0);
function at(x,y,z,far){
 ray.set(origin.set(x,y,z),down);ray.far=far;
}
const probes=[];
for(const [wall,along,range] of [[-36.4,[-90.45,-80.54],[.94,2.26]],[19.4,[-112.40,-108.18],[-2.38,-.94]]]){
 for(let u=along[0];u<=along[1];u+=.22)for(let w=range[0];w<=range[1];w+=.21){
  at(u,4.15,wall+w,4.3);
  assert.equal(ray.intersectObject(root,true).length,0,[u,wall+w]);
  probes.push([u,wall+w]);
 }
}
const seats={};
for(const key of (process.argv[2]??'yard-workshop-19,lot-28-north-west,range-in').split(',')){
 const {eye,aim,f}=poses[key]??townWalkStops.find(p=>p.key===key);
 const [x,,z]=eye; at(x,.63,z,1);
 const h=ray.intersectObjects(native.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([m])=>m),false)[0];
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,key);
 seats[key]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
console.log(JSON.stringify({hoods,streetClearProbes:probes.length,seats},null,2));
