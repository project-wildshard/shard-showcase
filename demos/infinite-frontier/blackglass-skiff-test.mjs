import assert from 'node:assert/strict';
import {WATER,groundAtWalk,move} from './world.mjs';
import {quay,dockEntry,berth,quaySurface,canEmbark,canDisembark,hullAdmissible,skiffStep} from './blackglass-skiff-route.mjs';
import {makeBlackglassPier,makeBlackglassSkiff} from './blackglass-skiff.mjs';

const h=groundAtWalk,floor=(x,z)=>quaySurface(x,z,h(x,z)),depth=WATER-h(berth.x,berth.z);
assert(depth>8&&hullAdmissible(berth.x,berth.z,quay.yaw,h));
let lander={...dockEntry,y:floor(dockEntry.x,dockEntry.z),vy:0};
assert(!canEmbark(lander.x,lander.z,lander.y));
const inputs={forward:true,back:false,left:false,right:false,jump:false,fast:false};
for(let i=0;i<305&&!canEmbark(lander.x,lander.z,lander.y);i++)lander=move(lander,inputs,.040,floor);
assert(canEmbark(lander.x,lander.z,lander.y));
const start={...berth,bearing:quay.yaw,yaw:quay.yaw,pitch:-.20,y:WATER,vesselSpeed:0};
let s=start,bounces=0,maxDepth=0;
for(let i=0;i<1200;i++){
 const next=skiffStep(s,{...inputs,fast:true},.04,h,i*.04);
 if(next.vesselSpeed===0)bounces++;
 assert(hullAdmissible(next.x,next.z,next.bearing,h));
 assert(Math.abs(next.y-WATER)<.12);
 maxDepth=Math.max(maxDepth,WATER-h(next.x,next.z));
 s=next;
}
const m=Math.hypot(s.x-start.x,s.z-start.z);
assert(m>690&&m<800&&bounces>5);
assert(canDisembark(start.x,start.z,0)&&!canDisembark(start.x,start.z,12)&&!canDisembark(s.x,s.z,0));
const a=skiffStep({...start,x:s.x-100,z:s.z+173,vesselSpeed:8},{...inputs,right:true,fast:false},.045,h,55);
assert(a.bearing!==s.bearing&&a.bearing>start.bearing);
const assets=[makeBlackglassPier(),makeBlackglassSkiff().root];let meshes=0;for(const r of assets)r.traverse(o=>{if(o.isMesh)meshes++;});
assert(meshes>150);
console.log(JSON.stringify({portWalkMetres:Math.hypot(lander.x-dockEntry.x,lander.z-dockEntry.z),skiffDepthAtBerth:depth,sailUntilShoalMetres:m,drivenSteps:1200,shoreStops:bounces,maxDepth,meshes}));
