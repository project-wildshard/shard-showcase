import {glassCoilLocal} from './glasscoil-caldera.mjs';
import {kestrelCenter,kestrelSeat,kestrelLocalInArc} from './kestrel-gates.mjs';
export const KESTREL_ROAD={start:-1093,end:2250};
const C=s=>{const u=(s-KESTREL_ROAD.start)/(KESTREL_ROAD.end-KESTREL_ROAD.start);const standard=41+10*Math.sin(u*Math.PI)+10*Math.sin(u*5*Math.PI)**2+6*Math.sin(u*9*Math.PI);const a=Math.max(0,Math.min(1,(s-KESTREL_ROAD.start)/68)),ease=a*a*(3-2*a);return standard*ease+(1-ease)*(kestrelCenter(-1110)+32.8-kestrelCenter(s));};
export function kestrelRoadPoint(s){
 const t=kestrelCenter(s)+C(s);return {...kestrelSeat(s,t),s,t};
}
export function kestrelRoadSideDistance(s,t){
 if(s<KESTREL_ROAD.start-14||s>KESTREL_ROAD.end+14)return Infinity;
 const q=kestrelRoadPoint(s),a=kestrelRoadPoint(s-.5),b=kestrelRoadPoint(s+.5);
 return Math.abs(t-q.t)/Math.hypot(1,b.t-a.t);
}
export function kestrelRoadStanding(x,z){
 const a=glassCoilLocal(x,z),p=kestrelLocalInArc(a.u,a.v);return {...p,distance:kestrelRoadSideDistance(p.s,p.t)};
}
export const KESTREL_EAST_GATE={id:'kestrel-east-gate',name:'Kestrel · East Gate',...kestrelRoadPoint(KESTREL_ROAD.end)};
export function kestrelRoadEntry(){
 const a=kestrelRoadPoint(KESTREL_ROAD.start+8),b=kestrelRoadPoint(KESTREL_ROAD.start+55);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.09};
}
