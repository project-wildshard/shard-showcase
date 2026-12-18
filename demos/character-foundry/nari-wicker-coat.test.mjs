import test from 'node:test';
import assert from 'node:assert/strict';
import {wicketHem,WICKER_COAT} from './nari-wicker-coat.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
test('Wicker has a continuous unequally cut hem, not a symmetrical skirt',()=>{
 let min=Infinity,max=-Infinity,prev=wicketHem(0);
 for(let i=1;i<=1024;i++){
  const x=wicketHem(i*Math.PI/512);
  assert(Math.abs(x-prev)<.003);prev=x;min=Math.min(min,x);max=Math.max(max,x);
 }
 assert(max-min>.19);assert(Math.abs(prev-wicketHem(0))<1e-10);
});
test('Wicker is independently wearable and keeps Autumn and Lilac unchanged',()=>{
 const x=CHARACTER_STYLES.NariWicker;
 assert.equal(x.ensemble,WICKER_COAT);
 assert.equal(x.face,CHARACTER_STYLES.NariAutumn.face);
 assert.equal(x.boots,CHARACTER_STYLES.NariAutumn.boots);
 assert.notEqual(x.ensemble,CHARACTER_STYLES.NariAutumn.ensemble);
 assert.notEqual(gradeLoadout('frost-shepherd',2,'robe')?.robe,WICKER_COAT);
 assert(CATALOG.some(p=>p.id===WICKER_COAT&&p.variant&&p.slot==='robe'));
});
