import assert from 'node:assert/strict';
import {fieldMarket} from './frontier-market-field.mjs';
import {marketRoad} from './frontier-market-road.mjs';
import {groundAtWalk,noise} from './world.mjs';
import {shapeSkyrime,skyrimeSeat,skyrimeLocal} from './skyrime-glacial-trough.mjs';
const m=fieldMarket(-7,-9),r=marketRoad(m);assert(m?.x===-38350&&m.z===-49912&&Math.abs(m.y-141.4945429764128)<1e-8);
for(const q of [m,...r.points,{x:0,z:0},{x:74511,z:109000},{x:33271,z:-62348}]){
 assert(shapeSkyrime(q.x,q.z,130,noise)===130);
}
let low=Infinity,high=-Infinity,floor=0,samples=0;
for(let v=300;v<1440;v+=13)for(let u=-640;u<=640;u+=13){
 const p=skyrimeSeat(u,v),q=skyrimeLocal(p.x,p.z),y=groundAtWalk(p.x,p.z);
 assert(Math.abs(q.u-u)<1e-8&&Math.abs(q.v-v)<1e-8&&Number.isFinite(y));
 high=Math.max(high,y);low=Math.min(low,y);samples++;
 if(v>445&&v<1210&&Math.abs(u)<112&&y<158)floor++;
}
assert(samples>7500&&high-low>90&&floor>720);
console.log(JSON.stringify({samples,iceTongueSeats:floor,lowestGroundMetres:low,highestGroundMetres:high,originalMarketAndRoadExact:true}));
