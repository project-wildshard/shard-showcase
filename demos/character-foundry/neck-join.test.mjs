import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {matchNeckBoundary,joinNeck} from './neck-join.mjs';

function asset(name,scale,dy){
 const data=readFileSync(new URL('assets/'+name,import.meta.url));
 const count=data.readUInt32LE(4),indexCount=data.readUInt32LE(8);
 return [Float32Array.from({length:count*3},(_,i)=>data.readInt16LE(12+2*i)*scale+(i%3===1?dy:0)),
  Uint16Array.from({length:indexCount},(_,i)=>data.readUInt16LE(12+6*count+2*i))];
}
function geo(position,index){
 const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(position,3)).setIndex(new T.BufferAttribute(index,1));
 g.computeVertexNormals();return g;
}

test('all 50 matched neck-edge points stay sealed and share normals after a head turn',()=>{
 const [headPos,headIndex]=asset('reference-head.bin',.00001,0);
 const [bodyPos,bodyIndex]=asset('reference-upper.bin',.00002,-.25);
 const pairs=matchNeckBoundary(headPos,headIndex,bodyPos,bodyIndex);
 assert.equal(pairs.length,50);
 assert.equal(new Set(pairs.map(([,u])=>u)).size,50);
 const head=new T.Group(),headGeo=geo(headPos,headIndex),body=geo(bodyPos,bodyIndex);
 head.position.set(0,.489,.012);head.rotation.set(.03,.13,-.021);
 head.userData.neckSurface=headGeo;
 const seam=joinNeck(head,body,pairs);
 seam.seal();body.computeVertexNormals();seam.shade();
 const a=new T.Vector3(),b=new T.Vector3();
 for(const [h,u] of pairs){
  assert(a.fromBufferAttribute(headGeo.attributes.position,h).applyMatrix4(head.matrix).distanceTo(b.fromBufferAttribute(body.attributes.position,u))<3e-8);
  assert(a.fromBufferAttribute(headGeo.attributes.normal,h).applyQuaternion(head.quaternion).dot(b.fromBufferAttribute(body.attributes.normal,u))>.999999);
 }
});
