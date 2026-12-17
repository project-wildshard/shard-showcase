import test from 'node:test';
import assert from 'node:assert/strict';
import {tiedTailFlex} from './low-tie-groom.mjs';
test('Low Tie root is anchored and the loose tail never travels toward the collar',()=>{
 for(let phase=0;phase<24;phase+=.13)for(const walk of [false,true]){
  assert(tiedTailFlex(phase,walk,0).every(v=>v===0));
  const last=tiedTailFlex(phase,walk,1);
  assert(last[2]<=0);assert(Math.hypot(...last)<.025);
  assert(Math.hypot(...tiedTailFlex(phase,walk,.5))<=Math.hypot(...last));
 }
});

test('long heroine hair keeps forehead wisps pinned and dampens the free ends at rest',async()=>{
 const {silkTipOffset}=await import('./wave-groom.mjs');
 assert(silkTipOffset(.04,.003,.054,1,4,true).every(x=>x===0));
 assert(silkTipOffset(.047,-.32,-.17,0,4,true).every(x=>x===0));
 const moving=silkTipOffset(.047,-.32,-.17,1,1.31,true);
 const resting=silkTipOffset(.047,-.32,-.17,1,1.31,false);
 assert(Math.hypot(...moving)>.005);
 assert(Math.hypot(...moving)<.016);
 assert(Math.hypot(...resting)<.40*Math.hypot(...moving));
});
