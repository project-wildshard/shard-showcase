import assert from 'node:assert/strict';
import {MORROW_TARN_Y as Y,tarnPoint,tarnLocal,morrowTarnWaterAt,morrowTarnEntry,MORROW_HEADWATER} from './morrowpine-headwater-field.mjs';
import {morrowCascadePoint,morrowCascadeLocal} from './morrowpine-cascade-field.mjs';
import {height,groundAtWalk} from './world.mjs';
let area=0,h0=tarnPoint(0,1),old=h0,shoal=Infinity,near=0,ledges=[];
for(let i=0;i<160;i++){
 const t=i*Math.PI/80,a=tarnPoint(t,1),b=tarnPoint(t,.84),c=tarnPoint(t,1.13);
 assert(Math.abs(tarnLocal(a.x,a.z).rho-1)<1e-8);
 assert(height(b.x,b.z)<Y-.5);
 const outlet=morrowCascadeLocal(c.x,c.z);
 if(Math.abs(outlet.side)>30||outlet.k>1194||outlet.k<1040)assert(height(c.x,c.z)>Y+3);
 assert(morrowTarnWaterAt(b.x,b.z).y===Y&&!morrowTarnWaterAt(c.x,c.z));
 area+=(old.x-h0.x)*(a.z-h0.z)-(old.z-h0.z)*(a.x-h0.x);old=a;
 shoal=Math.min(shoal,Y-height(b.x,b.z));
}
for(let k=1030;k<=1130;k+=5){
 const p=morrowCascadePoint(k),h=height(p.x,p.z);
 if(k>=1040)assert(h<Math.min(p.y,Y)-1.2,JSON.stringify({k,h,p}));
 ledges.push([k,h]);
}
const p=morrowTarnEntry(),start=groundAtWalk(p.x,p.z);
assert(start>Y+4&&height(MORROW_HEADWATER.x,MORROW_HEADWATER.z)<Y-18);
assert(Math.abs(area*.5)>125000);
console.log(JSON.stringify({areaSqM:Math.abs(area*.5),minOuterShoalDepthM:shoal,entryM:start,outlet:ledges}));
