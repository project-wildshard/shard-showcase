import test from 'node:test';
import assert from 'node:assert/strict';
import {EVENRILL,draftEvenrill,evenrillRim} from './liora-evenrill.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
const b={waist:.112,chest:.17,hip:.16,depth:1};
test('Evenrill is optional with shaped, connected wrap neckline',()=>{
 assert.equal(CATALOG.find(x=>x.id===EVENRILL)?.slot,'body');
 assert(!Object.values(gradeLoadout('mirror-duelist',1)).includes(EVENRILL));
 assert(evenrillRim(.6,1)>evenrillRim(0,1)+.030);
});
test('Independent warp uses measured crest to span rather than redraw underbust hollow',()=>{
 const profile=(a,y)=>.080+.060*Math.exp(-(((y-.213)/.031)**2));
 const hollow=(a,y)=>profile(a,y)-.022*Math.exp(-(((y-.159)/.013)**2));
 const p=draftEvenrill(b,1,profile),q=draftEvenrill(b,1,hollow);
 const c=v=>q(.5,v);
 for(let v=.20;v<.93;v+=.008)assert(Math.abs(c(v+.008)[2]-c(v)[2])<.005);
 const mid=(.159-.025)/(evenrillRim(0,1)-.025);
 assert(Math.abs(p(.5,mid)[2]-q(.5,mid)[2])<.008);
 assert(q(.5,mid)[2]-.015>hollow(0,.159)+.024);
});
