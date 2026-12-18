import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip,SLOTS} from './catalog.mjs';
import {REEDCLASP,reedCuff} from './nari-reedclasp.mjs';
test('Reedclasp is an existing glove slot accessory and does not replace the worn coat',()=>{
 const item=CATALOG.find(x=>x.id===REEDCLASP),kit={robe:'frost-shepherd-wicker-current',boots:'frost-shepherd-lilac-step'};
 assert(item.variant&&item.slot==='gloves');assert(SLOTS.includes(item.slot));
 assert.deepEqual(equip(kit,item),{...kit,gloves:REEDCLASP});
});
test('Reedclasp wrist remains closed, snug and positive across alternate arm rings',()=>{
 for(const r of [.018,.024,.030])for(let j=0;j<=30;j++){
  const rows=[[-.230,r,r+.008,.003,0],[-.170,r+.007,r+.011,.002,.002]];
  const a=reedCuff(rows,1,0,j/30),b=reedCuff(rows,1,1,j/30);
  assert(a.every((v,i)=>Number.isFinite(v)&&Math.abs(v-b[i])<1e-10));
  const x=reedCuff(rows,1,.75,j/30)[0],outside=reedCuff(rows,1,.75,j/30,.004)[0];
  assert(x<r+.015);assert(outside>x);
 }
});
