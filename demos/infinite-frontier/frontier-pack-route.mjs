import {roadSeat} from './frontier-market-road.mjs';
import {marketWorld} from './frontier-market-field.mjs';
import {groundAtWalk} from './world.mjs';
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(a,b,t)=>Math.max(a,Math.min(b,t));
const PI2=Math.PI*2;
const ease=q=>q*q*(3-2*q);
const pace=2.7;
export const packInitial=53;
export function packAnimalAt(road,site,j,time,speed=pace){
 const span=road.pathMetres+35;
 const raw=((road.pathMetres-packInitial+time*speed-j*3.15)%(span*2)+span*2)%(span*2);
 const leaving=raw>span,turn=clamp(0,1,Math.min(raw,Math.abs(raw-span),span*2-raw)/4.9);
 const along=road.pathMetres-(leaving?2*span-raw:raw);
 const travel=along>=0?roadSeat(road,along):{...marketWorld(site,0,-20.5-along),yaw:site.yaw};
 const heading=travel.yaw+(leaving?Math.PI:0);
 const lateral=(leaving?-.86:.86)*ease(turn);
 const x=travel.x+lateral*Math.cos(travel.yaw),z=travel.z-lateral*Math.sin(travel.yaw);
 const v=speed*lerp(.54,1,ease(turn)),key=j;
 return {x,z,y:groundAtWalk(x,z),heading,phase:time*5.9-j*2.3,pace:v,browse:.06,key,along,leaving};
}
export function nearPack(actors,s,x,z){
 return actors.some(a=>Math.abs(s.y-a.y)<1.95&&Math.hypot(x-a.x,z-a.z)<.60
  &&Math.hypot(x-a.x,z-a.z)<Math.hypot(s.x-a.x,s.z-a.z)-.0001);
}
export function packReviewEntry(site,road){
 const q=packAnimalAt(road,site,0,0);
 const r=roadSeat(road,q.along-21.0);
 return r?{...r,yaw:r.yaw+Math.PI,pitch:-.063}:null;
}
