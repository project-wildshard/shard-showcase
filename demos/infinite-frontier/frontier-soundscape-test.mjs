import assert from 'node:assert/strict';
import {soundscapeProfile,advanceSoundGait,makeFrontierSoundscape} from './frontier-soundscape.mjs';
const dry=soundscapeProfile({speed:3,altitude:0,mode:'walking'}),wet=soundscapeProfile({speed:2,mode:'swim',nearWater:1});
const sail=soundscapeProfile({speed:95,altitude:800,mode:'sail'});
assert(wet.surf>dry.surf&&wet.windCut<dry.windCut&&sail.wind>4*wet.wind);
assert.equal(wet.strike,'water');assert.equal(dry.strike,'stone');
const no=makeFrontierSoundscape({Audio:null});assert(!await no.set(true));assert(!no.state().enabled);
for(const [mode,step] of [['walking',dry.stride],['swim',wet.stride]]){
 let carry=0,kicks=0;
 for(let n=0;n<1000;n++){
  const x=advanceSoundGait(carry,.017,{mode,grounded:true,stride:step});carry=x.carry;kicks+=x.kicks;
 }
 assert.equal(kicks,Math.floor(17/step));
 assert.deepEqual(advanceSoundGait(carry,38,{mode,grounded:true,stride:step}),{carry:0,kicks:0});
}
console.log({dry,wet,sail});
