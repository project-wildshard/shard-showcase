import assert from 'node:assert/strict';
import {solveRussetCliff,cliffPathSeat} from './russet-cliff-path.mjs';
import {packCliffMask} from './russet-cliff-path-look.mjs';
import {groundAtWalk,WATER,move} from './world.mjs';
const r=solveRussetCliff();
assert(r.length>550&&r.length<600&&r.rise>68&&r.grade<.42);
const map=packCliffMask(r),a=r.points[0];
let q={...a,yaw:0,pitch:0,vy:0},checks=0,pathPixels=0;
for(const k of map.data)if(k>127)pathPixels++;
assert(pathPixels>1700&&pathPixels<17000);
const input={forward:true,back:false,left:false,right:false,jump:false,fast:true};
for(let k=1;k<r.points.length;k++){
 const goal=r.points[k];
 for(let i=0;i<620&&Math.hypot(q.x-goal.x,q.z-goal.z)>.5;i++){
  const d=Math.hypot(q.x-goal.x,q.z-goal.z);q.yaw=Math.atan2(goal.x-q.x,goal.z-q.z);
  q=move(q,input,Math.min(.047,d/19),groundAtWalk);
  assert(q.y>WATER&&Math.abs(q.y-groundAtWalk(q.x,q.z))<.46);checks++;
 }
 assert(Math.hypot(q.x-goal.x,q.z-goal.z)<.52);
}
const bound=map.bounds;
for(let i=2;i<r.length;i+=3){
 const p=cliffPathSeat(r,i),x=Math.floor((p.x-bound.x)/bound.z*256),z=Math.floor((p.z-bound.y)/bound.w*256);
 assert(map.data[x+z*256]>145);
}
map.tex.dispose();
console.log(JSON.stringify({pureNativeMovementSteps:checks,pathLength:r.length,verticalGain:r.rise,maxGrade:r.grade,pathPixels}));
