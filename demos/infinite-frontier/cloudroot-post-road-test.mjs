import assert from 'node:assert/strict';
import {cloudPostRoadPoint,cloudPostRoadDistance,cloudPostRoadSegments} from './cloudroot-vale.mjs';
import {cloudMillCanOperate} from './cloudroot-mill.mjs';
import {buildCloudPostRoad} from './cloudroot-post-road.mjs';
const a=buildCloudPostRoad(),end=cloudPostRoadPoint(cloudPostRoadSegments),v=a.receipt;
assert(cloudMillCanOperate(end.x,end.z));assert(cloudPostRoadDistance(end.s,end.t)<.01);
assert(v.millRoadLength>=250&&v.millRoadLength<340&&v.millRoadPosts===7&&v.millRoadMaxGrade<.6,JSON.stringify(v));console.log(v);a.dispose();
