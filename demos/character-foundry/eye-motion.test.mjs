import test from 'node:test';
import assert from 'node:assert/strict';
import {blinkAt} from './eye-motion.mjs';

test('the eyelids rest open and close briefly without an out-of-range blend',()=>{
 assert.equal(blinkAt(0),0);
 assert.equal(blinkAt(7.2),1);
 assert.equal(blinkAt(7.7),0);
 for(let t=-38;t<38;t+=.014){
  assert(blinkAt(t)>=0&&blinkAt(t)<=1);
  assert(Math.abs(blinkAt(t+19)-blinkAt(t))<1.e-9);
 }
});
