import assert from 'node:assert/strict';
import * as T from 'three';
import {groundY} from '../east-gate-verge/terrain.mjs';
import {buildEastEdgePlanting} from './east-edge-planting.mjs';
const scene=new T.Scene(),floor=(x,z)=>groundY(z,-x)-.014;
const q=buildEastEdgePlanting({scene,sampleEast:floor});
assert(q.count>320&&q.clumpsPerSpecies.every(v=>v>0)&&q.minimumClear>6.45);
let instanceBounds=Infinity;const matrix=new T.Matrix4(),box=new T.Box3();
scene.traverse(o=>{
 if(!o.isInstancedMesh)return;
 o.geometry.computeBoundingBox();
 for(let i=0;i<o.count;i++){
  o.getMatrixAt(i,matrix);box.copy(o.geometry.boundingBox).applyMatrix4(matrix);
  const center=new T.Vector3().setFromMatrixPosition(matrix);
  assert(Math.abs(center.y+.025-floor(center.x,center.z))<.001);
  assert(box.min.z>6.24||box.max.z< -6.24);
  instanceBounds=Math.min(instanceBounds,Math.min(Math.abs(box.min.z),Math.abs(box.max.z)));
 }
});
console.log(JSON.stringify({...q,minimumActualBox:+instanceBounds.toFixed(3)}));
