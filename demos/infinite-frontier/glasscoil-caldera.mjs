// A distinct volcanic province. Two coalescing bowls use different
// ellipse orientations and a broken shared rim; the same field is used
// by rendering, physics, and the Atlas at all distances.
export const GLASSCOIL={x:258280,z:-168440,yaw:-.34,extent:5790};
const c=Math.cos(GLASSCOIL.yaw),s=Math.sin(GLASSCOIL.yaw);
const mix=(x,y,t)=>x+(y-x)*t;
const sm=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);};
export function glassCoilLocal(x,z){
 const a=x-GLASSCOIL.x,b=z-GLASSCOIL.z;return {u:c*a-s*b,v:s*a+c*b};
}
export function glassCoilSeat(u,v){return{x:GLASSCOIL.x+c*u+s*v,z:GLASSCOIL.z-s*u+c*v};}
export function glassBasins(u,v){
 const A=Math.hypot((u+530)/1560,(v+420)/1055),x=u-1425,y=v+1140;
 const B=Math.hypot((.82*x+.572*y)/1060,(-.572*x+.82*y)/724);
 return {A,B};
}
export function glassCoilHeight(x,z,original,N){
 const {u,v}=glassCoilLocal(x,z),d=Math.hypot(u,v);
 if(d>GLASSCOIL.extent)return original;
 const hull=1-sm(4280,GLASSCOIL.extent,d),{A,B}=glassBasins(u,v);
 if(hull<=0)return original;
 const az=Math.atan2(v+420,u+530),perturb=(N(u*.0038+70,v*.0033-36)-.5)*.22;
 const E=A+perturb+.048*Math.sin(az*7.1-.2)+.028*Math.cos(az*13.3);
 const angleB=Math.atan2(v+1140,u-1425),J=B+perturb*.72+.031*Math.cos(angleB*9.2);
 const country=64+50*N(u*.0014+10,v*.0012-20)+15*N(u*.0051+34,v*.0058+12);
 const erosion=.73+.27*N(u*.0041+13,v*.0044-3);
 const notch=(1-sm(.025,.27,Math.abs(Math.atan2(Math.sin(az-2.45),Math.cos(az-2.45)))))*
   (.66+.28*sm(.98,1.12,A));
 const slopes=sm(.71,1.16,E)*(1-sm(1.37,2.34,E)),
    farther=sm(.65,1.13,J)*(1-sm(1.32,2.17,J));
 const glassShelf=sm(.80,.86,E)*(1-sm(.99,1.14,E))*37,
  faultRibs=1-Math.abs(2*N(u*.0091+28,v*.0083-68)-1);
 const outer=country+Math.max(slopes*(346-275*notch),farther*214)*erosion+
   glassShelf+Math.pow(faultRibs,3.8)*slopes*34;
 const floorA=-6+9*N(u*.0054+12,v*.0048-31)+.9*Math.sin(v*.038);
 const floorB=-4+8*N(u*.0066-41,v*.0057-8);
 const a=mix(floorA,outer,sm(.49,.75,A)),b=mix(floorB,outer,sm(.51,.77,B));
 const smooth=outer-Math.max(outer-a,outer-b);
 return mix(original,smooth,hull);
}
export function glassCoilReviewSeat(){
 const p=glassCoilSeat(-1051,-1578),q=glassCoilSeat(-920,-1578);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.105};
}
