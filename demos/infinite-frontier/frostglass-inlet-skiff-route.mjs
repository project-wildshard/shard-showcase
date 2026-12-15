import {WATER,groundAtWalk} from './world.mjs';
import {FROST_QUAYS,frostQuaySeat,frostQuayDeck,frostQuayLocal,frostglassSeat,frostglassZone,frostglassLocal} from './frostglass-inlet-field.mjs';
const heading=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
export const frostSkiffDocks=FROST_QUAYS.map((q,i)=>{
 const moored=frostQuaySeat(i,q.span+5.8,i?-1.8:1.5),forward=frostQuaySeat(i,q.span+48,0);
 const foot=frostQuaySeat(i,q.span-3.18,0);
 return {...moored,foot,bearing:heading(moored,forward),deck:frostQuayDeck(i,q.span-3.18),id:q.id};
});
export const FROST_SKIFF_COURSE=[frostSkiffDocks[0],frostglassSeat(661,-493),frostglassSeat(669,-352),frostglassSeat(678,-207),frostSkiffDocks[1]];
export const FROST_SKIFF_CROSSING='frostglass-needle-skiff-crossed';
export const frostSkiffEntry=()=>{const a=frostSkiffDocks[0];return {...a.foot,yaw:a.bearing,pitch:-.084};};
export const frostSkiffNear=(x,z)=>frostglassZone(x,z)>.58&&frostSkiffDocks.some(p=>Math.hypot(x-p.x,z-p.z)<900);
export const frostSkiffCanBoard=(p,i)=>{const q=frostSkiffDocks[i];return !!q&&Math.hypot(p.x-q.foot.x,p.z-q.foot.z)<3.35&&Math.abs(p.y-q.deck)<.67;};
export const frostSkiffMoor=p=>frostSkiffDocks.findIndex(q=>Math.hypot(p.x-q.x,p.z-q.z)<6.6&&Math.abs(p.vesselSpeed??0)<2.75);
export function frostSkiffHull(x,z,bearing,surface=groundAtWalk){
 if(frostglassZone(x,z)<.55)return false;
 const X=Math.sin(bearing),Z=Math.cos(bearing);
 for(const [a,b] of [[0,0],[3.55,0],[-3.09,0],[.8,1.08],[.8,-1.08],[-1.8,.95],[-1.8,-.95]]){
  if(surface(x+X*a+Z*b,z+Z*a-X*b)>WATER-1.0)return false;
 }
 for(let i=0;i<2;i++){
  const p=frostQuayLocal(i,x,z),q=FROST_QUAYS[i];
  if(Math.abs(p.w)<4.6&&p.u> -2&&p.u<q.span+2.25)return false;
 }
 return true;
}
export function frostSkiffPassage(start){
 let last=null,metres=0,centre=false;
 return {advance(p){
  if(last){const d=Math.hypot(p.x-last.x,p.z-last.z);if(d>25){metres=0;centre=false;}else metres+=d;}
  last={x:p.x,z:p.z};const q=frostglassLocal(p.x,p.z);
  if(Math.abs(q.s-670)<82&&Math.abs(q.v+358)<50)centre=true;
 },reached(port){return port===1&&start===0&&centre&&metres>423;},state(){return {metres,centre,start};}};
}
