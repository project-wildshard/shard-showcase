import assert from 'node:assert/strict';
import {WATER,groundAtWalk} from './world.mjs';
import {NACRE_COAST_COURSE} from './nacre-coast-skiff-route.mjs';
import {NACRE_FAIRWAY_MARKS,nacreFairwayNear} from './nacre-fairway-field.mjs';
import {buildNacreFairwayBuoys} from './nacre-fairway-buoys.mjs';
const a=buildNacreFairwayBuoys();
const dist=(p,x,y)=>{
 const dx=y.x-x.x,dz=y.z-x.z,t=Math.max(0,Math.min(1,((p.x-x.x)*dx+(p.z-x.z)*dz)/(dx*dx+dz*dz)));
 return Math.hypot(p.x-x.x-t*dx,p.z-x.z-t*dz);
};
let closest=Infinity,minDepth=Infinity;
for(const m of NACRE_FAIRWAY_MARKS){
 const d=WATER-groundAtWalk(m.x,m.z);
 assert(d>4.4&&nacreFairwayNear(m.x,m.z));minDepth=Math.min(minDepth,d);
 for(let i=1;i<NACRE_COAST_COURSE.length;i++){
  const u=dist(m,NACRE_COAST_COURSE[i-1],NACRE_COAST_COURSE[i]);
  assert(u>10.2);closest=Math.min(closest,u);
 }
}
const {x,z}=NACRE_FAIRWAY_MARKS[0],b=a.root.children[0];
a.tick(1,x,z);const r=b.position.y;
a.tick(2.9,x,z);assert.notEqual(b.position.y,r);
assert.equal(a.state().shown,3);
assert.equal(a.receipt.draws,6);
for(const b of a.root.children){assert(b.children[0].geometry.attributes.position.count>500);assert(b.children[1].geometry.attributes.position.count>60);}
a.dispose();
console.log(JSON.stringify({...a.receipt,minimumRouteClearance:closest,minimumDepth:minDepth,bobs:true}));
