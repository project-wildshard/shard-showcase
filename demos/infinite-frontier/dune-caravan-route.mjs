import {duneCaravan} from './dune-caravan-data.mjs';
const sat=x=>Math.max(0,Math.min(1,x));
export const caravanSegments=[];
let travelled=0;
for(let j=1;j<duneCaravan.length;j++){
 const a=duneCaravan[j-1],b=duneCaravan[j],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
 caravanSegments.push({a,b,dx,dz,length,from:travelled});travelled+=length;
}
export const caravanLength=travelled;
export const caravanStart={x:duneCaravan[0][0],z:duneCaravan[0][1],yaw:Math.atan2(caravanSegments[0].dx,caravanSegments[0].dz),pitch:.035};
export function caravanNearest(x,z){
 let result={distance:Infinity,along:0};
 for(const k of caravanSegments){
  const t=sat(((x-k.a[0])*k.dx+(z-k.a[1])*k.dz)/(k.length*k.length));
  const distance=Math.hypot(x-k.a[0]-t*k.dx,z-k.a[1]-t*k.dz);
  if(distance<result.distance)result={distance,along:k.from+t*k.length};
 }
 return result;
}
export function caravanSeat(m,offset=0){
 const k=caravanSegments.find(a=>m<=a.from+a.length)??caravanSegments.at(-1);
 const t=sat((m-k.from)/k.length);
 return {x:k.a[0]+t*k.dx+offset*k.dz/k.length,z:k.a[1]+t*k.dz-offset*k.dx/k.length,yaw:Math.atan2(k.dx,k.dz)};
}
export const caravanShelterSeats=[187,382,616].map((m,j)=>caravanSeat(m,j%2?-16:16));
