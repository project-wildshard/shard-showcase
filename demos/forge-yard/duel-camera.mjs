const pitch=24*Math.PI/180;
const axis=yaw=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
export const DUEL_CAMERA_AXIS=axis(Math.atan2(3.35,7.15));
// A side-biased camera separates the silhouettes during the close-range spar.
export const SPAR_CAMERA_AXIS=axis(63*Math.PI/180);
export const DUEL_CAMERA_FOV=46;
const lowPitch=15*Math.PI/180, sparYaw=63*Math.PI/180;
export const DETAIL_SPAR_AXIS=[Math.sin(sparYaw)*Math.cos(lowPitch),Math.sin(lowPitch),Math.cos(sparYaw)*Math.cos(lowPitch)];
const tan=Math.tan(DUEL_CAMERA_FOV*Math.PI/360);

// Solve the distance from a fixed-angle camera to fit conservative actor bounds.
export function duelDistance(look,aspect,actors,[cx,sp,cz]=DUEL_CAMERA_AXIS,{minimum=6.35,mark=null,radius=0}={}){
 const cp=Math.hypot(cx,cz),sx=cx/cp,cYaw=cz/cp;
 let desired=minimum;
 const point=(x,y,z,hmargin,vmargin)=>{
   const dx=x-look.x,dy=y-look.y,dz=z-look.z;
   const along=dx*sx+dz*cYaw,depth=along*cp+dy*sp;
   const horizontal=dx*cYaw-dz*sx,vertical=dy*cp-along*sp;
   desired=Math.max(desired,depth+Math.abs(horizontal)/(hmargin*tan*aspect),depth+Math.abs(vertical)/(vmargin*tan));
 };
 for(const {x,z,radius,height} of actors)for(const ix of [-radius,radius])for(const iz of [-radius,radius])for(const h of [.02,height+.20])point(x+ix,h,z+iz,.86,.70);
 if(mark)for(let i=0;i<16;i++){const t=i/16*Math.PI*2;point(mark.x+radius*Math.cos(t),.025,mark.z+radius*Math.sin(t),.88,.76);}
 return desired;
}
