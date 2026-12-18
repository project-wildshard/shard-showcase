import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {TIDEBONE_BOOT,tideboneLast,tideboneShaft} from './tidebone-overboot.mjs';
import {tuckShinRing} from './trouser-leg.mjs';
const rings=[[-.395,.033,.042,.004,0],[-.272,.038,.053,0,0],[-.126,.054,.071,-.003,0],[.014,.052,.055,.012,0]];
test('Tidebone fits either lower slot and uses a closed periodic last with distinct calf topline',()=>{
 const item=CATALOG.find(x=>x.id===TIDEBONE_BOOT);assert(item?.slot==='boots'&&item.variant);
 for(const pants of ['moon-cantor-after-dark-trousers','moon-cantor-sawtooth-skirt'])assert.deepEqual(equip({pants},item),{pants,boots:TIDEBONE_BOOT});
 for(const side of [-1,1]){
  for(let n=0;n<=40;n++){
   const v=n/40,last=u=>tideboneLast(u,v,side),shaft=u=>tideboneShaft(rings,side,1,u,v);
   for(const fn of [last,shaft])assert(fn(0).every((x,i)=>Number.isFinite(x)&&Math.abs(x-fn(1)[i])<1e-10));
  }
  assert(tideboneLast(.50,0,side)[2]>.145&&tideboneLast(0,0,side)[2]<-.04);
  assert(Math.abs(tideboneShaft(rings,side,1,.25,1)[1]-tideboneShaft(rings,side,1,.75,1)[1])>.075);
 }
 const cloth=[.05,.056,.004,.002];
 assert.strictEqual(tuckShinRing(rings,-.10,1,TIDEBONE_BOOT,cloth),cloth);
 assert(tuckShinRing(rings,-.33,1,TIDEBONE_BOOT,cloth)[0]<.041);
});
