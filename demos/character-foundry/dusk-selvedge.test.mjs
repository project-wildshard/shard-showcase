import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DUSK_SELVEDGE,selvedgeDraft} from './dusk-selvedge.mjs';
import {CATALOG} from './catalog.mjs';
test('Dusk Selvedge is an optional shoulder garment, not an inherited armor overlay',()=>{
 const item=CATALOG.find(v=>v.id===DUSK_SELVEDGE);
 assert.equal(item?.slot,'shoulders');assert(item.variant&&item.status==='prototype');
});
test('The narrow left mantle preserves fixed shoulder roots and hangs farther at rear',()=>{
 for(const L of [.92,1,1.09]){
  const front=selvedgeDraft(.5,0,L),back=selvedgeDraft(.5,1,L);
  assert(Math.sin(back.a)<Math.sin(front.a));
  for(let i=0;i<=32;i++){
   const u=i/32,a=selvedgeDraft(u,0,L,0,false),b=selvedgeDraft(u,0,L,1.57,true);
   assert.deepEqual(a,b);
   for(let j=0;j<=20;j++){
    const p=selvedgeDraft(u,j/20,L,1.57,true);
    assert(p.x>-.14&&p.x<-.064&&p.spread<.019&&p.spread>.001);
   }
  }
 }
});
