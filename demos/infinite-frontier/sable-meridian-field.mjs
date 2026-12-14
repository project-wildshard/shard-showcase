import {clip,groundAtWalk} from './world.mjs';

export const meridian={x:22724,z:6830,r:38.5};
const {x:X,z:Z}=meridian;
const sample=(x,z)=>groundAtWalk(X+x,Z+z);
const knots=[];
for(let a=0;a<36;a++){
 const t=a*Math.PI/18;knots.push(sample(38.5*Math.sin(t),38.5*Math.cos(t)));
}
export const courtY=Math.max(sample(0,0)+.47,...knots.map(y=>y+.18));
export const meridianEntry={x:X,z:Z+74.0,yaw:Math.PI,pitch:.009};
export const meridianVista={x:X-15.8,z:Z+22.65,yaw:2.53,pitch:.143};
export const meridianGateAngles=[0,Math.PI*.69,Math.PI*1.40];
export function inMeridianGate(angle){
 return meridianGateAngles.some(a=>Math.abs(Math.atan2(Math.sin(a-angle),Math.cos(a-angle)))<.112);
}
export const wheel={x:X,z:Z+11.18};
const smooth=t=>{t=clip(t);return t*t*(3.-2.*t);};
export const insideMeridian=(x,z)=>Math.hypot(x-X,z-Z)<42;
export function meridianDeck(x,z,y){
 const u=x-X,v=z-Z,r=Math.hypot(u,v);
 if(r<meridian.r)return Math.max(y,courtY);
 if(Math.abs(u)>4.47||v<meridian.r||v>meridian.r+16.5)return y;
 return Math.max(y,courtY+(y-courtY)*smooth((v-meridian.r)/16.5));
}
export const atMeridianWheel=(x,z,y)=>Math.hypot(x-wheel.x,z-wheel.z)<3.05&&Math.abs(y-courtY)<1.24;
export function meridianAllows(x,z){
 if(!insideMeridian(x,z))return true;
 const a=x-X,b=z-Z,r=Math.hypot(a,b);
 if(r<6.95||r>30.50&&r<33.92&&!inMeridianGate(Math.atan2(a,b)))return false;
 return true;
}
