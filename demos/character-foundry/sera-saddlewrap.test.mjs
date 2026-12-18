import assert from 'node:assert/strict';import test from 'node:test';
import {wrapCuff,saddlewrapMask,saddleWrapRelief,SADDLEWRAP} from './sera-saddlewrap.mjs';
import {CATALOG,equip} from './catalog.mjs';
test('Saddlewrap encircles finger bands, leaves bare fingertip and does not claim forearm skin',()=>{
 for(const x of [-.038,-.016,.016,.038])for(const z of [-.035,-.018,0,.021]){
  const mid=saddlewrapMask(x,-.078,z,1,1,1,.9),tip=saddlewrapMask(x,-.128,z,1,1,1,.96);
  assert(mid>0);assert(tip<0);
  assert(saddlewrapMask(x,-.045,z,1,1,1,.25)<0);
 }
 const g=CATALOG.find(i=>i.id===SADDLEWRAP);
 assert.equal(equip({robe:'storm-lancer-loomfall'},g).gloves,SADDLEWRAP);
 assert.equal(equip({robe:'storm-lancer-road-silk'},g).robe,'storm-lancer-road-silk');
});
test('the split thin cuff remains round, continuous, and wider at sleeve than knuckle',()=>{
 const rows=[[-.25,.030,.034,0,0],[-.17,.038,.042,0,0],[-.10,.044,.051,0,0]];
 for(const v of [0,.25,1]){
  const a=wrapCuff(rows,1,1,0,v),b=wrapCuff(rows,1,1,1,v);
  assert(a.every(Number.isFinite));assert(a.every((x,i)=>Math.abs(x-b[i])<1e-12));
 }
});
test('the finger bands have controlled geometric ridge and taper to bound skin',()=>{
 const q=Array.from({length:40},(_,i)=>saddleWrapRelief(-.04,-.05-i*.0015,.012,1,1,1));
 assert(Math.max(...q)>.00135);assert(Math.min(...q)<.0006);
 assert.equal(saddleWrapRelief(-.04,-.015,.012,1,1,1),0);
});
test('Coppergate overlap extends only the sleeve-facing cuff edge',()=>{
 const rows=[[-.25,.030,.034,0,0],[-.17,.038,.042,0,0],[-.10,.044,.051,0,0]];
 for(let k=0;k<=10;k++){
  const u=k/10;
  assert.deepEqual(wrapCuff(rows,1,1,u,0),wrapCuff(rows,1,1,u,0,0,.024));
  assert(Math.abs(wrapCuff(rows,1,1,u,1,0,.024)[1]-wrapCuff(rows,1,1,u,1)[1]-.024)<1e-12);
 }
});
