import {NACRE_HARP} from './nacre-outer-harp-field.mjs';
import {nacreLocal,nacreSeat,nacreBarSeat,nacreZone} from './nacre-sound-field.mjs';
import {landingJetties,nacreJettySeat,nacreJettyDeck} from './nacre-landing-jetty-field.mjs';
import {WATER,groundAtWalk} from './world.mjs';
import {hullAdmissible} from './blackglass-skiff-route.mjs';
const bar=nacreBarSeat(.612),m=nacreLocal(bar.x,bar.z);
const to=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
export const nacreSkiffDocks=landingJetties.map(a=>{
 const d=a.end+8,foot=nacreJettySeat(a,d,a.w-.61),boat=nacreJettySeat(a,d,6.05),deep=nacreJettySeat(a,d-28,6.05);
 return {...boat,foot,bearing:to(boat,deep),deck:nacreJettyDeck(a,d),id:a.id};
});
const west=landingJetties[0],east=landingJetties[1];
// Approach the east jetty from its seaward side before angling in.
// The deep fairway is deliberately wider than the actual mooring slip.
export const NACRE_COAST_COURSE=[
 nacreSkiffDocks[0],nacreJettySeat(west,west.end-20,6.05),
 nacreSeat(-1493,m.v),nacreSeat(-1090,m.v),
 nacreJettySeat(east,east.end-23,9.7),nacreJettySeat(east,east.end+1,9.2),
 nacreSkiffDocks[1]
];
export const NACRE_HARP_COURSE=[
 nacreSkiffDocks[0],nacreJettySeat(west,west.end-23,6.05),
 nacreSeat(-1578,-177),nacreSeat(-1632,-531),nacreSeat(-1619,-839),
 nacreSeat(NACRE_HARP.s,NACRE_HARP.v+135),nacreSeat(NACRE_HARP.s,NACRE_HARP.v-72)
];
export const NACRE_HARP_STRAIT='nacre-outer-harp-by-skiff';
const stave=landingJetties[2];
export const NACRE_STAVE_LANDING='nacre-stavehaven-landfall';
export const NACRE_STAVE_COURSE=[
 ...NACRE_HARP_COURSE,
 nacreSeat(-1808,-1378),nacreSeat(-1934,-1443),
 nacreJettySeat(stave,stave.end-27,8.8),nacreJettySeat(stave,stave.end+2,8.1),
 nacreSkiffDocks[2]
];

export const nacreHelmWaypointReach=leg=>leg===1?9:leg>=4?5:17;
export const NACRE_NARROWS_CHANNEL={id:'nacre-ferry-narrows-channel',name:'Nacre · Inner Narrows Channel',x:bar.x,z:bar.z};
export function nacreSkiffEntry(which=0){
 const a=nacreSkiffDocks[which];
 return {...a.foot,yaw:a.bearing,pitch:-.085};
}
export const nacreSkiffNear=(x,z)=>nacreZone(x,z)>.62&&nacreSkiffDocks.some(a=>Math.hypot(a.x-x,a.z-z)<1100);
export const nacreSkiffCanBoard=(p,i)=>{const d=nacreSkiffDocks[i];return d&&Math.hypot(p.x-d.foot.x,p.z-d.foot.z)<3.5&&Math.abs(p.y-d.deck)<.65;};
export const nacreSkiffMoor=(p)=>nacreSkiffDocks.findIndex(d=>Math.hypot(p.x-d.x,p.z-d.z)<5.65&&Math.abs(p.vesselSpeed??0)<2.8);
export function nacreSkiffHull(x,z,bearing,surface=groundAtWalk){
 if(nacreZone(x,z)<.55||!hullAdmissible(x,z,bearing,surface))return false;
 const p=nacreLocal(x,z);
 for(const a of landingJetties){
  const d=(p.v-a.shore)*(a.axis??1);
  if(Math.abs(p.s-a.s)<a.w+2.21&&d>a.end-4.5&&d<a.start+6.3)return false;
 }
 return true;
}
export function nacreCoastPassage(start){
 let last=null,distance=0,through=false,harpLeg=0;
 return {advance(q){
  if(last){const d=Math.hypot(q.x-last.x,q.z-last.z);if(d>23){distance=0;through=false;harpLeg=0;}else distance+=d;}
  last={x:q.x,z:q.z};
  if(Math.hypot(q.x-bar.x,q.z-bar.z)<75)through=true;
  if(start!==0)return;
  const loc=nacreLocal(q.x,q.z),ds=Math.abs(loc.s-NACRE_HARP.s),dv=loc.v-NACRE_HARP.v;
  if(harpLeg===0&&ds<30&&dv>61&&dv<106)harpLeg=1;
  if(harpLeg===1&&ds<21&&Math.abs(dv)<20)harpLeg=2;
  if(harpLeg===2&&ds<27&&dv<-53&&dv>-104)harpLeg=3;
 },harpPassed(){return harpLeg===3&&distance>1230;},landedStave(port){return port===2&&harpLeg===3&&distance>1700;},passed(port){return start===0&&port===1&&distance>1130&&through;},state(){return{distance,through,harpLeg};}};
}
