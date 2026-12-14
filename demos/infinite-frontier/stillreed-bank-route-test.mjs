import assert from 'node:assert/strict';
import {groundAtWalk,WATER,move} from './world.mjs';
import {stillreedBankRoute} from './stillreed-bank-route.mjs';
import {onCauseway} from './stillreed-causeway-field.mjs';
const r=stillreedBankRoute(),start=r.points[0],end=r.points.at(-1),mouth=onCauseway(-215);
assert(r.length>660&&r.grade<.34&&r.descent>21&&Math.hypot(end.x-mouth.x,end.z-mouth.z)<.016);
let p={...start,yaw:0,pitch:0,vy:0},steps=0;
const input={forward:true,back:false,left:false,right:false,fast:false,jump:false};
for(const t of r.points.slice(1)){
 for(let i=0;i<500&&Math.hypot(p.x-t.x,p.z-t.z)>.46;i++){
  const d=Math.hypot(p.x-t.x,p.z-t.z);p.yaw=Math.atan2(t.x-p.x,t.z-p.z);
  p=move(p,input,Math.min(.04,d/6.9),groundAtWalk);
  assert(p.y>WATER+.55&&Math.abs(p.y-groundAtWalk(p.x,p.z))<.61);steps++;
 }
 assert(Math.hypot(p.x-t.x,p.z-t.z)<.49);
}
console.log(JSON.stringify({dryNativeSteps:steps,approachMetres:r.length,nativeGrade:r.grade,joinsWestLanding:true}));
