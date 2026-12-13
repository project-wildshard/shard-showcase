import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {layRangeCourtStonework,rangeCourtCoord} from './range-court-stonework.mjs';
import {fitRangeGateThroat} from './range-gate-throat.mjs';
import {poses} from './poses.mjs';

globalThis.self=globalThis;
const {buffer,byteOffset,byteLength}=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const gltf=await new GLTFLoader().register(()=>({name:'texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buffer.slice(byteOffset,byteOffset+byteLength),'');
const scene=new T.Scene();scene.add(gltf.scene);scene.updateMatrixWorld(true);
const ray=new T.Raycaster(), down=new T.Vector3(0,-1,0), v=new T.Vector3(), meshes=[];
scene.traverse(o=>{if(o.isMesh)meshes.push(o);});
const ground=(x,z)=>{
 ray.set(v.set(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(meshes,false)[0];
};
const yAt=(x,z)=>ground(x,z)?.point.y??null;
const fingerprint=o=>JSON.stringify([o.matrixWorld.elements,o.geometry.uuid,o.visible,o.geometry.attributes.position.count]);
const fingerprints=meshes.map(fingerprint);
const previous=meshes.map(o=>o.material);
const proof=layRangeCourtStonework({scene,floorY:yAt});
assert.deepEqual(meshes.map(fingerprint),fingerprints);
assert.equal(meshes.filter((o,i)=>o.material!==previous[i]).length,proof.donors.length);
for(const [x,z,y] of [[-43.2,48,0],[-28.7,59,.04],[-36,30,0],[-36,70,.04],[-36,50,4.1],[-130,55,0]])
 assert.equal(rangeCourtCoord(x,z,y).blend,0);
assert(rangeCourtCoord(-36,43,0).square>.98);
assert(rangeCourtCoord(-36,60,0).threshold>.98);
const seats={};
for(const k of (process.argv[2]??'range-in,range-threshold-arch,range-watercourt-gate,range-watercourt-plaza,w319-west-gate-outside').split(',')){
 const {eye,aim,f}=poses[k],h=ground(eye[0],eye[2]);
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,k);
 seats[k]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
const beforeChildren=scene.children.length;
const gate=fitRangeGateThroat({scene,base:gltf.scene,floorY:yAt,tallyGallery:true});
assert.equal(scene.children.length,beforeChildren+2);
assert.equal(gate.tile,0);
const gallery=gate.gallery;
assert(gallery.originalBeamAndLabelsRetained&&!gallery.nativeCollisionChanged);
assert.equal(gallery.windows,14);
assert.equal(gallery.roofLaps,504);
assert(gallery.minimumY>=7.002 && gallery.maximumY<10.6);
assert.deepEqual(meshes.map(fingerprint),fingerprints);
const root=scene.getObjectByName('Range Gate tally gallery');
assert(root);
const above=[],clear=[];
scene.updateMatrixWorld(true);
for(const x of [-5.5,-3.25,0,3.25,5.5])for(const z of [-1.5,1.5]){
 ray.set(v.set(-36+x,6.24,60+z),new T.Vector3(0,0,-Math.sign(z)));ray.far=3;
 assert.equal(ray.intersectObject(root,true).length,0); clear.push([x,z]);
 ray.set(v.set(-36+x,7.33,60+z),new T.Vector3(0,0,-Math.sign(z)));ray.far=3;
 const hit=ray.intersectObject(root,true)[0];
 assert(hit);above.push([x,z,hit.point.z]);
}
console.log(JSON.stringify({proof,seats,gallery,clear,above},null,2));
