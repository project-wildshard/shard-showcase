import {clip,groundAtWalk} from './world.mjs';
import {opalWaterAt} from './opal-terraces.mjs';
import {opalPierEntry,opalPierLocal,opalPierPoint,OPAL_REED_PIER} from './opal-reed-pier-field.mjs';
const stern=opalPierPoint(85,0),nose=opalPierPoint(97,0);
export const OPAL_PUNT={...opalPierPoint(92.5,0),yaw:Math.atan2(nose.x-stern.x,nose.z-stern.z),waterY:OPAL_REED_PIER.waterY};
export const OPAL_PUNT_WALK=opalPierPoint(79.2,0);
export function opalPuntEntry(){return opalPierEntry();}
export const opalPuntNear=(x,z)=>Math.hypot(x-OPAL_PUNT.x,z-OPAL_PUNT.z)<1540;
export function opalPuntCanBoard(s){
 if(Math.hypot(s.x-OPAL_PUNT_WALK.x,s.z-OPAL_PUNT_WALK.z)>8.0)return false;
 const q=opalPierLocal(s.x,s.z);return q.s>74&&q.s<85.5&&Math.abs(q.v)<4.1&&s.y>OPAL_PUNT.waterY+1.4;
}
export function opalPuntCanMoor(s){
 return Math.hypot(s.x-OPAL_PUNT.x,s.z-OPAL_PUNT.z)<4.8&&Math.abs(s.vesselSpeed??0)<2.15;
}
export function opalPuntHull(x,z,yaw){
 const u=Math.sin(yaw),v=Math.cos(yaw);
 for(const [a,b] of [[0,0],[2.85,0],[-2.75,0],[.55,.86],[.55,-.86],[-1.2,.72],[-1.2,-.72]]){
  const p=x+a*u+b*v,q=z+a*v-b*u,water=opalWaterAt(p,q),local=opalPierLocal(p,q);
  if(water?.id!==2||groundAtWalk(p,q)>OPAL_PUNT.waterY-.40||
     (local.s<85.7&&local.s>0&&Math.abs(local.v)<6.3))return false;
 }
 return true;
}
export const opalPuntBob=(x,z,t)=>.064*Math.sin(x*.063+z*.038-t*2.02)+.029*Math.cos(z*.181+t);
export function opalPuntStep(s,input,seconds,t){
 const dt=clip(seconds,0,.065),turn=+input.right- +input.left,throttle=+input.forward- +input.back;
 const vmax=throttle<0?-(input.fast?13.1:7.2):throttle*(input.fast?22.0:12.3);
 let speed=s.vesselSpeed+(vmax-s.vesselSpeed)*Math.min(1,dt*(throttle?1.18:2.38));
 let bearing=s.bearing+turn*dt*(.71+.29*Math.min(1,Math.abs(speed)/10))*(speed<-.65?-1:1);
 if(!opalPuntHull(s.x,s.z,bearing))bearing=s.bearing;
 let x=s.x+Math.sin(bearing)*speed*dt,z=s.z+Math.cos(bearing)*speed*dt;
 if(!opalPuntHull(x,z,bearing)){x=s.x;z=s.z;speed=0;}
 return {...s,x,z,bearing,yaw:s.yaw+(bearing-s.bearing),y:OPAL_PUNT.waterY+opalPuntBob(x,z,t),vy:0,vesselSpeed:speed,vesselRudder:turn};
}
