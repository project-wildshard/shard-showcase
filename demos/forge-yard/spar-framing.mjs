// The local flank test can stack the two actors on one ray. Keep the
// normal view until the lead actor enters that ray, then orbit 49°.
// Hysteresis keeps the camera from chattering at the boundary.
const deg=Math.PI/180;
const normal={yaw:63*deg,pitch:24*deg};
export function createSparFraming({steady=false}={}){
 const flank=(steady?16:112)*deg;
 let onFlank=false,yaw=normal.yaw;
 return (px,pz,dt,cut=false)=>{
  if(cut){onFlank=false;yaw=normal.yaw;}
  const range=Math.hypot(px,pz);
  const spread=Math.abs(px*Math.cos(normal.yaw)-pz*Math.sin(normal.yaw))/Math.max(.01,range);
  onFlank=onFlank?px>.66&&range>1.32&&spread<.70:px>1.02&&range>1.63&&spread<.45;
  const target=onFlank?flank:normal.yaw;
  yaw+=(target-yaw)*(1-Math.exp(-Math.min(Math.max(dt,0),.05)*5.8));
  const c=Math.cos(normal.pitch);
  return {axis:[Math.sin(yaw)*c,Math.sin(normal.pitch),Math.cos(yaw)*c],yaw,onFlank};
 };
}

// Recover a clear read around the forged shoulder without snapping controls.
// The native camera only drifts when the bodies would otherwise stack.
export const allowExecutionerReadCamera=aspect=>Number.isFinite(aspect)&&aspect>=1.18;

export function createExecutionerReadCamera({frontal=false}={}){
 const aim=(frontal?36:63)*deg,pitch=(frontal?10.75:15)*deg;
 let yaw=aim,mode=0;
 const spread=(x,z,a,r)=>Math.abs(x*Math.cos(a)-z*Math.sin(a))/Math.max(r,.001);
 return (x,z,dt,cut=false)=>{
  if(cut){mode=0;yaw=aim;}
  const range=Math.hypot(x,z),home=spread(x,z,aim,range);
  if(range>.91){
   if(home>.62)mode=0;
   else if(home<.45&&!mode){
    const high=spread(x,z,aim+23*deg,range),low=spread(x,z,aim-23*deg,range);
    const best=high>=low?high:low;
    if(best>home+.14)mode=high>=low?1:-1;
   }
  }
  const target=aim+mode*23*deg;
  yaw+=(target-yaw)*(1-Math.exp(-Math.min(Math.max(dt,0),.05)*4.3));
  const c=Math.cos(pitch);
  return {axis:[Math.sin(yaw)*c,Math.sin(pitch),Math.cos(yaw)*c],yaw,onFlank:mode!==0};
 };
}

// Narrow screens have less horizontal room and need a longer camera arm.
// A small ground-hugging drift separates overlapped fighters without
// backing up into the steel roof. Fit both actors and the ring after it.
export function createExecutionerPortraitRead(base){
 const aim=Math.atan2(base[0],base[2]);
 const pitch=Math.atan2(base[1],Math.hypot(base[0],base[2]));
 const excursion=12*deg;
 let mode=0,yaw=aim;
 const spread=(x,z,a,r)=>Math.abs(x*Math.cos(a)-z*Math.sin(a))/Math.max(r,.001);
 return (x,z,dt,cut=false)=>{
  if(cut){mode=0;yaw=aim;}
  const range=Math.hypot(x,z);
  if(range>.86){
   const home=spread(x,z,aim,range);
   if(home>.63)mode=0;
   else if(!mode&&home<.41){
    const high=spread(x,z,aim+excursion,range),low=spread(x,z,aim-excursion,range);
    if(Math.max(high,low)>home+.10)mode=high>=low?1:-1;
   }
  }
  const target=aim+mode*excursion;
  const step=1-Math.exp(-Math.max(0,Math.min(dt,.05))*4.6);
  yaw+=(target-yaw)*step;
  const displacement=Math.min(1,Math.abs(yaw-aim)/excursion);
  const low=pitch-3.9*deg*displacement,c=Math.cos(low);
  return {yaw,onFlank:mode!==0,axis:[Math.sin(yaw)*c,Math.sin(low),Math.cos(yaw)*c]};
 };
}
