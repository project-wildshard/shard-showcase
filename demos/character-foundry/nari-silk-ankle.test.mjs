import {test} from 'node:test';
import assert from 'node:assert/strict';
import {silkAnkleLast,silkAnkleShaft,SILK_ANKLE} from './nari-silk-ankle.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
test('The low silk ankle boot uses a lifted toe and independent finished heel',()=>{
 const toe=silkAnkleLast(.5,0,1),rear=silkAnkleLast(0,0,1);
 assert(toe[1]-rear[1]>.004);assert(toe[2]>.14&&rear[2]<-.055);
 for(let i=0;i<=20;i++)for(let j=0;j<=10;j++){
  const l=silkAnkleLast(i/20,j/10,-1),r=silkAnkleLast(1-i/20,j/10,1);
  assert(l.every(Number.isFinite));assert(Math.abs(l[0]+r[0])<1e-9);
 }
});
test('Lilac Step cinches to the supplied calf and remains an optional footwear slot',()=>{
 const fit=[[-.45,.030,.033,.002,0],[-.28,.045,.037,.002,0],[-.10,.048,.039,.003,0]];
 const wide=fit.map(([y,x,z,d,c])=>[y,x*1.21,z*1.14,d,c]);
 for(const u of [.12,.24,.63])assert(Math.abs(silkAnkleShaft(u,.66,1,wide,1)[0])>Math.abs(silkAnkleShaft(u,.66,1,fit,1)[0]));
 assert.equal(CATALOG.find(i=>i.id===SILK_ANKLE)?.slot,'boots');
 assert.notEqual(gradeLoadout('frost-shepherd',2,'robe')?.boots,SILK_ANKLE);
});
