import assert from 'node:assert/strict';
import{frostQuaySeat,frostQuayDeck}from'./frostglass-inlet-field.mjs';
import{groundAtWalk,height}from'./world.mjs';
import{FROST_SKIFF_COURSE,frostSkiffHull}from'./frostglass-inlet-skiff-route.mjs';
import{buildFrostQuays}from'./frostglass-twin-quays.mjs';
const q=buildFrostQuays();assert(q.receipt.physicalWood&&q.receipt.connectedUnderfoot);q.dispose();
let samples=0,head=-Infinity;
for(let u=-1.3;u<14;u+=.31)for(const w of [-2.95,-1.5,0,1.5,2.95]){
 const p=frostQuaySeat(1,u,w),deck=frostQuayDeck(1,u),y=height(p.x,p.z),upper=groundAtWalk(p.x,p.z)-deck;
 assert(y<deck+.11&&upper<.07,JSON.stringify({u,w,y,deck,upper}));
 head=Math.max(head,upper);samples++;
}
for(let i=1;i<FROST_SKIFF_COURSE.length;i++){const a=FROST_SKIFF_COURSE[i-1],b=FROST_SKIFF_COURSE[i],yaw=Math.atan2(b.x-a.x,b.z-a.z);for(let k=0;k<=20;k++)assert(frostSkiffHull(a.x+(b.x-a.x)*k/20,a.z+(b.z-a.z)*k/20,yaw));}
console.log(JSON.stringify({pierGradeSamples:samples,worstVisibleGroundRelativeToDeck:head,coveredBoatCourse:true}));
