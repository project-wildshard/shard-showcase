import test from 'node:test';
import assert from 'node:assert/strict';
import {sculptBareFoot} from './foot-shape.mjs';
test('barefoot sculpt raises tendons while leaving sole contact and ankle untouched',()=>{
 const sole={x:.02,y:-.071,z:.103},toe={x:-.027,y:-.046,z:.133},instep={x:-.014,y:-.022,z:.061},ankle={x:0,y:.001,z:-.041};
 assert.deepEqual(sculptBareFoot(sole,1),{plate:0,flush:0});
 assert.equal(sole.y,-.071);sculptBareFoot(ankle,1);assert.equal(ankle.y,.001);
 sculptBareFoot(instep,1);assert(instep.y>-.022);
 const a=sculptBareFoot(toe,1),b=sculptBareFoot({x:.027,y:-.046,z:.133},-1);
 assert(a.plate>.1&&a.flush>0);assert.deepEqual(a,b);
});
