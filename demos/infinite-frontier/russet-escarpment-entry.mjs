import {fieldMarket,marketWorld} from './frontier-market-field.mjs';
import {groundAtWalk} from './world.mjs';
export function russetEscarpmentSeat(mode){
 const m=fieldMarket(11,7);if(!m)return null;
 const q=mode==='russet-overlook'?marketWorld(m,-305,502):marketWorld(m,-110,133);
 const target=mode==='russet-overlook'?m:marketWorld(m,-286,505);
 const d=Math.hypot(target.x-q.x,target.z-q.z);
 return {...q,yaw:Math.atan2(target.x-q.x,target.z-q.z),
  pitch:Math.atan2(groundAtWalk(target.x,target.z)-groundAtWalk(q.x,q.z),d)*.68+.012};
}
