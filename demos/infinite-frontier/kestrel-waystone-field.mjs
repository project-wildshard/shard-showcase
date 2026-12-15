// Browser workers read this data without needing the render module.
import {kestrelCenter,kestrelSeat} from './kestrel-gates.mjs';
export const KESTREL_WAYSTONE_S=-1110,KESTREL_WAYSTONE_T=kestrelCenter(KESTREL_WAYSTONE_S)+28;
export const waystoneLocalSeat=(u,v)=>kestrelSeat(KESTREL_WAYSTONE_S+u,KESTREL_WAYSTONE_T+v);
export const KESTREL_WAYSTONE={id:'kestrel-waystone',name:'Kestrel · Mile Arch',...waystoneLocalSeat(0,0)};
export function kestrelWaystoneEntry(){
 const a=waystoneLocalSeat(-28,0),b=waystoneLocalSeat(8.8,2.9);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.012};
}
