import test from 'node:test';
import assert from 'node:assert/strict';
import {FERNBANK,fernbankWrap} from './liora-fernbank.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
const torso={hip:.152,waist:.111,depth:1.04};
test('Fernbank is a separate bottom slot with closed overlap but open low vent',()=>{
 assert.equal(CATALOG.find(it=>it.id===FERNBANK)?.slot,'pants');
 assert(!Object.values(gradeLoadout('thornrunner',1)).includes(FERNBANK));
 const angle=(u,v)=>{const [x,,z]=fernbankWrap(torso,1,u,v);return Math.atan2(x,z-.016);};
 assert(angle(1,.002)-angle(0,.002)>.19);
 assert(angle(1,1)-angle(0,1)<-.01);
 assert(Math.abs(fernbankWrap(torso,1,.215,1)[1]-fernbankWrap(torso,1,.665,1)[1])>.024);
});
test('The top is anchored and the fabric follows local thigh motion without widening the opposite side',()=>{
 const state={phase:2.23,walk:true,envelope:a=>Math.sin(a)>.75?.242:0};
 assert.deepEqual(fernbankWrap(torso,1,.21,0,state),fernbankWrap(torso,1,.21,0,{phase:0,walk:false}));
 const [x,,z]=fernbankWrap(torso,1,.19,.78,state);
 assert(Math.abs(Math.hypot(x,z-.016)-.2476)<1e-7);
 const steady={...state,envelope:()=>0};
 assert.deepEqual(fernbankWrap(torso,1,.62,.78,state),fernbankWrap(torso,1,.62,.78,steady));
});
