import assert from 'node:assert/strict';
import {NACRE_HARP_COURSE,nacreCoastPassage,nacreSkiffHull} from './nacre-coast-skiff-route.mjs';
const p=nacreCoastPassage(0),other=nacreCoastPassage(1),cut=nacreCoastPassage(0);
let distance=0,samples=0;
for(let i=1;i<NACRE_HARP_COURSE.length;i++){
 const a=NACRE_HARP_COURSE[i-1],b=NACRE_HARP_COURSE[i],dx=b.x-a.x,dz=b.z-a.z,n=Math.ceil(Math.hypot(dx,dz)/3.5);
 for(let j=1;j<=n;j++){
  const q={x:a.x+dx*j/n,z:a.z+dz*j/n},dir=Math.atan2(dx,dz);
  assert(nacreSkiffHull(q.x,q.z,dir),JSON.stringify({i,j,x:q.x,z:q.z}));
  p.advance(q);other.advance(q);samples++;
  if(i===NACRE_HARP_COURSE.length-1)cut.advance(q);
 }
 distance+=Math.hypot(dx,dz);
}
assert(p.harpPassed()&&!other.harpPassed()&&!cut.harpPassed()&&!p.passed(1)&&distance>1300);
console.log(JSON.stringify({hullCheckedSamples:samples,courseMetres:distance,harpLeg:p.state().harpLeg,wrongDockRejected:true,skippedApproachRejected:true,innerNarrowsSeparate:true}));
