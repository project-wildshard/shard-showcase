import {WATER,clip} from './world.mjs';
export const ochreSwimStart={x:-1274,z:19450,yaw:Math.PI/2,pitch:-.031};
export function chooseSwimming(before,y,floor,level=WATER){
 const depth=level-floor;
 return before?depth>.23&&y<level+.48:depth>1.14&&y<level+.47;
}
// Input and collision mirror the walking integrator. A raised dock is not
// a climbable ledge from the water; exit by a real shore or an existing ramp.
export function surfaceSwimStep(s,input,seconds,surface,allow=()=>true,level=WATER){
 const dt=clip(seconds,0,.065),yaw=s.yaw,pitch=s.pitch;
 const [a,b]=[+input.forward- +input.back,+input.right- +input.left],n=Math.hypot(a,b)||1;
 const c=Math.cos(yaw),q=Math.sin(yaw),pace=input.fast?11.2:6.6;
 const dx=(q*a+c*b)*pace*dt/n,dz=(c*a-q*b)*pace*dt/n;
 let x=s.x,z=s.z;
 const allowed=(pX,pZ)=>{
  const h=surface(pX,pZ),native=surface(x,z);
  return h<=Math.max(level+.68,native+.53)&&allow(s,pX,pZ);
 };
 if(allowed(x+dx,z))x+=dx;
 if(allowed(x,z+dz))z+=dz;
 const bed=surface(x,z),float=level-1.17;
 const y=Math.max(bed,s.y+(float-s.y)*Math.min(1,dt*8));
 return {x,y,z,yaw,pitch,vy:0};
}
