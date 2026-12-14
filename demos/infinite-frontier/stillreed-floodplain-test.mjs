import assert from 'node:assert/strict';
import {stillreedSeat,stillreedLocal,stillreedWater,floodedStillreed} from './stillreed-floodplain.mjs';
import {fieldMarket,marketGround} from './frontier-market-field.mjs';
import {marketRoad} from './frontier-market-road.mjs';
import {groundAtWalk,WATER,noise} from './world.mjs';
const m=fieldMarket(12,17),r=marketRoad(m);
assert(m.x===74511&&m.z===109000&&Math.abs(m.y-34.26898284390363)<1e-8);
let wet=0,bank=0;
for(let v=240;v<=990;v+=10)for(let u=-430;u<=430;u+=10){
 const p=stillreedSeat(u,v),a=stillreedLocal(p.x,p.z),h=groundAtWalk(p.x,p.z);
 assert(Math.abs(a.u-u)<1e-8&&Math.abs(a.v-v)<1e-8);
 const h2=marketGround(m,u,v);assert(Math.abs(h-h2)<1e-8);
 if(h<WATER)wet++;else if(h<WATER+2.0)bank++;
}
for(const p of [m,...r.points])assert(floodedStillreed(p.x,p.z,33,noise)===33&&stillreedWater(p.x,p.z)===0);
assert(wet>1600&&bank>700);
console.log(JSON.stringify({wetGridCells:wet,shallowBankSamples:bank,totalGrid:76*87,exchangeAndRoadPreserved:true}));
