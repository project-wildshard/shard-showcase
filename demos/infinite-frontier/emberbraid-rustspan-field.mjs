import {EMBERBRAID,emberAxis,emberSeat,emberLocal} from './emberbraid-fan-field.mjs';
const s=-1151,v=emberAxis(s),smooth=(a,b,t)=>{const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3-2*q);};
export const RUSTSPAN={id:'emberbraid-rustspan',name:'Emberbraid · Rustspan',...emberSeat(s,v),yaw:EMBERBRAID.yaw,from:-99,to:99,tint:'#bc835a'};
export const rustSeat=(u,w)=>emberSeat(s+u,v+w);
export function rustLocal(x,z){const a=emberLocal(x,z);return {u:a.s-s,v:a.v-v};}
export const rustNear=(x,z)=>Math.hypot(x-RUSTSPAN.x,z-RUSTSPAN.z)<1290;
export const rustDeck=w=>16.55+4.12*(1-smooth(73,99,Math.abs(w)));
export const rustSpanFoot=w=>Math.abs(w)<99;
export function rustFloor(x,z,h,y){
 if(Math.abs(x-RUSTSPAN.x)>96||Math.abs(z-RUSTSPAN.z)>103)return h;
 const q=rustLocal(x,z),deck=rustDeck(q.v);
 return Math.abs(q.u)<3.06&&rustSpanFoot(q.v)&&(y>=deck-1.15)?Math.max(h,deck):h;
}
export function rustClear(p,x,z){
 if(Math.abs(x-RUSTSPAN.x)>100||Math.abs(z-RUSTSPAN.z)>110)return true;
 const a=rustLocal(p.x,p.z),b=rustLocal(x,z);
 return !(Math.abs(a.v)<97.6&&Math.abs(a.u)<3.16&&p.y>=rustDeck(a.v)-.39&&p.y<rustDeck(a.v)+1.56)||
   Math.abs(b.u)<2.88||Math.abs(b.v)>98.1;
}
export function rustEntry(){
 const a=rustSeat(0,105),b=rustSeat(0,80);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.052};
}
