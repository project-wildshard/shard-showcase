// Natural travertine basins embedded in Whitecrown's leeward gully.
// This file takes native elevation as input to avoid circular sampling.
const clamp=(q,a=0,b=1)=>Math.min(b,Math.max(a,q));
const smooth=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x);};
export const warmGully={x:124,z:-16630,minX:37,maxX:237,minZ:-16752,maxZ:-16542};
export const thermalPools=[
 {x:153,z:-16695,rx:13.3,rz:15.6,y:169.7,orientation:.32,tone:0},
 {x:117,z:-16642,rx:17.9,rz:20.8,y:155.8,orientation:-.27,tone:1},
 {x:105,z:-16584,rx:11.8,rz:14.2,y:145.2,orientation:.12,tone:2},
];
for(const f of thermalPools){f.ca=Math.cos(f.orientation);f.sa=Math.sin(f.orientation);}
export function thermalOutline(f,a){return 1+.11*Math.sin(a*3+.49*f.tone)+.045*Math.sin(a*7-1.18*f.tone);}
export function thermalLocal(f,x,z){
 const dx=x-f.x,dz=z-f.z,u=(dx*f.ca-dz*f.sa)/f.rx,v=(dx*f.sa+dz*f.ca)/f.rz,a=Math.atan2(v,u);
 return {u,v,a,r:Math.hypot(u,v)/thermalOutline(f,a)};
}
export function thermalWorld(f,u,v){return {x:f.x+u*f.rx*f.ca+v*f.rz*f.sa,z:f.z-u*f.rx*f.sa+v*f.rz*f.ca};}
export function thermalProfile(f,r){
 if(r<.79)return f.y-2.8+1.2*r*r;
 if(r<1.03)return f.y-2.05+3.42*smooth(.79,1.03,r);
 return f.y+1.37+1.8*smooth(1.03,1.62,r);
}
export function whitecrownThermalRelief(x,z,native){
 if(x<warmGully.minX||x>warmGully.maxX||z<warmGully.minZ||z>warmGully.maxZ)return native;
 let h=native;
 for(const f of thermalPools){
  const r=thermalLocal(f,x,z).r,m=1-smooth(1.10,1.78,r);
  h+=(thermalProfile(f,r)-h)*m;
 }
 return h;
}
export const thermalArrival={x:72,z:-16577,yaw:Math.PI,pitch:.04};
export const thermalView={x:80,z:-16622,yaw:1.58,pitch:.05};
export const thermalSurvey={x:71.8,z:-16647};
export const nearThermalSurvey=(x,z)=>Math.hypot(x-thermalSurvey.x,z-thermalSurvey.z)<3.1;

// Ski the approach on a shelf. The actual rim remains tied to terrain;
// no surface is extended across the wet bowls.
export function thermalEdge(x,z){
 return Math.min(...thermalPools.map(f=>thermalLocal(f,x,z).r));
}
