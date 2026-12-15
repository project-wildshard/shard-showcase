import assert from 'node:assert/strict';
import {fernSeat,fernValleyCentre,fernWaterHalfWidth} from './fernreach-fall-line.mjs';
import {fernTrailPoint,fernTrailNear,FERN_TRAIL_METRES} from './fernreach-high-route.mjs';
import {fernCedarClear} from './fernreach-broadfan-cedars.mjs';
import {groundAtWalk} from './world.mjs';
let checks=0,maxGrade=0,worstBed=0,last,first,minCreek=Infinity;
for(let at=4;at<FERN_TRAIL_METRES-4;at+=.75){
 const p=fernTrailPoint(at),q=fernSeat(p.u,p.v),h=groundAtWalk(q.x,q.z);
 const actual=fernTrailNear(p.u,p.v);assert(actual.d<.001);
 if(last)maxGrade=Math.max(maxGrade,Math.abs(h-last)/.75);first??=h;last=h;
 minCreek=Math.min(minCreek,Math.abs(p.u-fernValleyCentre(p.v))-fernWaterHalfWidth(p.v));
 worstBed=Math.max(worstBed,Math.abs(h-p.y));
 assert(fernCedarClear(q.x,q.z));checks++;
}
assert(FERN_TRAIL_METRES>1300&&last-first>165&&minCreek>15&&maxGrade<.50&&worstBed<6);
console.log(JSON.stringify({metres:FERN_TRAIL_METRES,rise:last-first,checks,maxGrade,worstBed,minCreek}));
