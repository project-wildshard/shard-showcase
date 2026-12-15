// Geometry and the Atlas share the same anchor and walkway axes.
import {opalBasins,opalSeat,opalBasinOffset} from './opal-terraces.mjs';
const B=opalBasins[2],angle=4.05;
const a=opalSeat(...opalBasinOffset(B,angle,1.012)),b=opalSeat(...opalBasinOffset(B,angle,.870));
const d=Math.hypot(b.x-a.x,b.z-a.z),x=(b.x-a.x)/d,z=(b.z-a.z)/d;
export const OPAL_REED_PIER={id:'opal-reed-pier',name:'Opal · Reed Pier',...a,waterY:B.y,span:85.3};
export function opalPierPoint(s,v){return {x:a.x+x*s+z*v,z:a.z+z*s-x*v};}
export function opalPierLocal(X,Z){const i=X-a.x,j=Z-a.z;return {s:i*x+j*z,v:i*z-j*x};}
export function opalPierEntry(){
 const p=opalPierPoint(-13,0);return {...p,yaw:Math.atan2(x,z),pitch:-.035};
}
