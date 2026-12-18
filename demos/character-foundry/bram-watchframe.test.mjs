import test from 'node:test';
import assert from 'node:assert/strict';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {watchframeTorso,watchframeArms,watchframeLegs} from './bram-watchframe.mjs';

test('Bram alternate sculpts rather than scaling and retains the Bridgewatch wardrobe',()=>{
 const base=BODIES.Bram,study=BODIES.BramWatchframe;
 assert.equal(study.height,base.height);
 assert(study.shoulder>base.shoulder&&study.waist<base.waist);
 assert(study.upperArmLength>.237);
 const before=CHARACTER_STYLES.BramBridgewatch,after=CHARACTER_STYLES.BramWatchframe;
 for(const k of ['face','hair','boots','ensemble'])assert.equal(after[k],before[k]);
 assert.notEqual(after.body,before.body);
 assert(watchframeTorso(.177,.318,.070,true)[1]<-.005);
 assert(watchframeTorso(.113,.116,.059,true)[0]<-.005);
 assert(Math.hypot(...watchframeTorso(.042,.45,.065,true))<.0001);
 assert(watchframeArms(.046,.033,0,.20)[0]<.043);
 const [_,shin]=watchframeLegs(Array.from({length:4},(_,i)=>[i,.040,.041,0,0]),Array.from({length:4},(_,i)=>[i,.040,.041,0,0]));
 assert(shin[2][1]<shin[3][1]);
});
