import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
async function probe(path){
 const data=readFileSync(path);
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
 scene.updateMatrixWorld(true);
 const mesh=[];
 let targets=0;
 scene.traverse(o=>{
  if(o.morphTargetDictionary?.MantleDrag!==undefined)targets++;
  if(o.isMesh&&o.name.startsWith('Broken_run_of_blanket_stitches'))mesh.push(o);
 });
 const point=new T.Vector3();
 function signature(weight){
  const tris=[],mats=new Set();
  for(const part of mesh){
   part.morphTargetInfluences[part.morphTargetDictionary.MantleDrag]=weight;
   const index=part.geometry.index;
   const n=index?.count??part.geometry.attributes.position.count;
   mats.add(part.material.name);
   for(let i=0;i<n;i+=3){
    const vs=[];
    for(let j=0;j<3;j++){
     part.getVertexPosition(index?index.getX(i+j):i+j,point).applyMatrix4(part.matrixWorld);
     vs.push(point.toArray().map(a=>Math.round(a*1e5)).join(','));
    }
    tris.push(vs.sort().join('/'));
   }
  }
  return {triangles:tris.length,materials:[...mats].sort(),
   geometricSignature:createHash('sha256').update(tris.sort().join(';')).digest('hex')};
 }
 return {stitchDrawParts:mesh.length,morphMeshes:targets,rests:signature(0),lifted:signature(1)};
}
const before=await probe(process.argv[2]),after=await probe(process.argv[3]);
assert.equal(before.stitchDrawParts,37);assert.equal(after.stitchDrawParts,1);
assert.equal(before.morphMeshes,39);assert.equal(after.morphMeshes,3);
assert.deepEqual(before.rests,after.rests);
assert.deepEqual(before.lifted,after.lifted);
console.log(JSON.stringify({before,after},null,2));
