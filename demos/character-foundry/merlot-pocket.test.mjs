import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {MERLOT_POCKET,merlotDraft,merlotTwill} from './merlot-pocket.mjs';
test('Merlot owns the pants slot and carries its own fitted fabric, not a duplicate belt on a robe',()=>{
 const item=CATALOG.find(i=>i.id===MERLOT_POCKET);
 assert.equal(item.slot,'pants');assert(item.variant&&item.status==='prototype');
 assert.deepEqual(equip({pants:'old',robe:'existing'},item),{pants:MERLOT_POCKET});
 assert(merlotTwill(true).userData.quarryLoomTucked);
});
test('Merlot pocket has narrow taper and defined capacity under a continuous flap',()=>{
 for(const L of [.92,1,1.08]){
  const a=merlotDraft(0,.5,L),b=merlotDraft(1,.5,L),center=merlotDraft(.5,.5,L),hem=merlotDraft(.5,1,L);
  assert(b.x-a.x>.072&&b.x-a.x<.090);
  assert(center.body-a.body>.012);
  assert(center.body-hem.body>.012);
  assert(hem.y<-.107*L);
 }
});
