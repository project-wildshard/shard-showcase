import {test} from 'node:test';
import assert from 'node:assert/strict';
import {nariPelvisDelta,inkpetalWaistOwner} from './nari-pelvis.mjs';
test('posterior pelvic surfaces refine muscle and crest separately without widening the girdle',()=>{
 const d=nariPelvisDelta(.073,-.047,-.105,1),c=nariPelvisDelta(.127,.030,-.085,1);
 assert(d[2]<-.006&&d[1]>.004);assert(c[0]<-.003);
 assert.equal(nariPelvisDelta(-.127,.030,-.085,1)[0],-c[0]);
 assert(nariPelvisDelta(.05,.02,.095,1).every(v=>v===0));
 assert(nariPelvisDelta(.11,.151,-.086,1).every(v=>v===0));
});
test('only the covered rear waist belongs to the Inkpetal yoke, not front skin or hands',()=>{
 assert(inkpetalWaistOwner(.13,.033,-.08,1,1)>0);
 assert(inkpetalWaistOwner(.10,.067,-.08,1,1)<0);
 assert(inkpetalWaistOwner(.13,.025,.088,1,1)<0);
 assert(inkpetalWaistOwner(.15,.025,-.08,.05,1)<0);
});
