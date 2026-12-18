import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sculptNari} from './nari.mjs';
import {CHARACTER_STYLES,BODIES,HAIR} from './appearance.mjs';
import {decodeLoadout,encodeLoadout} from './loadout.mjs';
test('Nari: a wardrobe-compatible original head, body and combed chignon',()=>{
 const {label,ensemble,boots,...look}=CHARACTER_STYLES.Nari;const loadout={...look,kit:{robe:ensemble,boots}};
 assert.deepEqual(decodeLoadout(encodeLoadout(loadout)),loadout);assert(HAIR.includes(look.hair));assert(BODIES.Nari.shoulder<BODIES.Mira.shoulder);
});
test('Nari differentially widens the malar plane, narrows the jaw and retains the neck tie',()=>{
 const delta=(x,y,z)=>{let p=[x,y,z];sculptNari(p,0,x,y,z);return p.map((v,i)=>v-[x,y,z][i]);};
 assert(delta(.055,-.020,.079)[0]>.002);assert(delta(.060,-.060,.070)[0]<-.0015);assert(delta(.03,-.13,.02).every(x=>Math.abs(x)<.00005));
});
test('Keswick is a separate riding garment with Nari’s original head and compact River Path gaiters',async()=>{
 const {CATALOG,gradeLoadout}=await import('./catalog.mjs');
 const {ensemble,boots,body,face}=CHARACTER_STYLES.NariKeswick;
 assert.equal(body,'Nari');assert.equal(face,CHARACTER_STYLES.Nari.face);
 assert.notEqual(ensemble,CHARACTER_STYLES.NariTravel.ensemble);
 assert.equal(boots,'frost-shepherd-river-boots');
 assert(CATALOG.some(x=>x.id===ensemble&&x.variant&&x.slot==='robe'));
 assert.notEqual(gradeLoadout('frost-shepherd',2,'robe')?.robe,ensemble);
});
