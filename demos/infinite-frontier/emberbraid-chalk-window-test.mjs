import assert from 'node:assert/strict';
import {buildChalkWindow,chalkSurface,WINDOW_S,WINDOW_V} from './emberbraid-chalk-window.mjs';
import {groundAtWalk} from './world.mjs';
import {emberSeat,chalkReachSeat} from './emberbraid-fan-field.mjs';
const gate=buildChalkWindow();assert(gate.receipt.baseSpan>37);
let spare=Infinity,roots=0;
for(let i=0;i<=140;i++)for(let j=0;j<90;j++){
 const q=chalkSurface(i/140,j*2*Math.PI/90),p=emberSeat(q.x,q.z),h=groundAtWalk(p.x,p.z);
 if(i===0||i===140){assert(q.y<h-.2);roots++;}
 if(Math.abs(q.z-WINDOW_V)<6.4)spare=Math.min(spare,q.y-h);
}
for(let s=9170;s<9310;s+=.4)for(const v of [-1.9,0,1.9]){
 const p=chalkReachSeat(s),p2=emberSeat(s,WINDOW_V+v);
 assert(gate.clear({y:groundAtWalk(p2.x,p2.z)+1.73},p.x,p.z));
}
console.log({spare});assert(spare>8);gate.dispose();
console.log(JSON.stringify({rootVertices:roots,walkClearance:spare,...gate.receipt}));
