import assert from 'node:assert/strict';
import test from 'node:test';
import {executionerProfile} from './executioner-profile.mjs';

test('the local study expands the selected Executioner without editing explicit options',()=>{
 const original=new URLSearchParams('?study=executioner&lens=default&frame=steady');
 const active=executionerProfile(original);
 assert.equal(active.get('gaze'),'lead');
 assert.equal(active.get('cloth'),'tailored');
 assert.equal(executionerProfile('?study=executioner&cloth=base').get('cloth'),'base');
 assert.equal(active.get('opponent'),'executioner');
 assert.equal(active.get('shoulder'),'draped');
 assert.equal(active.get('special'),'bellows');
 assert.equal(active.get('lens'),'default');
 assert.equal(active.get('frame'),'steady');
 assert(!original.has('opponent'));
});
test('the default yard and explicitly different encounters do not opt in',()=>{
 for(const query of ['','?study=executioner&opponent=sentry','?opponent=executioner','?study=anything-else']){
  assert.equal(executionerProfile(query).toString(),new URLSearchParams(query).toString());
 }
});
