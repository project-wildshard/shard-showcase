import assert from 'node:assert/strict';
import {SAIL_SPEED,STORM_SPEED,sailStep,makeSurveySail} from './survey-sail.mjs';
import {groundAtWalk,windowPlan,SPAWN} from './world.mjs';
let s={...SPAWN,y:groundAtWalk(SPAWN.x,SPAWN.z),vy:0},states=new Set();
const start={...s},i={forward:true,back:false,right:false,left:false,fast:true,climb:true,descend:false};
for(let j=0;j<3200;j++){
 const u=sailStep(s,{...i,climb:j<130},1/60,groundAtWalk);
 assert(Number.isFinite(u.y)&&u.y>=groundAtWalk(u.x,u.z)+1.99);
 const p=windowPlan(u.x,u.z);assert.equal(p.tiles.length,121);states.add(p.cx+':'+p.cz);s=u;
}
const distance=Math.hypot(s.x-start.x,s.z-start.z);assert(STORM_SPEED>=SAIL_SPEED*2&&distance>5900&&states.size>20);
const d=sailStep(s,{...i,forward:false,climb:false,descend:true},.06,groundAtWalk);
assert(d.y<s.y&&s.x===d.x&&s.z===d.z);
assert(makeSurveySail().children.length===4);
console.log(JSON.stringify({distance,visited:states.size,absoluteElevation:s.y,clientInputOnly:true}));
