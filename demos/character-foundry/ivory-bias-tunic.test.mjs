import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {ivoryBiasDraft,IVORY_BIAS_TUNIC} from './ivory-bias-tunic.mjs';
test('Ivory Bias equips only as torso and meets its two panels on the same continuous seam',()=>{
 const item=CATALOG.find(x=>x.id===IVORY_BIAS_TUNIC);assert(item?.slot==='body');
 assert.deepEqual(equip({pants:'moon-cantor-after-dark-trousers',boots:'moon-cantor-boots-frostline'},item),
 {body:IVORY_BIAS_TUNIC,pants:'moon-cantor-after-dark-trousers',boots:'moon-cantor-boots-frostline'});
 for(const b of [{hip:.174,waist:.119,depth:1.0},{hip:.198,waist:.128,depth:.969}]){
  const {top,split}=ivoryBiasDraft(1,b,(t,y)=>.092+.033*Math.sin(t)**2+.014*Math.sin(y*13)**2);
  let min=1,max=0;
  for(let i=0;i<=96;i++){
   const u=i/96,c=split(u),a=top(u,c),q=top(u,c,.00042);
   min=Math.min(min,c);max=Math.max(max,c);
   assert(a.every(Number.isFinite)&&Math.hypot(...a.map((p,k)=>p-q[k]))<.0005);
  }
  assert(max-min>.2);
 }
});
