import assert from 'node:assert/strict';
import {cloudFallsWayRange,cloudFallsWayPoint,cloudFallSeat,cloudPostRoadPoint,cloudPostRoadSegments} from './cloudroot-vale.mjs';
import {buildCloudFallsWay,cloudFallsWaySeat} from './cloudroot-falls-way.mjs';
const m=buildCloudFallsWay(),q=m.receipt,start=cloudFallsWaySeat(),end=cloudFallsWayPoint(cloudFallsWayRange[1]),look=cloudFallSeat();
m.tick(start.x,start.z);assert(m.visible()>=2&&m.visible()<q.fallsTrailBatches);
assert(q.fallsTrailMetres>3100&&q.fallsTrailMarks===32&&q.fallsTrailMaxGrade<.41,JSON.stringify(q));
assert(Math.hypot(end.x-look.x,end.z-look.z)<2.1);
const fork=cloudFallsWayPoint(cloudFallsWayRange[0]),a=cloudPostRoadPoint(cloudPostRoadSegments);assert(Math.hypot(fork.x-a.x,fork.z-a.z)<.01);
console.log(q);m.dispose();
