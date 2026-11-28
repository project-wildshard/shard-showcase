import assert from 'node:assert/strict';
import test from 'node:test';
import {executionerProfile,guardBlendNext} from './executioner-profile.mjs';

test('the local study expands the selected Executioner without editing explicit options',()=>{
 const original=new URLSearchParams('?study=executioner&lens=default&frame=steady');
 const active=executionerProfile(original);
 assert.equal(active.get('gaze'),'lead');
 assert.equal(active.get('cloth'),'tailored');
 assert.equal(active.get('guard'),'closed');
 assert.equal(active.get('hood'),'seamed');
 assert.equal(active.get('legs'),'forged');
 assert.equal(active.get('apron'),'settled');
 assert.equal(active.get('finish'),'tempered');
 assert.equal(active.get('rim'),'authored');
 assert.equal(active.get('enamel'),'fired');
 assert.equal(active.get('mail'),'links');
 assert.equal(executionerProfile('?study=executioner&mail=base').get('mail'),'base');
 assert.equal(executionerProfile('?study=executioner&enamel=base').get('enamel'),'base');
 assert.equal(executionerProfile('?study=executioner&finish=base').get('finish'),'base');
 assert.equal(executionerProfile('?study=executioner&apron=base').get('apron'),'base');
 assert.equal(executionerProfile('?study=executioner&legs=base').get('legs'),'base');
 assert.equal(executionerProfile('?study=executioner&hood=base').get('hood'),'base');
 assert.equal(executionerProfile('?study=executioner&guard=base').get('guard'),'base');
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

test('closed guard fades off before normal strike, special, or turn commitment',()=>{
 let w=0;
 for(let i=0;i<10;i++)w=guardBlendNext(w,{state:'idle'},1/60);
 assert.equal(w,1);
 for(const state of ['windup','turn','move','hit','defeat']){
  let x=w;
  for(let i=0;i<8;i++)x=guardBlendNext(x,{state,t:.3},1/60);
  assert.equal(x,0);
 }
});

test('early normal preparation can use the guard but the special ignores it',()=>{
 const dt=1/60;
 assert(guardBlendNext(0,{state:'windup',t:.1},dt)>0);
 assert.equal(guardBlendNext(0,{state:'windup',t:.1,bellows:true},dt),0);
 assert(guardBlendNext(0,{state:'recover',t:1.405,recover:44/30},dt)>0);
 assert.equal(guardBlendNext(0,{state:'recover',t:1.1,recover:44/30},dt),0);
});
