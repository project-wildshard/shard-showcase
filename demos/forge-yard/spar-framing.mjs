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

export function createExecutionerReadCamera(){
 const aim=63*deg,pitch=15*deg;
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
