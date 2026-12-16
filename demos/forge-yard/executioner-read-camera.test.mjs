import {test} from 'node:test';
import assert from 'node:assert/strict';
import {allowExecutionerReadCamera,createExecutionerReadCamera} from './spar-framing.mjs';
import {DETAIL_SPAR_AXIS,duelDistance} from './duel-camera.mjs';

test('the fight camera un-stacks an overlap without zooming or touching gameplay input',()=>{
 const frame=createExecutionerReadCamera();
 const dt=1/60;
 let neutral=frame(-.11,1.08,dt,true);
 assert(neutral.axis.every((x,i)=>Math.abs(x-DETAIL_SPAR_AXIS[i])<1e-10));
 const angle=neutral.yaw,r=2.12;
 const x=r*Math.sin(angle),z=r*Math.cos(angle);
 let lifted=frame(x,z,dt);
 assert(lifted.onFlank&&Math.abs(lifted.yaw-angle)<.04,'first frame approaches the reveal instead of snapping');
 for(let i=0;i<119;i++)lifted=frame(x,z,dt);
 const span=Math.abs(x*Math.cos(lifted.yaw)-z*Math.sin(lifted.yaw));
 assert(span>.77);
 const mark={x:0,z:-1},look={x:0,y:1.01,z:0};
 const box=[{x:0,z:0,radius:.6,height:2.14},{x,z,radius:.32,height:1.92}];
 const d=duelDistance(look,402/874,box,lifted.axis,{minimum:4.45,mark,radius:1.24});
 assert(Number.isFinite(d)&&d>=4.45);
 let settled;
 for(let i=0;i<120;i++)settled=frame(-.11,1.08,dt);
 assert(!settled.onFlank&&Math.abs(settled.yaw-angle)<.001);
});

 test('portrait and near-square frames keep the unobstructed fixed lens',()=>{
  assert(allowExecutionerReadCamera(1024/650));
  assert(!allowExecutionerReadCamera(402/874));
  assert(!allowExecutionerReadCamera(1024/974));
  assert(!allowExecutionerReadCamera(NaN));
 });
