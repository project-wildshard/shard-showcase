// Real walkable survey alignment. This module is shared with the Atlas
// worker and intentionally has no dependency on the Three import map.
import {crownSeat} from './arc-crown-cirque.mjs';
const anchors=[[-.93,-.79],[-.83,-.733],[-.76,-.70],[-.64,-.73],[-.51,-.79],[-.40,-.83]].map(p=>crownSeat(...p));
const steps=[];let n=0;
for(let i=1;i<anchors.length;i++){
 const a=anchors[i-1],b=anchors[i],d=Math.hypot(b.x-a.x,b.z-a.z);
 steps.push({a,b,d,start:n,ux:(b.x-a.x)/d,uz:(b.z-a.z)/d});n+=d;
}
export const crownTrailLength=n;
export function crownTrailAt(m){
 const x=Math.max(0,Math.min(m,n)),s=steps.find(s=>x<=s.start+s.d)??steps.at(-1),k=x-s.start;
 return {x:s.a.x+s.ux*k,z:s.a.z+s.uz*k,ux:s.ux,uz:s.uz};
}
export function nearestCrownTrail(x,z){
 let distance=Infinity,metre=0;
 for(const s of steps){
  const at=Math.max(0,Math.min(s.d,(x-s.a.x)*s.ux+(z-s.a.z)*s.uz));
  const off=Math.hypot(s.a.x+s.ux*at-x,s.a.z+s.uz*at-z);
  if(off<distance){distance=off;metre=s.start+at;}
 }
 return {distance,metre};
}
export const crownRimLookout={id:'arc-crown-lookout',name:'Crown Rim · Overlook',...anchors.at(-1)};
