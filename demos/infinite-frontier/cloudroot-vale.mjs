// A sheltered, eastward valley beyond Crown. Rendering, Atlas and player
// footing use the same continuous U/V field and the same taper at the edge.
import {glassCoilSeat} from './glasscoil-caldera.mjs';
export const CLOUDROOT={u:54540,v:17780,yaw:-.19,halfLength:4700,halfWidth:4020};
const C=Math.cos(CLOUDROOT.yaw),S=Math.sin(CLOUDROOT.yaw);
const clamp=x=>Math.max(0,Math.min(1,x));
const sm=(a,b,x)=>{const q=clamp((x-a)/(b-a));return q*q*(3-2*q)};
export function cloudRootLocal(u,v){
 const x=u-CLOUDROOT.u,z=v-CLOUDROOT.v;
 return {s:C*x-S*z,t:S*x+C*z};
}
export function cloudRootBed(s){return 290*Math.sin(s/1000+.56)+440*Math.sin(s/2380-.35);}
export function cloudRootSeat(s,t){
 return glassCoilSeat(CLOUDROOT.u+C*s+S*t,CLOUDROOT.v-S*s+C*t);
}
export function cloudRootProfile(u,v,original,N){
 if(Math.abs(u-CLOUDROOT.u)>5600||Math.abs(v-CLOUDROOT.v)>5040)return original;
 const {s,t}=cloudRootLocal(u,v),x=Math.abs(s)/CLOUDROOT.halfLength;
 const off=t-cloudRootBed(s),weight=(1-sm(.72,1,x))*(1-sm(2900,4020,Math.abs(off)));
 if(weight<=0)return original;
 const grain=N(s*.0011+20,t*.0014-88),hills=N(s*.00051-8,t*.00061+79);
 const broad=sm(230,1710,Math.abs(off))*(1-sm(2220,3630,Math.abs(off)));
 const face=(off>0?1.12:.86);
 const ashBands=(1-Math.abs(2*N(s*.0037-144,t*.0028+31)-1))**3.2;
 const benches=sm(155,380,Math.abs(off))*(1-sm(590,890,Math.abs(off)));
 const base=177+.038*s+grain*21+hills*19;
 const brook=(1-sm(3200,3960,Math.abs(s)))*(1-sm(3.,24.,Math.abs(off)))*5.45;
 const profile=base+face*broad*(157+99*hills+34*ashBands)+benches*(18+22*grain)-brook;
 return original+(profile-original)*weight;
}
export function isCloudRootVale(u,v){
 const {s,t}=cloudRootLocal(u,v);
 return Math.abs(s)<4270&&Math.abs(t-cloudRootBed(s))<2830;
}
const waypointS=-2010,waypointT=cloudRootBed(waypointS)+145;
export const cloudRootLandmark={id:'cloudroot-vale',name:'Cloudroot Vale',...cloudRootSeat(waypointS,waypointT)};
export function cloudRootReviewSeat(){
 const p=cloudRootLandmark,q=cloudRootSeat(-1550,cloudRootBed(-1550)+125);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.058};
}
export const cloudBrookLandmark={id:'cloudroot-stonebrook',name:'Cloudroot · Stonebrook',...cloudRootSeat(-1612,cloudRootBed(-1612)+24)};
export function cloudBrookSeat(){
 const a=cloudBrookLandmark,b=cloudRootSeat(-1455,cloudRootBed(-1455)+12);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.075};
}
export function cloudRootShelter(u,v){
 if(Math.abs(u-CLOUDROOT.u)>5400||Math.abs(v-CLOUDROOT.v)>4720)return 0;
 const a=cloudRootLocal(u,v),d=Math.abs(a.t-cloudRootBed(a.s));
 return (1-sm(3190,4720,Math.abs(a.s)))*(1-sm(2130,3940,d));
}
