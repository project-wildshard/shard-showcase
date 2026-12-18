import test from 'node:test';import assert from 'node:assert/strict';
import {loomCross,loomLeaf} from './sera-loomfall.mjs';
test('Loomfall cross-cut overlaps at both seams and stores real fold depth',()=>{
 for(let i=0;i<=30;i++){
  const t=i/30;
  const left=loomCross(1,t,1)[0],right=loomCross(0,t,-1)[0];
  assert(left-right>.025);
  assert(loomCross(1,t,-1)[0]-(loomCross(0,t,1)[0]+1)>.025);
 }
 assert(Math.abs(loomCross(1,0,1)[0]-loomCross(1,1,1)[0])>.15);
});
test('Loomfall keeps waist points pinned and hangs unequal fully animated hems',()=>{
 for(const side of [-1,1]){
  for(let i=0;i<=50;i++){
   const u=i/50;assert.deepEqual(loomLeaf(u,0,side,1,0,false),loomLeaf(u,0,side,1,.9,true));
   const p=loomLeaf(u,.8,side,1,1.32,true);assert(p.every(Number.isFinite));assert(p[2]>.005);
  }
  assert.notDeepEqual(loomLeaf(.52,1,side,1,0,false),loomLeaf(.52,1,side,1,1.32,true));
 }
 assert(loomLeaf(.51,1,1,1,0,false)[1]<loomLeaf(.51,1,-1,1,0,false)[1]-.06);
});
