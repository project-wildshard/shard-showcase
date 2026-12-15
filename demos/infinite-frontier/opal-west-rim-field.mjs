// Shared coordinates usable in the Atlas module worker.
import {opalSeat,opalLocal} from './opal-terraces.mjs';
export const OPAL_RIM_RANGE=[-3500,3450];
const [first,last]=OPAL_RIM_RANGE;
const cap=x=>Math.max(0,Math.min(1,x));
export function opalRimTrail(s){
 const q=cap((s-first)/(last-first)),t=-990-74*Math.sin(q*7*Math.PI)**2-54*Math.sin(q*3*Math.PI)+22*Math.sin(s*.013);
 return {...opalSeat(s,t),s,t};
}
export function opalRimSideDistance(x,z){
 const q=opalLocal(x,z);if(q.s<first-17||q.s>last+17)return Infinity;
 const p=opalRimTrail(q.s),d=(opalRimTrail(q.s+.7).t-opalRimTrail(q.s-.7).t)/1.4;
 return Math.abs(p.t-q.t)/Math.hypot(1,d);
}
export const OPAL_RIM_MARK={id:'opal-far-rim',name:'Opal · Upper White Rim',...opalRimTrail(last)};
export function opalRimEntry(){
 const a=opalRimTrail(-2090),b=opalRimTrail(-2060);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.078};
}

export function opalRimHead(){
 const [s]=OPAL_RIM_RANGE,a=opalRimTrail(s+7),b=opalRimTrail(s+36);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.076};
}
