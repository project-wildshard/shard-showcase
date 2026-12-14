import assert from 'node:assert/strict';
import {groundAtWalk,WATER,move} from './world.mjs';
import {onRookery,localRookery,walkRookeryY,rookeryDeckAt,rookeryAllowed,atReedwaterGate,dockGate,reedwaterWalk} from './reedwater-crossing.mjs';
import {createReedwaterRookery} from './reedwater-rookery.mjs';

const walk=(x,z)=>rookeryDeckAt(x,z,groundAtWalk(x,z));
let water=0;
for(let v=0;v<225;v++){
 const p=onRookery(0,v),q=localRookery(p.x,p.z);
 assert(Math.abs(q.u)<1e-10&&Math.abs(q.v-v)<1e-10);
 assert(Math.abs(walk(p.x,p.z)-walkRookeryY(v))<1e-10);
 if(groundAtWalk(p.x,p.z)<WATER)water++;
}
assert(water>170);
const input={forward:true,back:false,left:false,right:false,fast:true,jump:false};
let s={...reedwaterWalk,y:walk(reedwaterWalk.x,reedwaterWalk.z),vy:0};
for(let i=0;i<370;i++)s=move(s,input,.04,walk,(s,x,z)=>rookeryAllowed(s,x,z,false));
const gate=localRookery(s.x,s.z);assert(gate.v<dockGate&&gate.v>dockGate-1.75);
assert(atReedwaterGate(s.x,s.z,s.y));
for(let i=0;i<65;i++)s=move(s,input,.04,walk,(s,x,z)=>rookeryAllowed(s,x,z,true));
const end=localRookery(s.x,s.z);
assert(end.v>209&&end.v<239);
const a=createReedwaterRookery();
assert(a.receipt.buildings.length===4&&a.receipt.boardwalk.planks>500);
assert(a.receipt.plants.every(n=>n>70));
assert(!a.gate.clear);
for(let j=0;j<40;j++)a.gate.tick(j*.05,.05,true);
assert(a.gate.clear);
console.log(JSON.stringify({waterCoveredMetres:water,virtualWalkLength:end.v+16.8,gateStop:gate.v,gatePassed:end.v,...a.receipt}));
