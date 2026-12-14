// Meridian running east from the causeway into a separate tidal cut.
import {stillreedLocal,stillreedSeat} from './stillreed-floodplain.mjs';
import {groundAtWalk} from './world.mjs';
export const stillreedSignal={lo:184,top:219,end:234,centre:632,rampHalf:1.67,deckHalf:5.2,y:19.45};
const floorBase=groundAtWalk(...Object.values(stillreedSeat(stillreedSignal.lo,stillreedSignal.centre)))+.04;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const signalHeight=u=>floorBase+(stillreedSignal.y-floorBase)*clamp((u-stillreedSignal.lo)/(stillreedSignal.top-stillreedSignal.lo),0,1);
export function signalWidth(u){
 if(u<=stillreedSignal.top-3)return stillreedSignal.rampHalf;
 return stillreedSignal.rampHalf+(stillreedSignal.deckHalf-stillreedSignal.rampHalf)*clamp((u-(stillreedSignal.top-3))/3,0,1);
}
export function signalPoint(u,side=0){
 const p=stillreedSeat(u,stillreedSignal.centre+side),q=stillreedSeat(u+1,stillreedSignal.centre+side);
 return {...p,y:signalHeight(u),yaw:Math.atan2(q.x-p.x,q.z-p.z)};
}
export function signalDeckFloor(x,z,base,prior){
 const {u,v}=stillreedLocal(x,z),s=stillreedSignal;
 if(u<s.lo||u>s.end||Math.abs(v-s.centre)>signalWidth(u))return base;
 const h=signalHeight(u);
 return prior>h-.95?Math.max(h,base):base;
}
export function signalDeckAllows(player,x,z){
 const s=stillreedSignal,a=stillreedLocal(player.x,player.z),p=stillreedLocal(x,z);
 if(a.u<s.lo+2||a.u>s.end+.38||Math.abs(a.v-s.centre)>signalWidth(a.u)||player.y<signalHeight(a.u)-.67)return true;
 if(player.y>signalHeight(a.u)+1.25)return true;
 return p.u<=s.end-.28&&Math.abs(p.v-s.centre)<signalWidth(p.u)-.22;
}
export function stillreedSignalEntry(){
 const q=signalPoint(174);return {x:q.x,z:q.z,yaw:q.yaw,pitch:.09};
}
