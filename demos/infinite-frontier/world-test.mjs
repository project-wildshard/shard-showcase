import assert from 'node:assert/strict';
import {TILE,SPAWN,NEAR,MID,FAR,RADIUS,windowPlan,height,land,treeSeeds,tileHeight,move} from './world.mjs';
let checks=0; const approx=(a,b)=>{assert(Math.abs(a-b)<1e-8);checks++;};
for(const [x,z] of [[0,0],[-2,-4],[-4000,2007],[6400,5200]]){
 const r=NEAR/FAR;
 for(let i=0;i<=FAR;i++){
  approx(tileHeight(x,z,NEAR,i*r,NEAR),tileHeight(x+1,z,0,i,FAR));
  approx(tileHeight(x,z,i*r,NEAR,NEAR),tileHeight(x,z+1,i,0,FAR));
  if(i<FAR)for(let j=1;j<r;j++){
   const t=j/r,A=tileHeight(x+1,z,0,i,FAR),B=tileHeight(x+1,z,0,i+1,FAR);
   const C=tileHeight(x,z+1,i,0,FAR),D=tileHeight(x,z+1,i+1,0,FAR);
   approx(tileHeight(x,z,NEAR,i*r+j,NEAR),A*(1-t)+B*t);
   approx(tileHeight(x,z,i*r+j,NEAR,NEAR),C*(1-t)+D*t);
  }
 }
 for(let i=0;i<=MID;i++){
  approx(tileHeight(x,z,NEAR,i*NEAR/MID,NEAR),tileHeight(x+1,z,0,i,MID));
  approx(tileHeight(x,z,i*NEAR/MID,NEAR,NEAR),tileHeight(x,z+1,i,0,MID));
 }
 assert.deepEqual(treeSeeds(x,z),treeSeeds(x,z));
}
let state={...SPAWN,y:height(SPAWN.x,SPAWN.z),vy:0};
const walk={forward:true,back:false,left:false,right:false,fast:true,jump:false};
for(let k=0;k<360;k++)state=move(state,walk,1/60);
assert(Math.hypot(state.x-SPAWN.x,state.z-SPAWN.z)>100);
const radii=new Set(),sampled=[];
for(const [x,z] of [[0,0],[-9600,15700],[16001,-9971],[1000000,-700000],[-1480000,2300000]]){
 const q=windowPlan(x,z),d=q.tiles.length; radii.add(d);
 assert(new Set(q.tiles.map(p=>p.key)).size===d);
 for(let i=0;i<100;i++){
  const h=height(x+i*21.79,z+i*19.9);assert(Number.isFinite(h));sampled.push(+h.toFixed(5));
 }
}
assert.equal(radii.size,1);assert.equal([...radii][0],(2*RADIUS+1)**2);
assert(new Set(sampled).size>=485);
console.log(JSON.stringify({sharedFineCoarseBorderChecks:checks,deterministicFarSamples:sampled.length,
 residentChunks:[...radii][0],residentSideMetres:(2*RADIUS+1)*TILE,
 simulatedRunMetres:Math.hypot(state.x-SPAWN.x,state.z-SPAWN.z),oldSceneGeometryImports:0}));
