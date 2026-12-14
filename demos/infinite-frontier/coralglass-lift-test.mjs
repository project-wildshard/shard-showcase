import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {buildWindGarden} from './coralglass-wind-garden.mjs';
import {duneLiftEntry,canTurnLift,windLiftY,windLiftAllows,stepWindLift,onSkyDeck,stroke} from './coralglass-lift-route.mjs';
let h={h:0,v:0};
let s={...duneLiftEntry,y:groundAtWalk(duneLiftEntry.x,duneLiftEntry.z),vy:0};
const under=(x,z)=>windLiftY(x,z,groundAtWalk(x,z),s.y,h.h),allow=(p,x,z)=>windLiftAllows(p,x,z,h.h);
const basic={forward:false,back:false,right:false,left:false,fast:false,jump:false};
assert(!canTurnLift(s.x,s.z,s.y,h.h));
for(let i=0;i<145&&!canTurnLift(s.x,s.z,s.y,h.h);i++)s=move(s,{...basic,forward:true,fast:true},.04,under,allow);
assert(canTurnLift(s.x,s.z,s.y,h.h));const entered=s;
let fastest=0;
for(let j=0;j<220;j++){
 h=stepWindLift(h,true,.04);fastest=Math.max(fastest,Math.abs(h.v));s=move(s,basic,.04,under,allow);
}
assert(h.h===stroke&&fastest>2&&fastest<=3.18&&Math.abs(s.y-entered.y-stroke)<1e-10);
for(let i=0;i<27;i++)s=move(s,{...basic,right:true},.026,under,allow);
assert(onSkyDeck(s.x,s.z,s.y));
for(let j=0;j<220;j++)h=stepWindLift(h,false,.04);
assert(h.h===0);
const a=buildWindGarden();a.update(10,stroke);assert(a.receipt.wovenSails===5&&a.receipt.stoneArches===4);
console.log(JSON.stringify({approachMetres:Math.hypot(entered.x-duneLiftEntry.x,entered.z-duneLiftEntry.z),liftMetres:s.y-entered.y,maxCarriageSpeed:fastest,walkableObservationDeck:true,...a.receipt}));
