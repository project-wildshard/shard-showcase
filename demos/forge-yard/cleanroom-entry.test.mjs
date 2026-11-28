import test from 'node:test';
import assert from 'node:assert/strict';
import {CLEANROOMS,cleanroomEntry} from './cleanroom-entry.mjs';

test('five explicit local attempts, no unknown or default change',()=>{
 assert.equal(Object.keys(CLEANROOMS).length,5);
 for(const k of Object.keys(CLEANROOMS))
  assert.equal(cleanroomEntry(new URLSearchParams('study=executioner&attempt='+k)),k);
 for(const q of ['attempt=panel','study=executioner&attempt=__proto__','study=executioner&attempt=../panel','','study=other&attempt=sculpt'])
  assert.equal(cleanroomEntry(new URLSearchParams(q)),null);
});
