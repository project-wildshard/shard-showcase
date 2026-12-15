import {emberSeat,emberAxis,emberLocal,EMBERBRAID,emberTowPoint,EMBER_TOW_LENGTH} from './emberbraid-fan-field.mjs';
const s=-1038,v=emberAxis(s)+105,ang=.32,C=Math.cos(ang),S=Math.sin(ang);
export const EMBER_STATION={id:'emberbraid-sluice-gauge',name:'Emberbraid · Sluice Gauge',...emberSeat(s,v),yaw:EMBERBRAID.yaw+ang,tint:'#b79666'};
export const EMBER_GAUGE_RECORDED='emberbraid-sluice-recorded';
export const gaugeSeat=(u,w)=>emberSeat(s+C*u+S*w,v-S*u+C*w);
export function gaugeLocal(x,z){const p=emberLocal(x,z),a=p.s-s,b=p.v-v;return {u:C*a-S*b,v:S*a+C*b};}
export const gaugePosts=[[-3.1,-2.8],[3.07,-2.9],[-3.1,2.5],[3.07,2.58]];
export const gaugeCanRead=(p,y)=>{const q=gaugeLocal(p.x,p.z);return Math.abs(q.u)<1.45&&q.v>-.18&&q.v<2.69&&Math.abs(p.y-y)<.97;};
export function gaugeClear(p,x,z){
 const q=gaugeLocal(x,z);
 if(Math.abs(q.u)<.86&&q.v<-.38&&q.v> -1.56)return false;
 return gaugePosts.every(([u,v])=>Math.hypot(q.u-u,q.v-v)>.34);
}
export const gaugeNear=(x,z)=>Math.hypot(x-EMBER_STATION.x,z-EMBER_STATION.z)<680;

export function gaugeApproachEntry(){
 const a=emberTowPoint(EMBER_TOW_LENGTH),b=gaugeSeat(1.1,4.3);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.076};
}
