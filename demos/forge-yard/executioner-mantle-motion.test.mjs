import test from 'node:test';
import assert from 'node:assert/strict';
import {forearmTuckWeight,advanceMantle,bindExecutionerMantle} from './executioner-mantle-motion.mjs';

test('the mantle rises into Bellows and trails the return instead of snapping',()=>{
 let shape=0;
 for(let i=0;i<6;i++)shape=advanceMantle(shape,1/60,'active',{bellows:true});
 assert(shape>.6&&shape<1);
 const recover=advanceMantle(shape,1/60,'recover',{bellows:true});
 assert(recover<shape&&recover>.16);
 for(let i=0;i<130;i++)shape=advanceMantle(shape,1/60,'idle');
 assert.equal(shape,0);
});

test('a complete knockdown clears the display-only morph on all garment pieces',()=>{
 const first={morphTargetDictionary:{MantleDrag:1},morphTargetInfluences:[.8,.7]};
 const second={morphTargetDictionary:{MantleDrag:0},morphTargetInfluences:[.4]};
 const unrelated={morphTargetDictionary:{Lid:0},morphTargetInfluences:[.5]};
 const binding=bindExecutionerMantle({traverse(f){[first,second,unrelated].forEach(f)}});
 assert.equal(binding.pieces,2);
 assert.equal(first.morphTargetInfluences[0],.8);
 const step=binding.step(.027,'turn');
 assert(step>0);
 assert.equal(first.morphTargetInfluences[1],step);
 assert.equal(second.morphTargetInfluences[0],step);
 assert.equal(binding.step(.025,'defeat'),0);
 assert.equal(first.morphTargetInfluences[1],0);
 assert.equal(second.morphTargetInfluences[0],0);
 assert.equal(unrelated.morphTargetInfluences[0],.5);
 assert.equal(bindExecutionerMantle({traverse(f){f(unrelated)}}),null);
});

test('only the ordinary crossing forearm lifts the authored collar',()=>{
 const key={strikeTime:.915};
 assert.equal(forearmTuckWeight('active',key),1);
 assert.equal(forearmTuckWeight('active',{...key,strikeWeight:.45}),.45);
 assert.equal(forearmTuckWeight('active',{...key,bellows:true}),0);
 assert.equal(forearmTuckWeight('defeat',key),0);
 assert.equal(forearmTuckWeight('windup',{strikeTime:.1}),0);
 assert.equal(forearmTuckWeight('recover',{strikeTime:1.55}),0);
 assert(forearmTuckWeight('windup',{strikeTime:.60})>0);
 assert(forearmTuckWeight('recover',{strikeTime:1.25})<1);
});
