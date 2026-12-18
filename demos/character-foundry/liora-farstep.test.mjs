import {test} from 'node:test';
import assert from 'node:assert/strict';
import {FARSTEP,farstepSleeveCut} from './liora-farstep.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
test('Farstep sleeve follows just one shoulder and stops before the palm',()=>{
 const L=.967;
 assert(farstepSleeveCut(.155,.31,.074,.50,-.03,L)>0);
 assert(farstepSleeveCut(-.155,.31,.074,.50,-.03,L)<0);
 assert(farstepSleeveCut(.155,.18,.07,.81,-.225,L)<0);
});
test('Farstep is an opt-in ensemble, not default gear or anatomy',()=>{
 const opt=CHARACTER_STYLES.LioraFarstep;
 assert.equal(opt.ensemble,FARSTEP);
 assert.equal(opt.body,'Liora');
 assert.equal(opt.face,'Liora');
 assert.notEqual(CHARACTER_STYLES.Liora.ensemble,FARSTEP);
 assert.equal(CATALOG.find(x=>x.id===FARSTEP)?.variant,true);
 assert(!Object.values(gradeLoadout('mirror-duelist',2,'robe')).includes(FARSTEP));
});
