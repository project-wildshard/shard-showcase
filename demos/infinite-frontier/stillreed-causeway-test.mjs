import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {causeway,causewayHeight,causewayFloor,causewayAllows,onCauseway,causewayLocal} from './stillreed-causeway-field.mjs';
import {buildStillreedCauseway} from './stillreed-causeway.mjs';
const c=buildStillreedCauseway();let count=0,wet=0,margin=0;
for(let u=causeway.lo+.05;u<causeway.hi-.02;u+=.8){
 const p=onCauseway(u),y=groundAtWalk(p.x,p.z),h=causewayHeight(u);
 const here=causewayLocal(p.x,p.z);assert(Math.abs(here.side)<1e-8&&Math.abs(here.u-u)<1e-7);
 assert(causewayFloor(p.x,p.z,y,h)>=h-.0001);
 if(y<WATER){
  assert(causewayFloor(p.x,p.z,y,WATER-1)===y);
  wet++;margin=Math.max(margin,h-y);
 }
 assert(Math.abs(causewayHeight(u+.03)-h)<.014);
 if(u>causeway.lo+8&&u<causeway.hi-8){
  const s=onCauseway(u,1.74);assert(!causewayAllows({...p,y:h},s.x,s.z));
 }
 count++;
}
assert(count>430&&wet>240&&margin>9&&c.receipt.piers>60&&c.receipt.batches===3);
console.log(JSON.stringify({walkableNativeSamples:count,floodedSamples:wet,verticalClearanceInMetres:margin,...c.receipt}));
c.dispose();
