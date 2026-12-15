import assert from 'node:assert/strict';
import {buildStaveStrata} from './nacre-stavehaven-strata.mjs';
import {STAVE_TRACE} from './nacre-stavehaven-field.mjs';
import {nacreSeat} from './nacre-sound-field.mjs';
import {groundAtWalk} from './world.mjs';
const beds=buildStaveStrata();
assert(beds.receipt.ribs>=18&&beds.receipt.triangles<11000);
for(const a of beds.feet){
 const y=groundAtWalk(a.x,a.z);
 assert(!beds.clear({y},a.x,a.z));
}
let trailSamples=0;
for(let i=1;i<STAVE_TRACE.length;i++){
 const p=STAVE_TRACE[i-1],q=STAVE_TRACE[i];
 for(let j=0;j<18;j++)for(const off of [-3,0,3]){
  const b=nacreSeat(p.s+(q.s-p.s)*j/17+off,p.v+(q.v-p.v)*j/17);
  assert(beds.clear({y:groundAtWalk(b.x,b.z)},b.x,b.z));trailSamples++;
 }
}
console.log(JSON.stringify({...beds.receipt,trailSamples,oneMesh:beds.root.children.length===1}));beds.dispose();
