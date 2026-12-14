import assert from 'node:assert/strict';
import {WATER,groundAtWalk,move} from './world.mjs';
import {brasswaterUV} from './brasswater-basin.mjs';
import {springEntry,springFloor,springAllows,nearSpringWheel} from './brasswater-spring-route.mjs';
import {buildSpringCourt} from './brasswater-spring-court.mjs';
const floor=(x,z)=>springFloor(x,z,groundAtWalk(x,z));
let s={...springEntry,y:floor(springEntry.x,springEntry.z),vy:0};const start=s;
const input={forward:true,back:false,right:false,left:false,fast:false,jump:false};
let switchAt=null;
for(let i=0;i<380;i++){
 s=move(s,input,.04,floor,springAllows);
 if(nearSpringWheel(s.x,s.z,s.y))switchAt=s;
 if(brasswaterUV(s.x,s.z).u>=-94.3)break;
}
assert(switchAt&&springAllows(switchAt,switchAt.x,switchAt.z));
const metres=Math.hypot(s.x-start.x,s.z-start.z),descend=switchAt.y-s.y;
assert(metres>131&&descend>11&&s.y>WATER);
const a=buildSpringCourt();assert(a.receipt.columns===14&&a.receipt.canopies===4&&a.receipt.paving>3500);
assert.equal(a.spring.state(),0);
for(let j=0;j<52;j++)a.spring.tick(j*.05,.05,true,760);
assert(a.spring.state()>.98);
console.log(JSON.stringify({routeMetres:metres,toShoreDescentMetres:descend,...a.receipt}));
