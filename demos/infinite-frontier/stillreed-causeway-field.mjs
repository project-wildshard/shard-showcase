// Fixed, world-space structural frame. Do not alter the floodplain below it.
import {stillreedLocal,stillreedSeat} from './stillreed-floodplain.mjs';
import {groundAtWalk} from './world.mjs';
export const causeway={lo:-207,hi:161,half:1.88,v:632};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{const p=clamp(t,0,1);return p*p*(3-2*p);};
const T=u=>(u-causeway.lo)/(causeway.hi-causeway.lo);
export function causewayCentre(u){
 const t=T(u);
 return causeway.v+11.4*Math.sin(Math.PI*t)**2*Math.sin(t*Math.PI*2.25-.4);
}
const sample=(u,s=0)=>stillreedSeat(u,causewayCentre(u)+s);
const ground=(u,s=0)=>{const p=sample(u,s);return groundAtWalk(p.x,p.z);};
export function causewayHeight(u){
 const a=ground(causeway.lo)+.06,b=ground(causeway.hi)+.07,t=T(u),crest=11.15+.29*Math.sin(2.8*t);
 return mix(mix(a,crest,smooth((u-causeway.lo)/21)),b,smooth((u-(causeway.hi-24))/24));
}
export function onCauseway(u,s=0){
 const p=sample(u,s),h=causewayHeight(u);
 return {...p,y:h,yaw:Math.atan2(sample(u+.1,s).x-p.x,sample(u+.1,s).z-p.z)};
}
export function causewayLocal(x,z){
 const p=stillreedLocal(x,z);return {u:p.u,side:p.v-causewayCentre(p.u)};
}
export function causewayFloor(x,z,base,currentY){
 const p=causewayLocal(x,z);
 if(p.u<causeway.lo||p.u>causeway.hi||Math.abs(p.side)>causeway.half)return base;
 const deck=causewayHeight(p.u);
 return currentY>=deck-.86?Math.max(base,deck):base;
}
export function causewayAllows(s,x,z){
 const p=causewayLocal(x,z);
 if(p.u<causeway.lo+7||p.u>causeway.hi-7||Math.abs(p.side)>2.9)return true;
 const a=causewayLocal(s.x,s.z),h=causewayHeight(p.u);
 if(s.y<h-.55||s.y>h+1.18)return true;
 if(Math.abs(a.side)<=1.57&&Math.abs(p.side)>1.57)return false;
 if(Math.abs(a.side)>1.84&&Math.abs(p.side)<1.84)return false;
 return true;
}
export function causewayEntry(mode){
 const a=onCauseway(mode==='stillreed-causeway-east'?174:-217);
 if(mode==='stillreed-causeway-east')a.yaw+=Math.PI;
 return {x:a.x,z:a.z,yaw:a.yaw,pitch:-.058};
}
