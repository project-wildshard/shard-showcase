import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {buildSkyshardReach} from './skyshard-reach.mjs';
import {skyIslands,skyWorld,skyLandingFor,skyDeckAt,skyMark,nearSkyMark,skyLandSeat} from './skyshard-reach-field.mjs';
const native=(x,z)=>groundAtWalk(x,z);
for(const f of skyIslands){
 const p=skyWorld(f,0,0),h=native(p.x,p.z);
 assert(f.y-h>43);
 const cap=skyLandingFor(p.x,p.z,h,f.y+4);
 assert(cap>f.y&&skyDeckAt(p.x,p.z,cap));
 assert.equal(skyLandingFor(p.x,p.z,h,f.y-24),h);
}
let p={...skyLandSeat,y:skyLandingFor(skyLandSeat.x,skyLandSeat.z,native(skyLandSeat.x,skyLandSeat.z),352),yaw:Math.PI*.5,pitch:0,vy:0};
const start=p;
for(let i=0;i<170&&!nearSkyMark(p.x,p.z,p.y);i++)p=move(p,{forward:true,back:false,fast:false,left:false,right:false,jump:false},.043,(x,z)=>skyLandingFor(x,z,native(x,z),p.y));
assert(nearSkyMark(p.x,p.z,p.y));
const s=buildSkyshardReach();s.update(2.55,570,true);
assert(s.receipt.islands===8&&p.y-native(p.x,p.z)>230);
console.log(JSON.stringify({walkMetres:Math.hypot(p.x-start.x,p.z-start.z),topAboveGround:p.y-native(p.x,p.z),...s.receipt}));
