// Collapse amphitheatre farther east than the First Arc ridge. Absolute
// geographic field, shared by walking, flight clearance, map and render LOD.
import {glassCoilSeat} from './glasscoil-caldera.mjs';
export const CROWN={u:42410,v:6790,a:2530,b:1810,yaw:.43};
const cos=Math.cos(CROWN.yaw),sin=Math.sin(CROWN.yaw),PI=Math.PI;
const clip=x=>Math.max(0,Math.min(1,x));
const sm=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t)};
const angleDiff=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
export function crownLocal(u,v){
 const x=u-CROWN.u,z=v-CROWN.v;
 const a=(cos*x-sin*z)/CROWN.a,b=(sin*x+cos*z)/CROWN.b;
 return {a,b,r:Math.hypot(a,b),bearing:Math.atan2(b,a)};
}
function crownUV(a,b){
 const x=a*CROWN.a,z=b*CROWN.b;return [CROWN.u+x*cos+z*sin,CROWN.v-x*sin+z*cos];
}
export function crownSeat(a,b){return glassCoilSeat(...crownUV(a,b));}
export function crownCirqueHeight(u,v,base,N){
 if(Math.abs(u-CROWN.u)>4900||Math.abs(v-CROWN.v)>4100)return base;
 const {a,b,r,bearing:q}=crownLocal(u,v);
 const outer=1-sm(1.20,1.74,r);
 if(outer<=0)return base;
 const n=N(u*.00165+122,v*.0022-46);
 // Broken arcs, not a ring ridge. A breached shelf leads in from the
 // southwest and a fan of ribs makes the northeast wall read at 4 km.
 const rift=1-sm(.17,.49,angleDiff(q,-2.17));
 const crescent=.69+.31*Math.sin(q+.48);
 const shift=r+.049*Math.sin(5*q-.7)+.027*Math.sin(11*q+2.3)+(n-.5)*.072;
 const wall=sm(.49,.93,shift)*(1-sm(1.04,1.48,shift));
 const floor=1-sm(.38,.81,shift);
 const ridged=Math.pow(1-Math.abs(2*N(u*.0031-47,v*.0048+71)-1),3.4);
 const choke=sm(.71,.94,r)*(1-sm(.97,1.22,r))*rift;
 const talus=sm(.46,.80,r)*(1-sm(.90,1.03,r));
 const wallH=(137+61*crescent+27*ridged)*wall*(1-.85*rift);
 const bed=148*floor*(.88+.12*Math.sin(6*a+2*b));
 const debris=27*talus*ridged;
 // Keep a gently sloped saddle at the breach instead of flattening a
 // rectangular footprint or creating a step at rim joins.
 return Math.min(927,base+(wallH+debris-bed-22*choke)*outer);
}
export const crownShoulder=crownSeat(-.93,-.79);
export const crownLandmark={id:'arc-crown-cirque',name:'Crown Cirque · Broken Rim',...crownShoulder};
export function crownReviewSeat(){
 const to=crownSeat(-.76,-.70);
 return {...crownShoulder,yaw:Math.atan2(to.x-crownShoulder.x,to.z-crownShoulder.z),pitch:-.057};
}
export const crownNorthRim={id:'arc-crown-north-rim',name:'Crown Cirque · North Lip',...crownSeat(.017,1.019)};
export function crownNorthLook(){
 const b=crownSeat(.018,.29);
 return {...crownNorthRim,yaw:Math.atan2(b.x-crownNorthRim.x,b.z-crownNorthRim.z),pitch:-.153};
}
