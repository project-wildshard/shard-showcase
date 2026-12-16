import test from 'node:test';
import assert from 'node:assert/strict';
import {CLEANROOMS,cleanroomEntry} from './cleanroom-entry.mjs';

test('retain all five original studies and add one explicit featured entry',()=>{
 assert.deepEqual(Object.keys(CLEANROOMS),['panel','sculpt','pattern','visual-hull','runtime','featured']);
 for(const k of Object.keys(CLEANROOMS))
  assert.equal(cleanroomEntry(new URLSearchParams('study=executioner&attempt='+k)),k);
 for(const q of ['attempt=panel','study=executioner&attempt=__proto__','study=executioner&attempt=../panel','','study=other&attempt=sculpt'])
  assert.equal(cleanroomEntry(new URLSearchParams(q)),null);
});

