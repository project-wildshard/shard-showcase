import assert from 'node:assert/strict';
import {HEADWATER_TRAIL_LENGTH as L,headwaterTrailAt,headwaterTrailLocal} from './morrowpine-headwater-trail-field.mjs';
import {groundAtWalk} from './world.mjs';
import {MORROW_TARN_Y,tarnLocal,morrowTarnEntry} from './morrowpine-headwater-field.mjs';
import {fallbankAt,MORROW_FALLBANK_LENGTH} from './morrowpine-fallbank-field.mjs';
const d=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
const a=headwaterTrailAt(0),b=headwaterTrailAt(L),y0=groundAtWalk(a.x,a.z),y1=groundAtWalk(b.x,b.z);
assert(L>1300&&y1-y0>160&&d(a,fallbankAt(MORROW_FALLBANK_LENGTH-7))<.09&&d(b,morrowTarnEntry())<.06);
let prev=y0,grade=0,dry=Infinity,mismatches=0;
for(let s=3;s<L;s+=3){
 const q=headwaterTrailAt(s),floor=groundAtWalk(q.x,q.z),l=headwaterTrailLocal(q.x,q.z),water=tarnLocal(q.x,q.z);
 assert(l&&l.offset<.002);
 if(Math.abs(l.along-s)>.035)mismatches++;
 grade=Math.max(grade,Math.abs(floor-prev)/3);prev=floor;
 if(water&&water.rho<1.25)dry=Math.min(dry,floor-MORROW_TARN_Y);
}
assert(grade<.61&&mismatches===0&&dry>3,JSON.stringify({grade,dry,mismatches}));
console.log(JSON.stringify({lengthM:L,ascentM:y1-y0,minHighShoreClearanceM:dry,maxGrade:grade}));
