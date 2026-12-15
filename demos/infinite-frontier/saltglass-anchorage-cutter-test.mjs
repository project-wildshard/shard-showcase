import assert from 'node:assert/strict';
import {buildSaltglassAnchorageCutter,saltglassCutterClear,saltglassCutter} from './saltglass-anchorage-cutter.mjs';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
const a=buildSaltglassAnchorageCutter(),base=a.root.position.y;
assert(a.receipt.sails===2&&a.receipt.hullPlanks===960&&a.receipt.clothPanels===800&&a.receipt.waterDepth>4.75);
assert(!saltglassCutterClear(saltglassCutter.x,saltglassCutter.z));a.tick(1.6);assert(a.root.position.y>base);
for(let u=-383;u<336;u+=.5){const q=saltglassSeat(u,-620);assert(saltglassCutterClear(q.x,q.z));}
a.dispose();console.log(JSON.stringify({...a.receipt,channelClear:true,tideMovement:true}));
