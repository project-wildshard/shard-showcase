import assert from 'node:assert/strict';
import {fieldMarket,marketLocal} from './frontier-market-field.mjs';
import {marketRoad} from './frontier-market-road.mjs';
import {packAnimalAt,nearPack} from './frontier-pack-route.mjs';
import {makePackTrain} from './frontier-pack-train.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const m=fieldMarket(11,7),r=marketRoad(m),train=makePackTrain(m,r);
const start=train.status();assert(start.actors===4&&start.skinnedAnimals===3&&start.attachedLoads===3);
let seated=0;
for(let t=0;t<244;t+=.43)for(let j=-1;j<=3;j++){
 const a=packAnimalAt(r,m,j,t);assert(a.y===groundAtWalk(a.x,a.z)&&a.y>WATER+1.60);seated++;
}
for(let i=0;i<560;i++)train.frame(i*.05,.05);
const a=train.status();
assert(a.first.along<0&&Math.hypot(a.first.x-start.first.x,a.first.z-start.first.z)>55);
const q=marketLocal(m,a.first.x,a.first.z);assert(q.v> -3.0);
const fake={...a.first,x:a.first.x+1};assert(nearPack([a.first],fake,a.first.x,a.first.z)&&!nearPack([a.first],fake,fake.x+.5,fake.z));
train.dispose();
console.log(JSON.stringify({nativeSeatings:seated,animals:start.skinnedAnimals,cargoAttachedToBones:start.attachedLoads,walksIntoMarket:true,metres:Math.abs(start.first.along-a.first.along)}));
