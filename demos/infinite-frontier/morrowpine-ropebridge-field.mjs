import {morrowSeat,morrowChannel,morrowWetRadius} from './morrowpine-basin-field.mjs';
const station=-1790,centre=morrowChannel(station),width=morrowWetRadius(station);
export const MORROW_SPAN={id:'morrowpine-rainsong-bridge',name:'Morrowpine · Rainsong Bridge',...morrowSeat(station,centre),length:width*2+143};
const start=morrowSeat(station+12,centre+width+54),end=morrowSeat(station-5,centre-width-89);
const D=Math.hypot(end.x-start.x,end.z-start.z),X=(end.x-start.x)/D,Z=(end.z-start.z)/D;
export const morrowSpanLength=D;
export function morrowSpanSeat(s,v=0){return{x:start.x+X*s+Z*v,z:start.z+Z*s-X*v};}
export function morrowSpanLocal(x,z){const a=x-start.x,b=z-start.z;return{s:a*X+b*Z,v:a*Z-b*X};}
export function morrowSpanEntry(){
 const a=morrowSpanSeat(-13);return {...a,yaw:Math.atan2(X,Z),pitch:-.067};
}
