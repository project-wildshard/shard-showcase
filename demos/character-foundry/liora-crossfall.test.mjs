// Deterministic shell/strip math, separate from the live rig and exact-pose WebGL proof.
import assert from 'node:assert/strict';import test from 'node:test';import * as T from 'three';import {addLioraCrossfall} from './liora-crossfall.mjs';
function syntheticScalp(){
 const p=[],uv=[],idx=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){
  const a=i*Math.PI/32,b=-.35+j/40*1.916;p.push(.076*Math.sin(a)*Math.cos(b),.039+.082*Math.sin(b),.081*Math.cos(a)*Math.cos(b));
  uv.push(i/64,j/40);if(i&&j){const k=j*65+i;idx.push(k-66,k-65,k-1,k-65,k,k-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);g.computeVertexNormals();return g;
}
test('one original root/fall rig keeps the pinned scalp and tucked temple still across walk',()=>{
 const cap=syntheticScalp(),parent=new T.Group(),ref=Float32Array.from(cap.attributes.position.array),hair=addLioraCrossfall(parent,cap);
 assert.deepEqual(cap.attributes.position.array,ref);assert.equal(hair.children.length,5);
 const before=hair.children.map(c=>Float32Array.from(c.geometry.attributes.position.array));
 parent.userData.fitGroom(2.14,true);
 const after=hair.children.map(c=>c.geometry.attributes.position.array);
 assert.deepEqual(before[0],after[0]);assert.deepEqual(before[4],after[4]);assert.notDeepEqual(before[2],after[2]);
 for(let i=1;i<=3;i++){
  const step=i===3?49:62,p=after[i],old=before[i];
  for(let j=0;j<p.length;j++){
   assert(Number.isFinite(p[j]));if(Math.floor(j/3)%step===0)assert.equal(p[j],old[j]);
   assert(Math.abs(p[j]-old[j])<.011);
  }
 }
});
test('free fall resolves to one side behind the torso, not a bilateral face curtain',()=>{
 const parent=new T.Group(),hair=addLioraCrossfall(parent,syntheticScalp()),fall=hair.children[2].geometry.attributes.position;
 let count=0;
 for(let i=0;i<fall.count;i++)if(fall.getY(i)<-.16){
  assert(fall.getX(i)<-.031);assert(fall.getZ(i)<-.098);count++;
 }
 assert(count>150);
});
