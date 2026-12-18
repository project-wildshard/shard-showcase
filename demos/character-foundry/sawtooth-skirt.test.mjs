import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {sawtoothDraft,SAWTOOTH_SKIRT} from './sawtooth-skirt.mjs';
test('Sawtooth uses an asymmetric open bias cut whose waist is pinned through swing',()=>{
 const item=CATALOG.find(x=>x.id===SAWTOOTH_SKIRT);assert(item?.slot==='pants'&&item.variant);
 assert.deepEqual(equip({body:'moon-cantor-ivory-bias-tunic',boots:'moon-cantor-boots-frostline'},item),{body:'moon-cantor-ivory-bias-tunic',boots:'moon-cantor-boots-frostline',pants:SAWTOOTH_SKIRT});
 for(const b of [{waist:.117,hip:.175,depth:1.012},{waist:.130,hip:.198,depth:.966}]){
  const draft=sawtoothDraft(b,1), A={t:1.1,w:true,front:.061,back:.012},B={t:2.7,w:true,front:.017,back:.063};
  let min=0,max=-1,w=0;
  for(let i=0;i<=150;i++){
   const u=i/150,j=draft(u,1,A),k=draft(u,1,B);
   assert(j.every(Number.isFinite)&&k.every(Number.isFinite));
   assert.deepEqual(draft(u,0,A),draft(u,0,B));
   min=Math.min(min,j[1]);max=Math.max(max,j[1]);w=Math.max(w,Math.hypot(...j.map((x,k0)=>x-k[k0])));
  }
  assert(max-min>.11&&w>.026);
  assert(Math.hypot(...draft(0,1).map((x,k)=>x-draft(1,1)[k]))>.048);
 }
});

test('pressure against a busy stride keeps the under-facing physically separated',()=>{
 const draft=sawtoothDraft({waist:.117,hip:.175,depth:1.012},1);
 const pose={t:3.4,w:true,front:.082,back:.02,envelope:()=>.32};
 for(let k=4;k<95;k++){
  const u=k/100,a=draft(u,.72,pose),b=draft(u,.72,pose,-.00137);
  assert(Math.hypot(...a.map((v,i)=>v-b[i]))>.0011);
 }
});
