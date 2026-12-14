import {riverX,groundAtWalk,clip,mix} from './world.mjs';
const z=3450,x=riverX(z),west=x-60,east=x+68,span=east-west,ramp=28.0;
const left=Math.max(groundAtWalk(west,z-2.6),groundAtWalk(west,z),groundAtWalk(west,z+2.6))+.71;
const leftApproach=groundAtWalk(west-ramp,z)+.12,rightApproach=groundAtWalk(east+ramp,z)+.12;
const right=Math.max(groundAtWalk(east,z-2.6),groundAtWalk(east,z),groundAtWalk(east,z+2.6))+.81;
export const thread={x,z,west,east,span,ramp,left,right};
export const threadStart={x:west-34.1,z,yaw:Math.PI/2,pitch:.033};
export const threadLookout={x:x-9.7,z:z-1.37,yaw:2.951,pitch:-.081};
export const threadEast={x:east+17.1,z,yaw:-Math.PI/2,pitch:-.013};
// Keep a clear rider sightline between portals and a wider approach fan for crowns.
export function rainwoodBridgePlantBuffer(x,z){
 const d=Math.max(0,west-ramp-13-x,x-(east+ramp+13));
 return Math.hypot(d,Math.max(0,Math.abs(z-thread.z)-4.2));
}
export const threadWidth=(x)=>2.52+2.14*Math.exp(-((x-thread.x+6.0)**2)/65);
export function threadSway(x,t=0){
 const f=clip((x-west)/span),mid=Math.sin(Math.PI*f);
 return {y:.111*mid*Math.sin(t*1.61+f*1.13),z:.139*mid*Math.sin(t*.96+f*1.32)};
}
export function threadDeck(x,t=0){
 const f=clip((x-west)/span),p=Math.sin(f*Math.PI),k=threadSway(x,t);
 return mix(left,right,f)-3.54*p*p+k.y;
}
export function threadGround(x,z,g,t=0){
 const sway=threadSway(x,t),dz=Math.abs(z-thread.z-sway.z);
 if(x>=west&&x<=east&&dz<=threadWidth(x))return Math.max(g,threadDeck(x,t));
 const w=dz<=2.52;
 if(w&&x>west-ramp&&x<west)return Math.max(g,mix(leftApproach,left,clip((x-west+ramp)/ramp)));
 if(w&&x<east+ramp&&x>east)return Math.max(g,mix(right,rightApproach,clip((x-east)/ramp)));
 return g;
}
export function threadAllows(p,x,z,t=0){
 if(x<west-.2||x>east+.2||p.x<west-.2||p.x>east+.2)return true;
 const S=threadSway(p.x,t),u=Math.abs(p.z-thread.z-S.z);
 if(u>threadWidth(p.x)+.1||p.y<threadDeck(p.x,t)-.55)return true;
 return Math.abs(z-thread.z-threadSway(x,t).z)<=threadWidth(x)-.12;
}
export function threadIsOccupied(p){
 const f=(p.x-west)/span;
 return f>=0&&f<=1&&Math.abs(p.z-thread.z)<=threadWidth(p.x)+.24&&p.y>threadDeck(p.x)-.65;
}
