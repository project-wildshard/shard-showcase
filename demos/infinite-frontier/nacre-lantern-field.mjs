import {nacreSeat,nacreWalk} from './nacre-sound-field.mjs';
const s=-190;
export const NACRE_LANTERN={id:'nacre-pearl-lantern',name:'Nacre · Pearl Lantern',...nacreSeat(s,nacreWalk(s)-19),s,v:nacreWalk(s)-19};
const p=nacreSeat(s+1,NACRE_LANTERN.v),m=Math.hypot(p.x-NACRE_LANTERN.x,p.z-NACRE_LANTERN.z);
const sx=(p.x-NACRE_LANTERN.x)/m,sz=(p.z-NACRE_LANTERN.z)/m;
export const nacreLanternSeat=(a,b)=>({x:NACRE_LANTERN.x+sx*a-sz*b,z:NACRE_LANTERN.z+sz*a+sx*b});
export function nacreLanternLocal(x,z){
 const a=x-NACRE_LANTERN.x,b=z-NACRE_LANTERN.z;return {a:a*sx+b*sz,b:b*sx-a*sz,r:Math.hypot(a,b)};
}
export const nacreLanternNear=(x,z)=>Math.hypot(x-NACRE_LANTERN.x,z-NACRE_LANTERN.z)<1070;
export function nacreLanternCanUse(state,ground){
 const e=nacreLanternLocal(state.x,state.z);
 return e.r<7.3&&Math.abs(state.y-ground)<3.1;
}
export function nacreLanternAllows(state,x,z){
 if(Math.hypot(x-NACRE_LANTERN.x,z-NACRE_LANTERN.z)>6.0)return true;
 const q=nacreLanternLocal(x,z),old=nacreLanternLocal(state.x,state.z);
 if(q.r<3.65||q.r>5.55||old.r>5.55&&q.r<3.64)return true;
 return q.a<-3.05&&Math.abs(q.b)<1.34;
}
export function nacreLanternEntry(){
 const a=nacreLanternSeat(-57,1.1),b=nacreLanternSeat(-1,0);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.094};
}
