import assert from 'node:assert/strict';
import {Box3,Vector3} from 'three';
import {needleClimbStep,NEEDLE_CLIMB_METRES} from './frostglass-needle-climb-field.mjs';
import {buildNeedleClimb,needleClimbWorld,needleClimbProgress,needleBelvedereClear} from './frostglass-needle-climb.mjs';
import {frostQuaySeat} from './frostglass-inlet-field.mjs';
import {needleLandingClear} from './frostglass-needle-landing.mjs';
import {groundAtWalk} from './world.mjs';
const g=buildNeedleClimb();
assert(g.receipt.turnedPosts===38&&g.receipt.stoneBasins===4);
assert(g.receipt.metres>=110&&g.receipt.flags>=650&&g.receipt.roofedLookout&&g.receipt.balusters>=36&&g.receipt.plantBeds===4&&g.receipt.plantLeaves===384&&g.receipt.draws===4&&g.receipt.seaFlags>=60);
let start,end,prev,grade=0;
for(let d=0;d<=NEEDLE_CLIMB_METRES;d+=.5){
 const p=needleClimbWorld(d),r=needleClimbProgress(p.x,p.z),y=groundAtWalk(p.x,p.z);
 if(start===undefined)start=y;else grade=Math.max(grade,2*Math.abs(y-prev));
 assert(needleLandingClear(p.x,p.z)&&needleBelvedereClear(p.x,p.z)&&Math.abs(r.metres-d)<.18);
 prev=y;end=y;
}
assert(grade<.55&&end-start>29&&end-start<33);
for(const w of [-4.4,-2.2,0,2.2,4.4])for(const u of [-3.4,-1.7,0,1.7,3.4]){
 const p=frostQuaySeat(1,-41.6+u,11+w);const d=groundAtWalk(p.x,p.z)-40.41;assert(d>-.36&&d<.14,'The lookout must sit on the actual graded platform without intersecting the cliff');
}
g.root.updateMatrixWorld(true);
const roof=g.root.children[1],points=roof.geometry.attributes.position,roofBox=new Box3(),vtx=new Vector3();
const endPos=needleClimbWorld(NEEDLE_CLIMB_METRES);
for(let i=0;i<points.count;i++){
 vtx.fromBufferAttribute(points,i).applyMatrix4(roof.matrixWorld);
 if(vtx.y>end+3.1)roofBox.expandByPoint(vtx);
}
assert(!roofBox.isEmpty());
assert(roofBox.max.y>end+4.7&&roofBox.min.y>end&&roofBox.max.y-end<8&&roofBox.min.x<endPos.x&&roofBox.max.x>endPos.x);
g.dispose();console.log(JSON.stringify({length:NEEDLE_CLIMB_METRES,actualAscent:end-start,maxGrade:grade}));
