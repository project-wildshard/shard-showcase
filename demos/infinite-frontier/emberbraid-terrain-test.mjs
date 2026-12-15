import assert from 'node:assert/strict';
import {emberBraidHeight,emberBraidZone,emberSeat,emberRimPoint,emberBranches,EMBERBRAID} from './emberbraid-fan-field.mjs';
import {groundAtWalk,WATER,noise} from './world.mjs';
import {continentalLandmarks} from './frontier-atlas-model.mjs';
import {gradedRoutes} from './frontier-graded-routes.mjs';
const y=p=>groundAtWalk(p.x,p.z);
const checks=[];
for(let s=-10000;s<=10000;s+=400){
 const channels=emberBranches(s).filter(q=>q.w>19);
 assert(y(emberSeat(s,channels[0].v))<WATER-2);
 for(const q of channels)assert(y(emberSeat(s,q.v))<WATER-1.5,JSON.stringify({s,q}));
 if(Math.abs(s)<4380)assert(y(emberRimPoint(s))>94);
 checks.push(channels.length);
}
assert(checks.includes(3));
for(const p of [emberSeat(-15000,0),emberSeat(0,7000),{x:0,z:0}]){
 assert(emberBraidZone(p.x,p.z)===0&&emberBraidHeight(p.x,p.z,11,noise)===11);
}
const road=gradedRoutes.find(q=>q.id==='atlas-emberbraid-east-rim');
assert(road.length>9000&&continentalLandmarks.some(x=>x.id==='emberbraid-fan'));
console.log(JSON.stringify({wetCoreLength:20000,rimRouteMetres:road.length,threeDistributaries:checks.includes(3),sampledSections:checks.length,noChangeOutside:true}));
