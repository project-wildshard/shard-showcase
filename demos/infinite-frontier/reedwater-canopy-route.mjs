import {groundAtWalk,clip,mix} from './world.mjs';
import {onRookery,localRookery,walkRookeryY} from './reedwater-crossing.mjs';
const smooth=x=>{x=clip(x);return x*x*(3-2*x);};
export const canopyRoute={lo:223,hi:343,blind:291.2};
export function canopyCentre(v){
 const sweep=smooth((v-225)/42),returning=smooth((v-276)/67);
 return -34.2*sweep+17.6*returning;
}
export function canopyWidth(v){
 return 2.92+3.67*(smooth((v-278)/7)-smooth((v-298)/8));
}
export function canopyDeck(v){
 const u=canopyCentre(v),p=onRookery(u,v);
 const simple=9.54+4.72*smooth((v-239)/99);
 const next=Math.max(groundAtWalk(p.x,p.z)+.31,simple);
 const join=smooth((v-223)/7);
 const reach=1.-smooth((v-333)/10);
 return mix(groundAtWalk(p.x,p.z)+.045,mix(walkRookeryY(223),next,join),reach);
}
export function canopyWalkMark(v=canopyRoute.blind){return onRookery(canopyCentre(v),v);}
export function canopyFloor(x,z,ground){
 const p=localRookery(x,z);
 if(p.v<canopyRoute.lo||p.v>canopyRoute.hi||Math.abs(p.u-canopyCentre(p.v))>canopyWidth(p.v))return ground;
 return Math.max(ground,canopyDeck(p.v));
}
export function canopyAllowed(p,x,z){
 const q=localRookery(x,z);
 if(q.v<canopyRoute.lo||q.v>canopyRoute.hi)return true;
 const origin=localRookery(p.x,p.z);
 if(origin.v<canopyRoute.lo+1.2||origin.v>canopyRoute.hi-1.3||Math.abs(origin.u-canopyCentre(origin.v))>canopyWidth(origin.v)+.11)return true;
 return Math.abs(q.u-canopyCentre(q.v))<canopyWidth(q.v)-.16;
}
export function canopyRouteDistance(x,z){
 const p=localRookery(x,z);
 return Math.hypot(Math.abs(p.u-canopyCentre(p.v)),Math.max(canopyRoute.lo-p.v,0,p.v-canopyRoute.hi));
}
export function nearCanopyBlind(x,z,y){
 const p=localRookery(x,z);
 return Math.abs(p.v-canopyRoute.blind)<2.65&&Math.abs(p.u-canopyCentre(p.v))<3.24&&Math.abs(y-canopyDeck(p.v))<.95;
}
export const canopyRouteStart={...canopyWalkMark(224),yaw:3.5342917352885173,pitch:.004};
export const canopyBlindVista={...onRookery(canopyCentre(291)+3.8,287.5),yaw:1.96,pitch:.047};
