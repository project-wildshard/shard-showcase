import test from 'node:test';
import assert from 'node:assert/strict';
import {TIDEWEAVE,splitRiverTideweave,tideweaveLane,tideweaveMask,tideweaveRelief} from './tideweave-gloves.mjs';
import {curlDigit} from './hand-shape.mjs';
import {CATALOG} from './catalog.mjs';
test('Tideweave independently equips a gloves slot and follows five distinct digit charts',()=>{
 const x=CATALOG.find(i=>i.id===TIDEWEAVE);
 assert.equal(x.slot,'gloves');assert(x.variant&&x.status==='prototype');
 assert.deepEqual([.025,.001,-.028,-.046].map(z=>tideweaveLane(-.092,z)),[0,1,2,3]);
 assert.equal(tideweaveLane(-.052,.052),4);
 for(const side of [-1,1]){
  assert(tideweaveMask(.014*side,-.13,.001,side,1,1,.95)>0);
  assert(tideweaveMask(.014*side,.043,.001,side,1,1,.95)<0);
  assert(tideweaveMask(.014*side,-.082,.001,side,1,1,.05)<0);
  assert(tideweaveRelief(.013*side,-.084,.001,side,1,1)<.0025);
 }
});
test('Grip is opt-in; distal glove chart folds into fist while palm and legacy gait are unchanged',()=>{
 const tip={x:.029,y:-.109,z:.024},palm={x:.005,y:-.038,z:.027};
 const neutral=curlDigit({...tip},1,1,.045);
 assert.deepEqual(neutral,curlDigit({...tip},1,1,.045,0));
 const fist=curlDigit({...tip},1,1,.045,1);
 assert(Math.abs(fist.x-neutral.x)>.028);
 assert.deepEqual(curlDigit({...palm},1,1,.045,1),palm);
});

test('the neutral forearm slice stays even across the wrist, and opposing thumb closes separately',()=>{
 for(let x=-.025;x<=.025;x+=.005)for(let z=-.025;z<=.025;z+=.005){
  assert(Math.abs(tideweaveMask(x,-.015,z,1,1,1,.8,-.191)-.001)<1e-12);
  assert(tideweaveMask(x,-.015,z,1,1,1,.8,-.189)<0);
 }
 const ready={x:.009,y:-.051,z:.056},grip=curlDigit({...ready},1,1,.035,1);
 assert(grip.z<ready.z-.016 && grip.x<ready.x-.012);
});

test('River Path tri can cross both wrist cut lines without slicing a triangular notch',()=>{
 const split=splitRiverTideweave([-.159,-.205,-.210,-.158],1),regions=[[],[],[]];
 split.triangle([0,1,2],regions); split.triangle([0,3,1],regions);
 assert.deepEqual(split.points.length,6);
 assert(regions.every(p=>p.length>0));
 for(const id of [4,5,6,7,8,9])assert(regions.filter(p=>p.includes(id)).length===2);
});
