import test from 'node:test';
import assert from 'node:assert/strict';
import {ASH_FERN,fernCut} from './ash-fern-bracer.mjs';
import {CATALOG} from './catalog.mjs';
test('Ash Fern bracers are independently equippable on the existing rig',()=>{
 const catalog=CATALOG.find(item=>item.id===ASH_FERN);
 assert.equal(catalog.slot,'gloves');
 assert.equal(catalog.variant,true);
 assert.equal(catalog.status,'prototype');
});
test('Ash Fern cut spans palm and forearm but grants extra thumb and inside-edge clearance',()=>{
 for(const L of [.86,.96,1.1]){
  for(const side of [-1,1]){
   assert(fernCut(.5,0,side,L)<-.235*L);
   assert(fernCut(.5,1,side,L)>-.18*L);
   assert(fernCut(.5+side*.25,0,side,L)<fernCut(.5-side*.25,0,side,L));
  }
  for(let i=0;i<=70;i++)for(let j=0;j<=30;j++)
   assert(Math.abs(fernCut(i/70,j/30,1,L)-fernCut(1-i/70,j/30,-1,L))<1e-12);
 }
});
