import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {cloudRootSeat,cloudRootBed} from './cloudroot-vale.mjs';
import {cloudBridgeFloor,buildCloudRootBridge} from './cloudroot-bridge.mjs';
const m=buildCloudRootBridge();
let last,grade=0,clear=0;
for(let v=-36;v<=36;v+=.27){
 const p=cloudRootSeat(-1450,cloudRootBed(-1450)+v),ground=groundAtWalk(p.x,p.z),y=cloudBridgeFloor(p.x,p.z,ground);
 if(last!==undefined)grade=Math.max(grade,Math.abs(y-last)/.27);
 last=y;clear=Math.max(clear,y-ground);
}
assert(m.receipt.bridgeArches===2&&m.receipt.bridgeSetts===390&&grade<.57&&clear>4.7);
console.log({...m.receipt,maxGrade:grade,streamClearance:clear});m.dispose();
