import assert from 'node:assert/strict';
import {fieldMarket} from './frontier-market-field.mjs';
import {marketRoad} from './frontier-market-road.mjs';
import {groundAtWalk,noise} from './world.mjs';
import {cinderBasinHeight,cinderBasinSeat,cinderBasinLocal} from './cinder-basin-field.mjs';
const s=fieldMarket(5,-11),r=marketRoad(s);
assert(s.x===33271&&s.z===-62348&&Math.abs(s.y-43.21453145503011)<1e-9);
for(const p of [s,...r.points,{x:0,z:0},{x:73044,z:47366},{x:74511,z:109000}]){
 assert(cinderBasinHeight(p.x,p.z,53,noise)===53);
}
let max=0,min=1e5,points=0,galleryFloor=0;
for(let v=310;v<1050;v+=11)for(let u=-450;u<=450;u+=11){
 const p=cinderBasinSeat(u,v),q=cinderBasinLocal(p.x,p.z),y=groundAtWalk(p.x,p.z);
 assert(Math.abs(u-q.u)<1e-8&&Math.abs(v-q.v)<1e-8&&Number.isFinite(y));points++;
 max=Math.max(max,y);min=Math.min(min,y);
 if(Math.abs(u)<100&&v>480&&v<810&&y<55&&y>13)galleryFloor++;
}
assert(max>188&&points>5000&&galleryFloor>350);
console.log(JSON.stringify({points,shapedTerrainHeightRange:[min,max],galleryFloor,marketRoadPreserved:true}));
