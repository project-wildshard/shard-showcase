import test from 'node:test';
import assert from 'node:assert/strict';
import {CLASSES,CATALOG,SLOTS,equip} from './catalog.mjs';
test('twenty styles own three tiers of every equipment slot',()=>{
 assert.equal(new Set(CLASSES.map(x=>x.style)).size,20);
 assert.equal(CATALOG.length,360);
 assert.equal(new Set(CATALOG.map(x=>x.id)).size,360);
 for(const c of CLASSES)for(const s of SLOTS)assert.equal(CATALOG.filter(x=>x.classId===c.id&&x.slot===s).length,3);
 assert.equal(CATALOG.filter(x=>x.status==='prototype').length,51);
});
test('robes replace torso and leg slots and allow other pieces',()=>{
 const kit={body:'b',pants:'p',boots:'s',gloves:'g'};
 const out=equip(kit,{slot:'robe',id:'r'});
 assert.deepEqual(out,{boots:'s',gloves:'g',robe:'r'});
 assert.deepEqual(equip(out,{slot:'body',id:'b'}),{boots:'s',gloves:'g',body:'b'});
 assert.equal(kit.body,'b');
});

test('only modeled Sun Exile slots can be selected',()=>{
 const available=CATALOG.filter(i=>i.classId==='sun-exile'&&i.status==='prototype');
 assert.deepEqual(available.map(i=>i.slot).sort(),['body','gloves','shoulders']);
 assert(available.every(i=>i.tier===0));
});
