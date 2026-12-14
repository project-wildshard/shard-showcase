import assert from 'node:assert/strict';
import {fieldMarket,marketEntry,marketWorld,marketLocal,marketAllows,marketGateV,nearestMarket,marketStalls} from './frontier-market-field.mjs';
import {buildMarketExchange} from './frontier-field-market.mjs';
import {groundAtWalk,move} from './world.mjs';
const kinds=new Set(),count=[0,0,0,0];let contacts=0;
for(const [i,j] of [[11,7],[10,10],[8,6],[5,-11],[12,17],[-7,-9],[-9,-10],[12,6],[12,8],[-8,-6],[-12,5],[13,-3]]){
 const m=fieldMarket(i,j);if(!m)continue;
 kinds.add(m.kind);count[m.kind]++;
 for(let v=-27;v<=27;v+=.5){
  const q=marketWorld(m,0,v),r=marketLocal(m,q.x,q.z);
  assert(Math.abs(r.u)<1e-8&&Math.abs(r.v-v)<1e-8&&marketAllows(m,q.x,q.z));contacts++;
 }
 for(const s of marketStalls){const q=marketWorld(m,s.u-Math.sign(s.u)*.20*s.w,s.v);assert(!marketAllows(m,q.x,q.z));}
 const pier=marketWorld(m,3.55,marketGateV);assert(!marketAllows(m,pier.x,pier.z));
}
assert(kinds.size===4&&contacts>650);
const m=fieldMarket(11,7),initial=marketEntry(),e=buildMarketExchange(m),input={forward:true,back:false,left:false,right:false,fast:false,jump:false};
let p={...initial,y:groundAtWalk(initial.x,initial.z),vy:0};
for(let i=0;i<180;i++)p=move(p,input,.05,groundAtWalk,(_s,x,z)=>marketAllows(m,x,z));
assert(nearestMarket(p.x,p.z)?.id===m.id&&marketLocal(m,p.x,p.z).v>24);
assert(e.receipt.nativeSeats>1700&&e.receipt.stalls===5&&e.receipt.drawBatches===4);
console.log(JSON.stringify({count,contacts,walkMetres:Math.hypot(p.x-initial.x,p.z-initial.z),...e.receipt}));
