import assert from 'node:assert/strict';
import * as T from 'three';
import {buildSluiceTerrace} from './sluice-terrace.mjs';

const terrace=buildSluiceTerrace(),vertex=new T.Vector3();
terrace.updateMatrixWorld(true);
let floorEdge=-Infinity,triangles=0;
const casts=[];
for(const o of terrace.children){
 const p=o.geometry.attributes.position;
 triangles+=p.count/3;
 if(o.castShadow)casts.push(o.name);
 for(let i=0;i<p.count;i++){
  vertex.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
  if(vertex.y<2.25)floorEdge=Math.max(floorEdge,vertex.z);
 }
}
assert(floorEdge<=-3.0);
assert(terrace.userData.terrace.bounds[0][0]>7.9);
assert(triangles<38_000);
assert.deepEqual(casts,['Sluice terrace crown']);
console.log(JSON.stringify({below225cmZMax:floorEdge,triangles,shadowBatches:casts,layout:terrace.userData.terrace},null,2));
