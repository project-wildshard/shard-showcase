import test from 'node:test';
import assert from 'node:assert/strict';
import {BONEWAKE,bonewakeLame,bonewakeShell} from './liora-bonewake.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
const b={hip:.157,waist:.115,depth:1};
test('Bonewake is an independent articulated lower slot with intact old presets',()=>{
 assert.equal(CATALOG.find(x=>x.id===BONEWAKE)?.slot,'pants');
 assert(!Object.values(gradeLoadout('ivory-arbiter',1)).includes(BONEWAKE));
});
test('Bone lamellae have pinned roots, bilateral low relief, and free distal hinge',()=>{
 for(const k of [0,1,2]){
  const a=bonewakeLame(b,1,1,k,.5,0,{phase:0,walk:false}),m=bonewakeLame(b,1,-1,k,.5,0,{phase:0,walk:false});
  assert(Math.abs(a[0]+m[0])<.004);
  assert.deepEqual(a,bonewakeLame(b,1,1,k,.5,0,{phase:4.6,walk:true}));
  assert.notDeepEqual(bonewakeLame(b,1,1,k,.5,1,{phase:4.85,walk:true}),bonewakeLame(b,1,1,k,.5,1,{phase:0,walk:false}));
 }
 const a=bonewakeShell(b,1,1.3,.59,{envelope:()=>.245});
 assert(Math.abs(Math.hypot(a[0],a[2]-.016)-.2508)<1e-8);
});
