import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {approachWeight,gateGroundMaterial,resurfaceGateApproaches} from './gate-approach-fabric.mjs';
const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
scene.updateMatrixWorld(true);
const native=[];scene.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material,o.visible]);});
const paint=native.map(q=>q[0]),ray=new T.Raycaster(),point=new T.Vector3(),down=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{ray.set(point.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(paint,false)[0]?.point.y??null;};
const before=native.map(([o])=>o.uuid);
const receipt=resurfaceGateApproaches({scene,floorY});
assert.deepEqual(receipt.proofs.map(x=>x.supports),[255,255]);
assert(native.every(([o,g,,v],i)=>o.geometry===g&&o.visible===v&&o.uuid===before[i]));
assert(native.filter(([o,,m])=>o.material!==m).every(([o])=>/ZIP_.*West_Gate_exterior_approach/.test(o.name)));
assert.equal(receipt.meshCount,1);
assert.equal(receipt.proofs[0].visualTriangles,0);
assert(receipt.proofs[1].visualTriangles>4400&&receipt.proofs[1].maxLift<.068);
const exactCenters=[[-128,0],[-36,60],[-131,3.4],[-39.6,63]];
for(const [x,z] of exactCenters)assert(approachWeight(x,z)>.99);
for(const [x,z] of [[-142.01,0],[-114.99,0],[-128.05,6.39],[-42.39,60],[-38,77.1],[-95.12,46.55],[-36,50.99]])assert.equal(approachWeight(x,z),0);
for(const u of [-6.37,-5.88,-4.6,0,4.6,5.88,6.37]){
 assert(Math.abs(approachWeight(-128,u)-approachWeight(-36+u,60))<1e-9);
}
const unpainted=new T.MeshStandardMaterial({color:'#242420'});
const clone=gateGroundMaterial(unpainted);
assert.notEqual(clone,unpainted);
const chunks={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <roughnessmap_fragment>\n#include <normal_fragment_maps>'};
clone.onBeforeCompile(chunks,null);
assert(chunks.fragmentShader.includes('roughnessFactor=mix')&&chunks.fragmentShader.includes('ggrad=')&&chunks.vertexShader.includes('modelMatrix*vec4'));
const seats={};
for(const [key,eye] of Object.entries({'west-in':[-132,1.7,.8],'range-in':[-36,1.7,64],'town-park':[-95.12,1.77,46.55]})){
 const ground=floorY(eye[0],eye[2]);
 assert(ground!=null&&Math.abs(eye[1]-ground-1.7)<.105,[key,ground]);
 seats[key]={eye,ground};
}
console.log(JSON.stringify({nativeMeshIdentities:native.length,seats,receipt,verifiedDisjoint:7}));
