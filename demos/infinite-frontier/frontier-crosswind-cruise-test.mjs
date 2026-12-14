import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {crosswindCruiseStep as step} from './frontier-crosswind-cruise.mjs';
const target={x:59500,z:26000};
const f=(x,z)=>36+141*Math.sin(x*.0012)**2+208*Math.sin((x+z)*.00051)**4;
let q={x:0,y:f(0,0)+5,z:0,yaw:.4,vy:0},m=0,h=0,n=0,settled;
for(;n<18000;n++){
 const r=step(q,target,.033,f);
 assert(r.moved<18);h=Math.max(h,r.s.y);m+=r.moved;
 assert(r.s.y<f(q.x,q.z)+1040&&r.s.y>=f(r.s.x,r.s.z)+4&&r.s.y-q.y<=67*.033+.000001);
 q=r.s;if(r.mode==='arrival'){settled=r;break;}
}
assert(settled?.distance<44&&settled.distance>30&&m>64800&&h<986);
assert.equal(step(q,{x:155000,z:1990},.18,()=>970).mode,'blocked');
console.log(JSON.stringify({continuousMetres:m,ticks:n,seconds:n*.033,approachDistance:settled.distance,peakAltitude:h}));

const far={x:-151698.59,z:31674};
let pawn={x:0,z:0,y:groundAtWalk(0,0)+4,yaw:0,vy:0},travel=0,r;
for(let k=0;k<5000;k++){
 r=step(pawn,far,.22,groundAtWalk);
 assert(r.moved<120);
 travel+=r.moved;pawn=r.s;
 if(r.mode==='arrival'||r.mode==='blocked')break;
}
assert(r.mode==='arrival'&&r.distance>30&&r.distance<44&&travel>154920);
console.log(JSON.stringify({nativeWorldSimulationMetres:travel,arrivalGap:r.distance}));
