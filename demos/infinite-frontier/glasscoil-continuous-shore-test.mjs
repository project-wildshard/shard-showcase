import assert from 'node:assert/strict';
import {glassCoilSeat,glassCoilLocal} from './glasscoil-caldera.mjs';
import {buildGlassShoreBeacons} from './glasscoil-shore-beacons.mjs';
import {glassCoilExpedition} from './glasscoil-expedition.mjs';
import {crosswindCruiseStep} from './frontier-crosswind-cruise.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const a=glassCoilSeat(-1028,-1578),goal=glassCoilExpedition.goals[1].mark;
let pos={...a,y:groundAtWalk(a.x,a.z),yaw:0,pitch:0,vy:0},q;
for(let i=0;i<550;i++){
 q=crosswindCruiseStep(pos,goal,.08,groundAtWalk);pos=q.s;
 assert(q.mode!=='blocked');
 if(q.mode==='arrival')break;
}
const near=glassCoilLocal(pos.x,pos.z),n=groundAtWalk(pos.x,pos.z),marks=buildGlassShoreBeacons();
assert(q.mode==='arrival'&&q.distance<44&&near.v>153&&Math.abs(near.u+550)<17&&n>WATER+4);
assert(marks.receipt.shoreBeacons===16&&marks.receipt.clearLane>=27.5);
console.log(JSON.stringify({simulatedGlideDisplacement:Math.hypot(a.x-pos.x,a.z-pos.z),landingAltitude:n,shoreMarkers:16,nextGameplay:'walk to waterline and swim'}));marks.dispose();
