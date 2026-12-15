import {furrowFernTrail} from './fernreach-high-route.mjs';
// Fernreach's seeded watershed occupies one collar in the far western
// highlands. Coordinate-dependent, deterministic and independent of LOD.
export const FERNREACH={x:-188425,z:-75870,RX:3400,RZ:3510,yaw:.37};
const c=Math.cos(FERNREACH.yaw),s=Math.sin(FERNREACH.yaw),mix=(a,b,t)=>a+(b-a)*t;
const clamp=q=>Math.min(1,Math.max(0,q));
const sm=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q);};
export function fernLocal(x,z){
 const dx=x-FERNREACH.x,dz=z-FERNREACH.z;return {u:c*dx-s*dz,v:s*dx+c*dz};
}
export function fernSeat(u,v){return{x:FERNREACH.x+c*u+s*v,z:FERNREACH.z-s*u+c*v};}
export const fernValleyCentre=v=>142*Math.sin(v/438+.4)+83*Math.sin(v/692-1.1)+27*Math.sin(v/179);
export function fernChannelLevel(v){
 // Two distinct ledges with a broad, sloped intermediate apron.
 return (23.5+96*(1-sm(-835,-565,v))+73*(1-sm(-1580,-1430,v))+
   11*(1-sm(490,1340,v))+4*Math.sin(v/293));
}
export function fernWaterHalfWidth(v){return 9.5+2.7*Math.sin(v/180+1.2)+1.08*Math.cos(v/61-1.1);}
export function fernWaterElevation(v){return fernChannelLevel(v)+1.5;}
export function fernreachHeight(x,z,h,N){
 const {u,v}=fernLocal(x,z);if(Math.abs(u)>FERNREACH.RX||Math.abs(v)>FERNREACH.RZ)return h;
 const influence=(1-sm(2060,3300,Math.abs(u)))*(1-sm(2200,3510,Math.abs(v)));
 if(influence<=0)return h;
 const centre=fernValleyCentre(v),side=u-centre,d=Math.abs(side);
 const north=1-sm(-660,560,v);
 const banks=68+37*N(u*.0029+84,v*.0023-19)+15*Math.cos(v/770)+25*north;
 const throat=28+76*(1-sm(-940,-566,v))+.58*(north*38+11)+15*Math.sin(v/340);
 const ledge=sm(Math.max(25,throat),Math.max(215,throat+390),d);
 const torn=N(u*.014+71,v*.011-88),rock=N(u*.0041+137,v*.0062-72);
 const ridg=1.-Math.abs(2*N(d*.0031,v*.0029+22)-1);
 const wall=124+65*banks/120+73*Math.pow(ridg,3.1);
 const core=fernChannelLevel(v)+(torn-.52)*4.7;
 const overhang=26*rock*sm(78,245,d)*(1-sm(321,473,d))*Math.sin(v*.013+u*.007);
 // Several beds are exposed by the same fault. Broken erosion along
 // their lengths keeps the valley from reading as one smoothed height ramp.
 const block=(h,N0)=>h+(N0-.5)*12;
 const foldA=205+34*Math.sin(v/238+.2)+21*(rock-.5);
 const foldB=341+46*Math.sin(v/309+1.2)+28*(torn-.5);
 const foldC=481+52*Math.sin(v/440-1.1);
 const stone1=(sm(foldA-10,foldA+13,d)-sm(foldA+58,foldA+103,d))*block(17,rock);
 const stone2=(sm(foldB-8,foldB+11,d)-sm(foldB+58,foldB+104,d))*block(24,torn);
 const stone3=(sm(foldC-4,foldC+18,d)-sm(foldC+80,foldC+141,d))*block(30,Math.sin(v/184)*.31+.53);
 const couloir=.31+.69*sm(.13,.54,N(u*.014-84,v*.0034+18));
 const shore=(sm(136,174,d))*(1-sm(625,820,d));
 const along=1-sm(1610,2130,Math.abs(v));
 const strata=(stone1+stone2+stone3)*couloir*shore*along;
 const peak=core+wall*ledge+overhang+strata;
 const basin=mix(peak,h,sm(420,1880,d)*.81);
 const base=mix(h,basin,influence*.99);
 const channelWidth=fernWaterHalfWidth(v),corridor=1-sm(channelWidth+4.6,channelWidth+13.6,d),
 measure=(1-sm(1880,2080,Math.abs(v)))*corridor;
 const wet=fernWaterElevation(v)-.55+1.42*sm(.69,.94,d/(channelWidth+2.1));
 const native=mix(base,wet,measure);return mix(native,furrowFernTrail(u,v,native),sm(19.2,29,d));
}
export function fernreachEntry(){
 const v=302,u=fernValleyCentre(v)-24,a=fernSeat(u,v),b=fernSeat(fernValleyCentre(-477),-477);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.045};
}
