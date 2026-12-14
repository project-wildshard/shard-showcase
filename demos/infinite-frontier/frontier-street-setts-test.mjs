import assert from 'node:assert/strict';
import {seatStreetSetts} from './frontier-street-setts.mjs';
import {fieldMarket} from './frontier-market-field.mjs';
import {buildMarketExchange} from './frontier-field-market.mjs';
let count=0,distinct=new Set();
for(const c of [[11,7],[5,-11],[12,17],[-7,-9]]){
 const m=fieldMarket(...c);
 if(!m)continue;
 const s=seatStreetSetts(m.seed);assert.deepEqual(s,seatStreetSetts(m.seed));assert(s.length>360&&s.length<460);
 for(const p of s){
  const A=p.vertices.reduce((v,a,i)=>{const b=p.vertices[(i+1)%p.vertices.length];return v+a[0]*b[1]-a[1]*b[0];},0)*.5;
  assert(Number.isFinite(A)&&A>.015&&A<1.45);
  distinct.add(p.vertices.length);count++;
 }
}
const m=fieldMarket(11,7),a=buildMarketExchange(m,true).receipt,b=buildMarketExchange(m).receipt;
assert(a.stones===200&&b.stones===389&&distinct.size>=5&&a.wares===b.wares&&a.drawBatches===b.drawBatches);
console.log(JSON.stringify({seatedIrregularPieces:count,polygonVertexCounts:[...distinct].sort(),fixturesAtRusset:b.stones,marketStallsUnchanged:true,drawBatchesUnchanged:true}));
