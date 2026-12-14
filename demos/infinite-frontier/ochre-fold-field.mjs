// One continuous 2 km dry caldera, restricted to the established Ochre
// province. Terrain outside its blend ring is bit-for-bit unchanged.
export const ochreFold={x:-1080,z:19480,rx:754,rz:1008};
const lim=x=>Math.max(0,Math.min(1,x));
const sm=(a,b,v)=>{const r=lim((v-a)/(b-a));return r*r*(3-2*r);};
const mix=(a,b,t)=>a+(b-a)*t;
const {x:X,z:Z,rx,rz}=ochreFold;
export function foldLocal(x,z){
 const u=(x-X)/rx,v=(z-Z)/rz,theta=Math.atan2(v,u);
 const ring=1.+.092*Math.sin(3*theta+.41)+.056*Math.cos(5*theta-.36)+.029*Math.sin(9*theta+1.4);
 return {u,v,theta,r:Math.hypot(u,v)/ring};
}
export function ochreFoldWeight(x,z){
 if(Math.abs(x-X)>1180||Math.abs(z-Z)>1540)return 0;
 return 1.-sm(.91,1.31,foldLocal(x,z).r);
}
export function ochreFoldHeight(x,z,base,noise){
 const w=ochreFoldWeight(x,z);if(w<=0)return base;
 const {u,v,theta,r}=foldLocal(x,z);
 const fracture=noise(u*5.3+5.4,v*7.1-33.4),slab=noise(u*2.1-53,v*2.7+64);
 const strip=.5+.5*Math.sin(theta*17.0+fracture*4.8);
 const breach=1.-sm(.048,.19,Math.abs(Math.atan2(Math.sin(theta+.665),Math.cos(theta+.665))));
 const inner=sm(.48,.96,r),outer=1.-sm(.97,1.25,r);
 const h=11.+(125.+42.*slab+15.*strip)*inner*outer*(1.-breach*.81)+16.8*sm(.13,.78,r)*outer;
 const crack=Math.abs(u+.13+.16*Math.sin(v*5.3)-.049*Math.sin(v*12.6));
 const flow=(1.-sm(.048,.157,crack))*(1.-sm(.665,.813,Math.abs(v)));
 const terrace=4.6*(.5+.5*Math.sin(r*34.+theta*1.86+fracture*.74))*sm(.24,.47,r)*(1.-sm(.83,1.06,r));
 // A lower mineral catchwater follows the bed, fed through the rim notch.
 const floor=h+terrace+(fracture-.5)*3.14-flow*(9.8+4.1*slab)*(1.-inner*.81);
 return mix(base,floor,w);
}
export const ochreFoldWestRim={x:-1624,z:19430,yaw:1.49,pitch:-.175};
export const ochreFoldEastNotch={x:-552,z:19078,yaw:-.919,pitch:-.245};
export const ochreFoldBasin={x:-1280,z:19490,yaw:1.22,pitch:.015};
