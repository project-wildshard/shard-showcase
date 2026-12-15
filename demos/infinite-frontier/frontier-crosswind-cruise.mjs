// Atlas-assisted sail cruise. This is real continuous movement; the
// waypoint never assigns position or altitude, including on arrival.
const bound=(q,l,h)=>Math.min(h,Math.max(l,q));
const SPEED=540,CRUISE_CLEARANCE=380,MAX_RISE=67,MAX_FALL=46,maxFullDt=.22;
export function crosswindCruiseStep(s,waypoint,seconds,ground){
 const dt=bound(seconds,0,maxFullDt),dx=waypoint.x-s.x,dz=waypoint.z-s.z,distance=Math.hypot(dx,dz);
 if(!Number.isFinite(distance)||distance<44)return {s,mode:'arrival',distance,moved:0};
 const xUnit=dx/distance,zUnit=dz/distance;
 // Ground corridor sampling remains bounded and also constrains the actual
 // per-frame movement, not just the desired cruise altitude.
 let horizon=-Infinity;
 for(let d=0;d<=560;d+=70)horizon=Math.max(horizon,ground(s.x+xUnit*Math.min(d,distance),s.z+zUnit*Math.min(d,distance)));
 if(!Number.isFinite(horizon))return {s,mode:'blocked',distance,moved:0};
 // Establish a stable approach before the waypoint. A late switch 1.1 km
 // out left the sail hundreds of metres above a low beach on arrival.
 const u=bound((distance-740)/5540,0,1),approach=u*u*(3-2*u);
 const clearance=106+(CRUISE_CLEARANCE-106)*approach;
 if(horizon+48>985)return {s,mode:'blocked',distance,moved:0};
 const targetAlt=Math.min(985,horizon+clearance),y=s.y+bound(targetAlt-s.y,-MAX_FALL*dt,MAX_RISE*dt);
 const speed=SPEED*bound((y-horizon-40)/190,0,1)*bound(distance/540,.16,1);
 const travel=Math.min(Math.max(0,distance-36),speed*dt);
 const x=s.x+xUnit*travel,z=s.z+zUnit*travel;
 const floor=Math.max(ground(x,z),ground((s.x+x)*.5,(s.z+z)*.5));
 if(!Number.isFinite(floor)||y<floor+19){
  return {s:{...s,y:Math.max(s.y,y),vy:0},mode:'climbing',distance,moved:0};
 }
 return {s:{...s,x,z,y,vy:0},mode:travel? 'cruising':'climbing',distance,moved:travel};
}
