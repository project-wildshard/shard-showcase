// A sheltered, eastward valley beyond Crown. Rendering, Atlas and player
// footing use the same continuous U/V field and the same taper at the edge.
import {glassCoilSeat} from './glasscoil-caldera.mjs';
export const CLOUDFALL={s:1986,drop:31.8};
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
 const head=CLOUDFALL.s+(.23*off+2.6*Math.sin(off*.13))*sm(14,46,Math.abs(off));
 const shelf=(17.7*sm(head-6,head+14,s)+14.1*sm(head+41,head+57,s))*(1-sm(2310,3820,s))*(1-sm(100,343,Math.abs(off)));
 const scour=4.8*Math.exp(-((s-head+45)**2)/1410)*(1-sm(10,73,Math.abs(off)));
 const profile=base+face*broad*(157+99*hills+34*ashBands)+benches*(18+22*grain)-brook+shelf-scour;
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
export const cloudRootVistaLandmark={id:'cloudroot-high-shoulder',name:'Cloudroot · High Shoulder',...cloudRootSeat(-680,cloudRootBed(-680)+1640)};
export function cloudRootVista(){
 const a=cloudRootVistaLandmark,b=cloudRootSeat(190,cloudRootBed(190));
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.162};
}
export function cloudRootBrookSound(u,v){
 const p=cloudRootLocal(u,v),d=Math.abs(p.t-cloudRootBed(p.s));
 const range=(1-sm(23,118,d))*sm(-3570,-3250,p.s)*(1-sm(2500,2760,p.s));
 const riffle=.70+.22*Math.sin(.019*p.s+.3)**2+.08*Math.sin(.047*p.s)**2;
 return range*riffle;
}
export const cloudMillLandmark={id:'cloudroot-watermill',name:'Stonebrook · Willow Mill',...cloudRootSeat(-1192,cloudRootBed(-1192)+30)};

// Physical way between the east bridge approach and the mill control.
// Piecewise cubic Hermite handles blue-water setback and makes the
// intersecting paths meet perpendicular to the bridge.
const POST_ROAD=[[-1450,cloudRootBed(-1450)+29],[-1445,cloudRootBed(-1445)+42],[-1422,cloudRootBed(-1422)+53],[-1374,cloudRootBed(-1374)+41],[-1324,cloudRootBed(-1324)+34],[-1274,cloudRootBed(-1274)+48],[-1231,cloudRootBed(-1231)+48],[-1201,cloudRootBed(-1192)+33]];
const tangent=(i,k)=>(POST_ROAD[Math.min(i+1,POST_ROAD.length-1)][k]-POST_ROAD[Math.max(0,i-1)][k])*(i===0||i===POST_ROAD.length-1?1:.49);
export function cloudPostRoadPoint(u){
 u=Math.max(0,Math.min(POST_ROAD.length-1,u));
 const i=Math.min(POST_ROAD.length-2,Math.floor(u)),p=u-i,p2=p*p,p3=p2*p;
 const value=k=>(2*p3-3*p2+1)*POST_ROAD[i][k]+(p3-2*p2+p)*tangent(i,k)+(-2*p3+3*p2)*POST_ROAD[i+1][k]+(p3-p2)*tangent(i+1,k);
 return {s:value(0),t:value(1),...cloudRootSeat(value(0),value(1))};
}
export const cloudPostRoadSegments=POST_ROAD.length-1;
const roadSpacing=.1,roadSamples=Array.from({length:71},(_,i)=>cloudPostRoadPoint(i*roadSpacing));
export function cloudPostRoadDistance(s,t){
 if(s< -1462||s> -1188)return Infinity;
 let result=Infinity;
 for(let i=1;i<roadSamples.length;i++){
  const a=roadSamples[i-1],b=roadSamples[i],x=b.s-a.s,z=b.t-a.t;
  const f=clamp(((s-a.s)*x+(t-a.t)*z)/(x*x+z*z));
  result=Math.min(result,Math.hypot(s-a.s-x*f,t-a.t-z*f));
 }
 return result;
}
export const cloudFallLandmark={id:'cloudroot-folded-falls',name:'Stonebrook · Folded Falls',...cloudRootSeat(CLOUDFALL.s-78,cloudRootBed(CLOUDFALL.s-78)+42)};
export function cloudFallSeat(){
 const a=cloudFallLandmark,b=cloudRootSeat(CLOUDFALL.s+14,cloudRootBed(CLOUDFALL.s+14)-2);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.096};
}

// Long overland way from Willow Mill to the falls. This is sampled in game
// coordinates by the ground path, marker field and vegetation clearance.
const FALLS_WAY_START=-1201,FALLS_WAY_END=1908;
export const cloudFallsWayRange=[FALLS_WAY_START,FALLS_WAY_END];
export function cloudFallsWayPoint(s){
 const f=(s-FALLS_WAY_START)/(FALLS_WAY_END-FALLS_WAY_START),ordinary=cloudRootBed(s)+
  40+18*Math.sin(f*Math.PI)+13*Math.sin(2*Math.PI*5*f)**2+6*Math.sin(2*Math.PI*8*f)*Math.sin(f*Math.PI);
 const mouth=cloudRootBed(-1192)+33,forecourt=(1-sm(0,18,s-FALLS_WAY_START));
 const t=ordinary*(1-forecourt)+mouth*forecourt+12*Math.sin(Math.PI*sm(0,35,s-FALLS_WAY_START));
 return {...cloudRootSeat(s,t),s,t};
}
export function cloudFallsWayDistance(s,t){
 if(s<FALLS_WAY_START-16||s>FALLS_WAY_END+16)return Infinity;
 const a=cloudFallsWayPoint(Math.max(FALLS_WAY_START,Math.min(FALLS_WAY_END,s)));
 const dz=(cloudFallsWayPoint(a.s+1).t-cloudFallsWayPoint(a.s-1).t)*.5;
 return Math.hypot(Math.max(FALLS_WAY_START-s,0,s-FALLS_WAY_END),(a.t-t)/Math.hypot(1,dz));
}
