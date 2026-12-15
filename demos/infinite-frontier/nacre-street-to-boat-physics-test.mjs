import assert from 'node:assert/strict';
import {nacreSaltMarketEntry,NACRE_MARKET_LEDGER,marketDeckSeat,nacreMarketAllows,nacreMarketCanRead} from './nacre-salt-market-field.mjs';
import {landingJetties,nacreJettySeat,nacreJettyFloor,nacreJettyClear} from './nacre-landing-jetty-field.mjs';
import {nacreSkiffDocks,nacreSkiffCanBoard} from './nacre-coast-skiff-route.mjs';
import {groundAtWalk,move} from './world.mjs';
const a=landingJetties[0],d=nacreSkiffDocks[0],start=nacreSaltMarketEntry(),route=[marketDeckSeat(-1532,0),marketDeckSeat(-1518,0),marketDeckSeat(-1508,-10.6),marketDeckSeat(-1515,-22),nacreJettySeat(a,105),nacreJettySeat(a,51),nacreJettySeat(a,5),nacreJettySeat(a,-70),d.foot];
let p={...start,y:groundAtWalk(start.x,start.z),vy:0},total=0;
for(const [i,goal] of route.entries()){
 let e=15,k=0,stalled=0;
 for(;k<3400;k++){
  e=Math.hypot(goal.x-p.x,goal.z-p.z);if(e<(i===2?.32:i===8?.25:2.1))break;
  const yaw=Math.atan2(goal.x-p.x,goal.z-p.z),old=p,h=p.y;
  p=move({...p,yaw},{forward:true,back:false,left:false,right:false,jump:false,fast:e>12},.037,(x,z)=>nacreJettyFloor(x,z,groundAtWalk(x,z),h), (s,x,z)=>nacreJettyClear(s,x,z)&&nacreMarketAllows(s,x,z));
  const step=Math.hypot(p.x-old.x,p.z-old.z);total+=step;stalled=step<.01?stalled+1:0;
  if(stalled>180)break;
 }
 assert(e<2.15,JSON.stringify({i,e,k,stalled,p}));
 if(i===2)assert(nacreMarketCanRead(p,groundAtWalk(NACRE_MARKET_LEDGER.x,NACRE_MARKET_LEDGER.z)));
}
assert(nacreSkiffCanBoard(p,0));
console.log(JSON.stringify({walkedMetres:total,waypoints:route.length,canBoard:true}));
