import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seraAthlete,seraLongRider,riderLegRings,dancerLegRings,dancerTorso} from './sera-athlete.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('the longer adult rider changes torso and limb shape without changing joint ring seams',()=>{
 const L=seraLongRider.height/1.8;
 assert(seraLongRider.legReach>seraAthlete.legReach&&seraLongRider.arm<seraAthlete.arm);
 assert.equal(CHARACTER_STYLES.SeraLongRider.face,CHARACTER_STYLES.SeraSaddlewing.face);
 assert.equal(CHARACTER_STYLES.SeraLongRider.ensemble,CHARACTER_STYLES.SeraSaddlewing.ensemble);
 const a=[[-.407*L,.048,.056,.008,0],[-.306*L,.067,.071,.007,0],[-.120*L,.081,.088,0,0],[.020*L,.088,.089,-.014,0]];
 const b=[[-.394*L,.033,.042,.004,0],[-.272*L,.038,.053,0,0],[-.126*L,.054,.071,-.003,0],[.014*L,.051,.055,.012,0]];
 const orig=dancerLegRings(a,b,L),next=riderLegRings(a,b,L);
 for(const i of [0,1]){assert.deepEqual(next[i][0],orig[i][0]);assert.deepEqual(next[i].at(-1),orig[i].at(-1));assert(next[i][3][1]<orig[i][3][1]);}
 assert(dancerTorso(.17,.326,.042,true,true)[2]<dancerTorso(.17,.326,.042,true,false)[2]);
});
