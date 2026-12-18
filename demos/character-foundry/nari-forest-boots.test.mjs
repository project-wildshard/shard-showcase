import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BELLGROVE_BOOTS,bellgroveLast,bellgroveShaft} from './nari-forest-boots.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
test('Bellgrove left and right toes mirror and taper; the cap turns up without enlarging the heel',()=>{
 for(let i=0;i<=32;i++)for(let j=0;j<=20;j++){
  const a=bellgroveLast(i/32,j/20,-1),b=bellgroveLast(1-i/32,j/20,1);
  assert(a.every(Number.isFinite));assert(Math.abs(a[0]+b[0])<1e-8);assert(Math.abs(a[1]-b[1])<1e-8);
 }
 assert(bellgroveLast(.5,0,1)[1]>bellgroveLast(0,0,1)[1]+.005);
});
test('Bellgrove shaft follows supplied shin dimensions, seam is periodic, catalog variant stays optional',()=>{
 const small=[[-.45,.035,.027,.002,0],[-.28,.042,.033,.002,0],[-.15,.049,.040,.001,0]];
 const big=small.map(([y,x,z,d,c])=>[y,1.18*x,1.19*z,d,c]);
 for(const t of [0,.3,.78,1]){
  const a=bellgroveShaft(0,t,1,small,1),b=bellgroveShaft(1,t,1,small,1);
  assert(a.every((x,j)=>Math.abs(x-b[j])<1e-9));
  assert(bellgroveShaft(.75,t,1,big,1)[0]>bellgroveShaft(.75,t,1,small,1)[0]);
 }
 assert.equal(CATALOG.find(x=>x.id===BELLGROVE_BOOTS)?.slot,'boots');
 assert.notEqual(gradeLoadout('frost-shepherd',2,'robe')?.boots,BELLGROVE_BOOTS);
});
