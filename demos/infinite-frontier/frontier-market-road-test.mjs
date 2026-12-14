import assert from 'node:assert/strict';
import {fieldMarket} from './frontier-market-field.mjs';
import {marketRoad,roadSeat} from './frontier-market-road.mjs';
import {buildRoadMarkers} from './frontier-market-road-look.mjs';
import {WATER,groundAtWalk} from './world.mjs';
let count=0,support=0;
for(const cell of [[11,7],[5,-11],[12,17],[12,6],[10,10],[-7,-9],[-8,-6],[-12,5]]){
 const s=fieldMarket(...cell),r=marketRoad(s);if(!r)continue;
 const m=buildRoadMarkers(r);assert(m.receipt.waymarks>=2&&m.root.children.length===1&&r.grade<=.38);
 assert(r.pathMetres>80&&r.points.length<=46);
 for(let d=3;d<r.pathMetres-3;d+=1.6){
  const q=roadSeat(r,d);
  for(const v of [-1.6,0,1.6]){
   const f=groundAtWalk(q.x+v*Math.cos(q.yaw),q.z-v*Math.sin(q.yaw));assert(f>WATER+1.63);support++;
  }
 }
 m.dispose();count++;
}
const main=marketRoad(fieldMarket(11,7));
assert(count>=6&&main.pathMetres>314);
console.log(JSON.stringify({roads:count,supportSamples:support,fixtureMetres:main.pathMetres,fixturePeakNativeGrade:main.grade,terrainChanges:0}));
