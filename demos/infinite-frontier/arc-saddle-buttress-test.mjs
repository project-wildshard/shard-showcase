import assert from 'node:assert/strict';
import {saddleButtresses} from './arc-saddle-buttresses.mjs';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk} from './world.mjs';
const y=(u,v)=>{const p=glassCoilSeat(u,v);return groundAtWalk(p.x,p.z);};
let max=0,min=1e3,cut=0;
for(let u=19670;u<20270;u+=9)for(let v=5500;v<6170;v+=11){
 const q=saddleButtresses(u,v,()=>.52);
 if(Math.abs(v-5791)<27)assert(q===0);
 if(q>30){max=Math.max(max,q);cut++;}
 min=Math.min(min,y(u,v));
}
assert(max>44&&cut>195&&min>290);
console.log(JSON.stringify({ridgeRise:max,geometricSamplesWithOver30m:cut,roadProtected:true}));
