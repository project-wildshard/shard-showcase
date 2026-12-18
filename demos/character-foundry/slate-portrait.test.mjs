import test from 'node:test';
import assert from 'node:assert/strict';
import {sculptSlate} from './slate-portrait.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';

test('Slate is separately selectable and follows its own bony facial profile',()=>{
 assert.equal(CHARACTER_STYLES.Slate.face,'Slate');
 assert.notEqual(CHARACTER_STYLES.Slate.face,CHARACTER_STYLES.OrinChoir.face);
 assert.notEqual(CHARACTER_STYLES.Slate.hair,CHARACTER_STYLES.OrinChoir.hair);
 assert(sculptSlate(.056,-.059,.076)[0]>.006);
 assert(sculptSlate(.017,-.076,.081)[1]<-.006);
 assert(sculptSlate(.052,-.031,.081)[2]<-.005);
 for(const [x,y,z] of [[.048,-.105,.015],[.0308,.01126,.05845]])assert(Math.hypot(...sculptSlate(x,y,z))<.001);
});
