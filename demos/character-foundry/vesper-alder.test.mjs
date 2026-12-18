import test from 'node:test';
import assert from 'node:assert/strict';
import {alderCage} from './vesper-alder.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('Alder is independently selectable without changing the base wardrobe',()=>{
 const {Vesper:base,VesperAlder:next}=CHARACTER_STYLES;
 for(const k of ['body','hair','eyes','tone','hue','ensemble','facialHair'])assert.equal(next[k],base[k]);
 assert.equal(next.face,'Alder');
});
test('Alder supports the lower jaw and tucks the nasal tip inward without shifting the wet rim',()=>{
 const dot=(p,i)=>alderCage(p,...p)[i]-p[i];
 assert.ok(dot([.046,-.060,.060],0)>.0024);
 assert.ok(dot([0,-.022,.100],2)<-.0034);
 assert.ok(Math.abs(dot([.031,.011,.072],2))<.0007);
});
