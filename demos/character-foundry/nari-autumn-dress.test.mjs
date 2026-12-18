import test from 'node:test';
import assert from 'node:assert/strict';
import {autumnPleatDepth,AUTUMN_DRESS} from './nari-autumn-dress.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('Harvest fold relief increases between waist and hem and stays continuous around the dress',()=>{
 assert(Number.isFinite(autumnPleatDepth(.4,0)));
 for(let i=0;i<=10;i++){
  const v=i/10;assert(Math.abs(autumnPleatDepth(0,v)-autumnPleatDepth(1,v))<1e-8);
 }
 const range=v=>Array.from({length:280},(_,i)=>autumnPleatDepth(i/280,v)).sort((a,b)=>a-b);
 const a=range(.19),b=range(.80);assert(b.at(-1)-b[0]>1.6*(a.at(-1)-a[0]));
});
test('Harvest adds a robe variant and preserves the earlier look and separate Lilac shoes',()=>{
 const a=CHARACTER_STYLES.NariAutumn;
 assert.equal(a.ensemble,AUTUMN_DRESS);assert.equal(a.hair,CHARACTER_STYLES.NariBankside.hair);
 assert.equal(a.boots,CHARACTER_STYLES.NariLilac.boots);
 assert(CATALOG.some(x=>x.id===AUTUMN_DRESS&&x.variant&&x.slot==='robe'));
 assert.notEqual(gradeLoadout('frost-shepherd',2,'robe')?.robe,AUTUMN_DRESS);
});
