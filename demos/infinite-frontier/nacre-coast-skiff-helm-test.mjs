import assert from 'node:assert/strict';
import {nacreSkiffDocks,nacreSkiffHull,nacreSkiffMoor,NACRE_COAST_COURSE,nacreHelmWaypointReach,nacreCoastPassage} from './nacre-coast-skiff-route.mjs';
import {skiffStep,skiffStepUsingHull} from './blackglass-skiff-route.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {rampY} from './wayfarer-traversal.mjs';
const d=nacreSkiffDocks[0],trip=nacreCoastPassage(0);
let originalSamples=0,currentSamples=0;
const countOld=(x,z)=>{originalSamples++;return groundAtWalk(x,z);};
const countLegacyRamp=(x,z)=>{originalSamples++;return rampY(x,z);};
const countNew=(x,z)=>{currentSamples++;return groundAtWalk(x,z);};
let p={x:d.x,z:d.z,y:WATER,bearing:d.bearing,yaw:d.bearing,vy:0,vesselSpeed:0,vesselRudder:0},leg=1,steps=0,stalled=0;
for(;steps<22000;steps++){
 if(leg===NACRE_COAST_COURSE.length-1&&nacreSkiffMoor(p)===1)break;
 const goal=NACRE_COAST_COURSE[leg],dx=goal.x-p.x,dz=goal.z-p.z,e=Math.hypot(dx,dz);
 if(leg<NACRE_COAST_COURSE.length-1&&e<nacreHelmWaypointReach(leg)){leg++;continue;}
 const a=Math.atan2(dx,dz),err=Math.atan2(Math.sin(a-p.bearing),Math.cos(a-p.bearing)),final=leg===NACRE_COAST_COURSE.length-1;
 const old=p;
 const input={right:err>.11,left:err<-.11,forward:Math.abs(err)<(e<16?.47:.68)&&(!final||e>4.3||p.vesselSpeed<.1),back:false,fast:e>44&&Math.abs(err)<.35};
 const legacy=skiffStep(p,input,.055,countLegacyRamp,steps*.055,(x,z,b)=>nacreSkiffHull(x,z,b,countOld));
 p=skiffStepUsingHull(p,input,.055,steps*.055,(x,z,b)=>nacreSkiffHull(x,z,b,countNew));
 assert.deepEqual(p,legacy);
 trip.advance(p);stalled=Math.hypot(old.x-p.x,old.z-p.z)<.01?stalled+1:0;
 if(stalled>1000)break;
}
console.log(JSON.stringify({steps,leg,stalled,port:nacreSkiffMoor(p),course:trip.state(),originalSamples,currentSamples}));
assert.equal(nacreSkiffMoor(p),1);assert(trip.passed(1));

assert(currentSamples<=originalSamples*.5);
