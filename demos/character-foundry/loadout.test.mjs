import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeLoadout,decodeLoadout,DEFAULT_LOADOUT} from './loadout.mjs';
test('versioned loadout round trips a mixed outfit and appearance',()=>{
 const data={...DEFAULT_LOADOUT,body:'Mira',hair:'Braids',facialHair:'Stubble',eyes:'Gray',kit:{body:'ironward-body-0',boots:'salt-marshal-boots-0'}};
 assert.deepEqual(decodeLoadout(encodeLoadout(data)),data);
});
test('invalid slots, unknown versions and incompatible items do not enter the rig',()=>{
 assert.equal(decodeLoadout('{}'),null);assert.equal(decodeLoadout('x'.repeat(4501)),null);
 const data=decodeLoadout(JSON.stringify({version:1,face:'Bad',eyes:'Bad',tone:138,kit:{body:'ironward-body-0',robe:'glass-oracle-robe-0',gloves:'thornrunner-pants-0',boots:'star-archivist-boots-0'}}));
 assert.deepEqual(data,{...DEFAULT_LOADOUT,kit:{robe:'glass-oracle-robe-0'}});
});
