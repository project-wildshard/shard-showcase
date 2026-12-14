import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {stillreedSignal as s,signalPoint,signalDeckFloor,signalWidth,signalDeckAllows} from './stillreed-signal-field.mjs';
import {buildStillreedSignalTower} from './stillreed-signal-tower.mjs';
const g=buildStillreedSignalTower(),b=signalPoint(s.lo),e=signalPoint(s.end);
let checked=0,wet=0;
assert(e.y-b.y>8.9&&g.receipt.foundations===8&&g.receipt.batches===3);
for(let u=s.lo+.1;u<s.end-.1;u+=.35){
 const a=signalPoint(u),y=groundAtWalk(a.x,a.z);
 assert(signalDeckFloor(a.x,a.z,y,a.y)>=a.y-.000001);checked++;
 if(y<WATER){wet++;assert(signalDeckFloor(a.x,a.z,y,WATER-1)===y);}
 const p=signalPoint(u,signalWidth(u)-.10);
 if(u>s.lo+3)assert(!signalDeckAllows(a,p.x,p.z));
}
assert(checked>130&&wet>75);
console.log(JSON.stringify({nativeDeckSamples:checked,waterUnderDeckSamples:wet,liftMetres:e.y-b.y,...g.receipt}));
g.dispose();
