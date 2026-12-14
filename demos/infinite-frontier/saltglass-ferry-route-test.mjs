import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {saltglassLocal} from './saltglass-archipelago-field.mjs';
import {skiffStep} from './blackglass-skiff-route.mjs';
import {saltglassReady,saltglassDocks,saltglassBearings,saltglassFerryFloor,saltglassAtDock,saltglassMooring,saltglassHull,buildSaltglassLanding} from './saltglass-ferry-route.mjs';
assert(saltglassReady(0)&&saltglassReady(1));
for(let journey=0;journey<2;journey++){
 const a=saltglassDocks[journey],b=saltglassDocks[1-journey],yaw=saltglassBearings[journey];
 let s={x:a.x,z:a.z,y:WATER,yaw,bearing:yaw,vesselSpeed:0,vesselRudder:0},n=0;
 for(;n<2000;n++){
  s=skiffStep(s,{forward:true,fast:true,left:false,right:false,back:false},.047,groundAtWalk,n*.047,saltglassHull);
  if(saltglassMooring(s)===1-journey)break;
 }
 assert(n<2000&&Math.hypot(s.x-b.x,s.z-b.z)<5.2&&Math.hypot(s.x-a.x,s.z-a.z)>714);
 const y=saltglassFerryFloor(b.foot.x,b.foot.z,groundAtWalk(b.foot.x,b.foot.z),8.15);
 assert(saltglassAtDock(1-journey,b.foot.x,b.foot.z,journey?8.12:y));
}
const land=buildSaltglassLanding();assert(land.supports>25);
land.dispose();
console.log(JSON.stringify({berthGapMetres:718,bothDirectionsMoorable:true,eastLandingSupports:land.supports}));
