import assert from 'node:assert/strict';
import * as T from 'three';
import {shapePlantedApproaches} from './planted-approach-edges.mjs';

const scene=new T.Scene(),floor=(x,z)=>.018+.004*Math.sin(x*.73)+.008*Math.cos(z*.41);
const q=shapePlantedApproaches({scene,floorY:floor});
assert.equal(q.beds.length,4);
assert.ok(q.sameRoute&&q.noSourceCollisionChange&&q.noSourceFloorChange);
for(const b of q.beds){
 assert.ok(b.stones>=13&&b.stands>98&&b.soilTriangles>700&&b.maxSoilLift<.51);
 assert.ok(b.minimumRootToRoad>=b.protectedHalfWidth);
 for(const [x,y,z] of b.sourceEdgeChecks){
  assert.equal(floor(x,z),y);
  assert.ok(Math.abs(x+(b.district==='Park'?95:36))>=b.protectedHalfWidth);
  if(b.district==='Range')assert.ok(z<=77.4||z>=82.55);
 }
}
const geometry={};
scene.traverse(o=>{
 if(!o.isMesh)return;
 o.geometry.computeBoundingBox();
 geometry[o.name]={triangles:o.geometry.attributes.position.count/3,box:o.geometry.boundingBox.min.toArray().concat(o.geometry.boundingBox.max.toArray())};
 assert.ok(o.geometry.attributes.normal.array.every(Number.isFinite));
 const pos=o.geometry.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i);
  assert.ok(x < -80 ? Math.abs(x+95)>=5.90 : Math.abs(x+36)>=6.20);
  if(x>-80)assert.ok(z<=77.4||z>=82.55);
 }
});
console.log(JSON.stringify({beds:q.beds.map(({sourceEdgeChecks,...b})=>b),geometry}));
