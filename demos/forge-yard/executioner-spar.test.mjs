import test from 'node:test';
import assert from 'node:assert/strict';
import {create,spawn,press,tick} from './arena.mjs';
import {EXECUTIONER,EXECUTIONER_RETURN,EXECUTIONER_STALK,EXECUTIONER_TURN,EXECUTIONER_BELLOWS,BELLOWS_BREAK,bellowsPhase,executionerPhase,executionerTouches} from './executioner-spar.mjs';
const step=1/60;
const run=(s,n,input)=>{for(let i=0;i<n;i++)tick(s,step,input);};
const setup=()=>{
 const s=create([EXECUTIONER]),b=spawn(s,0,{x:0,z:0});
 s.player.z=1.18;run(s,1);
 return [s,b];
};
test('planted strike damages once at the authored frame, not on windup',()=>{
 const [s,b]=setup();
 assert.equal(b.state,'windup');
 while(b.state==='windup')run(s,1);
 assert.equal(s.player.hp,120);assert.equal(b.state,'active');
 run(s,11);assert.equal(s.player.hp,120);
 run(s,1);assert.equal(s.player.hp,102);
 assert.ok(Math.abs(executionerPhase(b)-40/30)<1e-6);
 run(s,20);assert.equal(s.player.hp,102);assert.equal(b.state,'recover');
 const contacts=s.events.filter(e=>e.type==='executioner-contact');
 assert.deepEqual(contacts,[{type:'executioner-contact',result:'hit'}]);
});
test('dodging and leaving the glove disc avoid damage; planted rival does not glide',()=>{
 for(const dodge of [true,false]){
  const [s,b]=setup();
  run(s,74);
  if(dodge)assert(press(s,'dodge'));
  run(s,32,dodge?[0,0]:[-1,0]);
  assert.equal(s.player.hp,120);
  assert.equal(s.events.find(e=>e.type==='executioner-contact').result,dodge?'dodged':'miss');
  assert.deepEqual([b.x,b.z],[0,0]);
 }
});
test('locked forearm disc rotates with the opponent',()=>{
 const p={x:0,z:1.22,r:.36},b={x:0,z:0,lock:[0,1]};
 assert(executionerTouches(b,p));
 assert(!executionerTouches({...b,lock:[1,0]},p));
});

test('the optional return extends only recovery, not the damage tick',()=>{
 const s=create([EXECUTIONER_RETURN]),b=spawn(s,0,{x:0,z:0});
 s.player.z=1.18;run(s,1);
 while(b.state==='windup')run(s,1);
 run(s,12);
 assert.equal(s.player.hp,102);
 assert.ok(Math.abs(executionerPhase(b)-40/30)<1e-6);
 while(b.state==='active')run(s,1);
 run(s,85);assert.equal(b.state,'recover');
 assert(executionerPhase(b)>2.9);
 s.player.z=2;run(s,6);assert.equal(b.state,'idle');
 assert.equal(executionerPhase(b),0);
});

test('opt-in stalk closes down a stationary target while the planted form waits',()=>{
 for(const mode of [EXECUTIONER_RETURN,EXECUTIONER_STALK]){
  const s=create([mode]),b=spawn(s,0,{x:0,z:0});s.player.z=3.1;
  run(s,119);
  if(mode===EXECUTIONER_RETURN){
   assert.equal(b.z,0);assert.equal(b.state,'idle');
  }else{
   assert.ok(Math.abs(b.z-1.872)<1e-6);
   assert.equal(b.state,'windup');assert.equal(s.player.hp,120);
   while(b.state==='windup')run(s,1);
   run(s,12);assert.equal(s.player.hp,102);
   assert.ok(Math.abs(executionerPhase(b)-40/30)<1e-6);
  }
 }
});

test('opt-in flank turn rotates 90 degrees in two steps, without translation',()=>{
 for(const sign of [-1,1]){
  const s=create([EXECUTIONER_TURN]),b=spawn(s,0,{x:0,z:0});
  s.player.x=sign*3;s.player.z=.25;
  run(s,1);assert.equal(b.state,'turn');assert.equal(b.turnSign,sign);
  run(s,47);assert.equal(b.state,'turn');assert.deepEqual([b.x,b.z],[0,0]);
  run(s,1);assert.equal(b.state,'idle');assert.deepEqual([b.x,b.z],[0,0]);
  assert(Math.abs(b.face[0]-sign)<1e-8&&Math.abs(b.face[1])<1e-8);
  const e=s.events.filter(e=>e.type==='executioner-turn-done');assert.equal(e.length,1);
  assert.deepEqual(e[0].heading,b.face);
 }
});

test('Bellows Break commits one fixed warning and one distinct release',()=>{
 for(const [want,hp] of [['hit',94],['miss',120],['dodged',120]]){
  const s=create([EXECUTIONER_BELLOWS]),b=spawn(s,0,{x:0,z:0});s.player.z=1.17;b.life=38;
  run(s,1);assert.equal(b.state,'windup');assert(b.bellows&&b.bellowsUsed);
  assert.deepEqual(b.mark,{x:0,z:BELLOWS_BREAK.offset});
  while(b.state==='windup')run(s,1);
  assert.equal(s.player.hp,120);
  if(want==='miss')s.player.x=-2;
  if(want==='dodged')assert(press(s,'dodge'));
  run(s,8);
  assert.equal(s.player.hp,hp);
  assert.equal(s.events.find(e=>e.type==='executioner-bellows-release').result,want);
  assert.ok(Math.abs(bellowsPhase(b)-1.2)<1e-6);
  run(s,70);
  assert.equal(s.events.filter(e=>e.type==='executioner-bellows-release').length,1);
  assert(!b.bellows);
 }
});
