import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {buildRangeLandingStructures,surfaceRangeLanding} from './range-landing-structures.mjs';
import {rebuildRangeWatercourt} from './range-watercourt.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)),V=(...p)=>new T.Vector3(...p);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster(),src=[];scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
const floorY=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(src.filter(([, , , b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&z<=b.max.z&&b.min.y<=.63).map(([o])=>o),false)[0]?.point.y??null;
};
const seats={};
for(const k of ['range-in','range-threshold-arch','range-new-pump-corner','range-pump-north-square']){
 const {eye,aim}=poses[k],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.15,[k,eye,ground]);
 seats[k]={eye,aim,ground};
}
const pump=rebuildRangeWatercourt({scene,base,lots,floorY,pumpNorth:true,pumpNorthGallery:true}).pumpNorthWalls[0];
assert.equal(pump.lot,34);assert(pump.openings===2&&pump.keptDoor&&pump.canopyProjection<.5);
const gate=buildRangeLandingStructures({scene,base,floorY}),wings=scene.children.at(-1);
const surface=surfaceRangeLanding(scene);
assert(gate.piers.length===4&&gate.piers.every(p=>p.blocks===30&&p.minOffset>6));
scene.updateMatrixWorld(true);
let safe=0;
for(let z=56.7;z<=63.3;z+=.215)for(let x=-41.98;x<=-30.01;x+=.332){
 ray.set(V(x,4.82,z),V(0,-1,0));ray.far=4.85;
 assert(!ray.intersectObject(wings,true).length);
 safe++;
}
for(const [o,g,m] of src){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
console.log(JSON.stringify({gate,pump,surface,seats,clearanceRays:safe,unchangedNativeGeometry:true},null,2));
