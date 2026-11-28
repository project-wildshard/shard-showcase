const pitch=24*Math.PI/180;
const axis=yaw=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
export const DUEL_CAMERA_AXIS=axis(Math.atan2(3.35,7.15));
// A side-biased camera separates the silhouettes during the close-range spar.
export const SPAR_CAMERA_AXIS=axis(63*Math.PI/180);
export const DUEL_CAMERA_FOV=46;
const tan=Math.tan(DUEL_CAMERA_FOV*Math.PI/360);

// Solve the distance from a fixed-angle camera to fit conservative actor bounds.
export function duelDistance(look,aspect,actors,[cx,sp,cz]=DUEL_CAMERA_AXIS){
 const cp=Math.hypot(cx,cz),sx=cx/cp,cYaw=cz/cp;
 let desired=6.35;
 for(const {x,z,radius,height} of actors){
  for(let ix of [-radius,radius])for(let iz of [-radius,radius])for(let h of [.02,height+.20]){
   const dx=x+ix-look.x,dy=h-look.y,dz=z+iz-look.z;
   const along=dx*sx+dz*cYaw,depth=along*cp+dy*sp;
   const horizontal=dx*cYaw-dz*sx,vertical=dy*cp-along*sp;
   desired=Math.max(desired,depth+Math.abs(horizontal)/(.86*tan*aspect),depth+Math.abs(vertical)/(.70*tan));
  }
 }
 return desired;
}
