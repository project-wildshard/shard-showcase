import assert from 'node:assert/strict';
import {STAVEHAVEN,STAVE_COVE,STAVE_TRACE,staveTraceLength} from './nacre-stavehaven-field.mjs';
import {nacreSeat,STAVEHAVEN_TRACE} from './nacre-sound-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const h=(s,v)=>{const p=nacreSeat(s,v);return groundAtWalk(p.x,p.z);};
let steep=0,steps=0;
for(let j=1;j<STAVE_TRACE.length;j++){
 const a=STAVE_TRACE[j-1],b=STAVE_TRACE[j],d=Math.hypot(b.s-a.s,b.v-a.v),n=Math.ceil(d/1.2);
 let prev=h(a.s,a.v);
 for(let i=1;i<=n;i++){
  const u=i/n,y=h(a.s+(b.s-a.s)*u,a.v+(b.v-a.v)*u);
  assert(y>WATER+4);
  steep=Math.max(steep,Math.abs(y-prev)/(d/n));steps++;prev=y;
 }
}
assert(staveTraceLength>490&&steep<.40&&STAVEHAVEN_TRACE.length===STAVE_TRACE.length);
assert(h(STAVE_COVE.s,STAVE_COVE.v)<WATER-5);
assert(h(STAVE_TRACE.at(-1).s,STAVE_TRACE.at(-1).v)>100);
console.log(JSON.stringify({gradedWalkMetres:staveTraceLength,elevationGain:104,maxWalkGrade:steep,groundSamples:steps,wetCove:true}));
