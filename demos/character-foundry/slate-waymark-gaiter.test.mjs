import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {WAYMARK_GAITERS,waymarkCorsetPoint} from './slate-waymark-gaiter.mjs';
test('Slate can equip the pouch gaiters without replacing his coat or face',()=>{
 const base=CHARACTER_STYLES.Slate,alt=CHARACTER_STYLES.SlateWaymark,entry=CATALOG.find(row=>row.id===WAYMARK_GAITERS);
 for(const k of ['body','face','hair','ensemble'])assert.equal(base[k],alt[k]);
 assert.equal(entry.slot,'boots');assert(entry.variant);assert.equal(alt.boots,entry.id);
 assert.deepEqual(equip({robe:base.ensemble,boots:base.boots},entry),{robe:base.ensemble,boots:entry.id});
});
test('leather belt closes around fitted boot shaft with positive radial clearance',()=>{
 const at=(a,v,d=0)=>waymarkCorsetPoint(a,v,1.02,d);
 for(const v of [.12,.50,.90]){
  const a=at(0,v),b=at(2*Math.PI,v);assert(Math.hypot(...b.map((x,i)=>x-a[i]))<1e-8);
  for(let j=0;j<28;j++){
   const bearing=j*2*Math.PI/27,p=at(bearing,v),q=at(bearing,v,.010);
   assert(p.every(Number.isFinite)&&q.every(Number.isFinite));
   assert(Math.hypot(q[0]-p[0],q[2]-p[2])>.00999);
  }
 }
});
test('pouch belt reads the actual leg scale, not a fixed male cylinder',()=>{
 const y0=-.39,y1=-.16,L=1.02;
 const narrow=[[y0,.044,.052,.003,0],[y1,.053,.061,.001,0]];
 const wide=[[y0,.056,.061,.009,0],[y1,.073,.078,.004,0]];
 const left=waymarkCorsetPoint(Math.PI/2,.82,L,.007,narrow),right=waymarkCorsetPoint(Math.PI/2,.82,L,.007,wide);
 assert(right[0]-left[0]>.015);assert(right.every(Number.isFinite));
});
