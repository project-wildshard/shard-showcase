import test from 'node:test';
import assert from 'node:assert/strict';
import {armForm} from './arm-form.mjs';

test('arm muscle volume mirrors without moving joints and tapers beneath gear',()=>{
 for(const seg of [0,1]){
  for(const t of [0,.01,.97,1])assert.deepEqual(armForm(.035,-.023,seg,t,1),[.035,-.023]);
  for(const t of [.25,.38,.61]){
   const [x,z]=armForm(.031,-.022,seg,t,1);
   assert.deepEqual(armForm(-.031,-.022,seg,t,-1),[-x,z]);
   const [a,b]=armForm(.031,-.022,seg,t,1,1,true);
   assert(Math.hypot(a-.031,b+.022)<Math.hypot(x-.031,z+.022));
  }
 }
});
