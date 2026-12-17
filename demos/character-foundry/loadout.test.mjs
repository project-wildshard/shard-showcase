import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeLoadout,decodeLoadout,DEFAULT_LOADOUT} from './loadout.mjs';
test('versioned loadout round trips a mixed outfit and appearance',()=>{
 const data={...DEFAULT_LOADOUT,body:'Mira',hair:'Braids',facialHair:'Stubble',eyes:'Gray',kit:{body:'ironward-body-0',boots:'salt-marshal-boots-0'}};
 assert.deepEqual(decodeLoadout(encodeLoadout(data)),data);
});
test('invalid slots, unknown versions and incompatible items do not enter the rig',()=>{
 assert.equal(decodeLoadout('{}'),null);assert.equal(decodeLoadout('x'.repeat(4501)),null);
 const data=decodeLoadout(JSON.stringify({version:1,face:'Bad',eyes:'Bad',tone:138,kit:{body:'ironward-body-0',robe:'glass-oracle-robe-0',gloves:'thornrunner-pants-0',boots:'storm-lancer-boots-1'}}));
 assert.deepEqual(data,{...DEFAULT_LOADOUT,kit:{robe:'glass-oracle-robe-0'}});
});

test('Jade and Ember portrait choices survive a save with the same independent gear rules',async()=>{
 const {CHARACTER_STYLES,FACES,HAIR}=await import('./appearance.mjs');
 assert.deepEqual(Object.keys(CHARACTER_STYLES),['Mira','Sera']);
 assert.notEqual(CHARACTER_STYLES.Mira.face,CHARACTER_STYLES.Sera.face);
 assert.notEqual(CHARACTER_STYLES.Mira.hair,CHARACTER_STYLES.Sera.hair);
 for(const style of Object.values(CHARACTER_STYLES)){
  const {label,ensemble,...features}=style;
  assert(FACES[features.face] && HAIR.includes(features.hair));
  const wearing={...features,kit:{robe:ensemble,boots:'salt-marshal-boots-1',gloves:'frost-shepherd-gloves-1'}};
  assert.deepEqual(decodeLoadout(encodeLoadout(wearing)),wearing);
 }
});
