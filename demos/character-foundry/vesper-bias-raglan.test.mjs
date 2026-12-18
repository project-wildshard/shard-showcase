import test from 'node:test';
import assert from 'node:assert/strict';
import {raglanCut,raglanEase,RAGLAN_WOOL} from './vesper-bias-raglan.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('Bias Raglan tapers the crown and keeps neck center, wrist and original lower look independent',()=>{
 const L=.9544;
 const base=raglanEase(.181,.341*L,.064,.56,.06,.0,L);
 assert(base[1]<-.011);
 assert(raglanEase(0,.358*L,.049,.02,-.02,.4,L).every(v=>Math.abs(v)<.0001));
 assert(raglanCut(.155,.31,.074,.50,-.03,L)>0);
 assert(raglanCut(.155,.18,.07,.81,-.225,L)<0);
 const a=raglanEase(.19,.177*L,.050,.89,-.019,0,L),b=raglanEase(.19,.177*L,.050,.89,-.019,.65,L);
 assert(Math.abs(a[2]-b[2])>.0001);
 assert.equal(RAGLAN_WOOL,0x302d39);
 assert.notEqual(CHARACTER_STYLES.VesperWrap.ensemble,CHARACTER_STYLES.VesperBiasRaglan.ensemble);
});
