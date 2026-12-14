import {groundAtWalk,clip,mix} from './world.mjs';
import {ford} from './wayfarer-arches.mjs';
export const RAMP=15.8, WALK_Y=ford.deck-.24, HALF_ROUTE=2.66;
export const bridgeEntry={x:ford.west-RAMP+.35,z:ford.z,yaw:Math.PI/2,pitch:-.035};
const smooth=t=>{t=clip(t);return t*t*(3-2*t);};
export function rampY(x,z){
 const old=groundAtWalk(x,z);
 if(Math.abs(z-ford.z)>HALF_ROUTE||x<ford.west-RAMP||x>ford.east+RAMP)return old;
 const u=x<ford.west?(x-(ford.west-RAMP))/RAMP:x>ford.east?((ford.east+RAMP)-x)/RAMP:1;
 return Math.max(old,mix(old,WALK_Y,smooth(u)));
}
export function bridgeCanAdvance(s,x,z){
 const on=s.x>=ford.west-.45&&s.x<=ford.east+.45&&Math.abs(s.z-ford.z)<=HALF_ROUTE;
 const keep=x>=ford.west-.50&&x<=ford.east+.50;
 return !(on&&keep&&s.y>WALK_Y-.70&&Math.abs(z-ford.z)>HALF_ROUTE);
}
