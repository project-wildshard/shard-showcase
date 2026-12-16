import test from 'node:test';
import assert from 'node:assert/strict';
import {aimIris} from './eye-aim.mjs';
const aim=(x,y,z,eye,naturalX=.03,naturalY=.016)=>
 aimIris(x,y,z,eye,.011,naturalX,naturalY,{set:(a,b)=>[a,b]});
test('eye aim converges at a close viewer without locking at profile or rear',()=>{
 const left=aim(0,.015,.46,-.0308),right=aim(0,.015,.46,.0308);
 assert(left[0]>0&&right[0]<0);
 assert.deepEqual(aim(.9,.01,.09,.031),[.03,.016]);
 assert.deepEqual(aim(0,.01,-.44,.031),[.03,.016]);
 assert(aim(.6,.15,.51,.031).every(x=>Math.abs(x)<.17));
});
