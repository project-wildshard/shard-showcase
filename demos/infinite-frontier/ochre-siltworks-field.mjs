export const siltworks={x:-1285,z:19244};
export const siltWalkIn={x:siltworks.x,z:siltworks.z-74,yaw:0,pitch:.027};
export const siltCourtSeat={x:siltworks.x+11,z:siltworks.z-6,yaw:-.84,pitch:.039};
export const siltTurn={x:siltworks.x,z:siltworks.z+58};
export const siltWaterSeat={x:-1196,z:19340};
export function siltWallX(t,k){
 const c=Math.cos(t),soft=.5*(c+Math.sqrt(c*c+.0225));
 return siltworks.x-28-(18+14*k)*soft-1.5*k;
}
export const siltArches=[siltworks.z-38,siltworks.z+23];
export const nearSiltTurn=(x,z)=>Math.hypot(x-siltTurn.x,z-siltTurn.z)<3.1;
export const atSiltworks=(x,z)=>Math.hypot(x-siltworks.x,z-siltworks.z)<1415;
// The route stays outside the decorative buttresses and physically solid
// gate supports. Flying bypasses these ground obstacles in the caller.
export function siltworksClear(x,z){
 if(Math.abs(x-siltworks.x)>94||Math.abs(z-siltworks.z)>80)return true;
 for(const gateZ of siltArches)for(const d of [-7.08,7.08])
  if(Math.hypot(x-siltworks.x-d,(z-gateZ)*.84)<1.66)return false;
 if(Math.hypot(x-siltTurn.x-1.7,z-siltTurn.z)<.35)return false;
 for(let k=0;k<3;k++){
  const r=59-3*k,v=(z-siltworks.z)/r;if(Math.abs(v)>1.01)continue;
  const t=Math.asin(Math.max(-1,Math.min(1,v)));
  for(const angle of [t,Math.sign(t||1)*Math.PI-t]){
   if(Math.abs(angle)>Math.PI*.805)continue;
   const ramp=siltWallX(angle,k);
   if(Math.abs(x-ramp)<1.0)return false;
  }
 }
 return true;
}
