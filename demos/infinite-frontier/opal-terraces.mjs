// A chain of high travertine pools beyond Kestrel. Every basin has a
// continuous rim and its own gravity level in the shared terrain field.
import {glassCoilLocal,glassCoilSeat} from './glasscoil-caldera.mjs';
export const OPAL={u:82710,v:27350,yaw:-.27};
const O=glassCoilSeat(OPAL.u,OPAL.v),C=Math.cos(OPAL.yaw),S=Math.sin(OPAL.yaw);
const sm=(a,b,n)=>{const x=Math.max(0,Math.min(1,(n-a)/(b-a)));return x*x*(3-2*x);};
export function opalLocal(x,z){
 const a=glassCoilLocal(x,z),u=a.u-OPAL.u,v=a.v-OPAL.v;return {s:C*u-S*v,t:S*u+C*v};
}
export function opalSeat(s,t){return glassCoilSeat(OPAL.u+C*s+S*t,OPAL.v-S*s+C*t);}
export const opalBasins=[
 {s:-3220,t:-249,a:739,b:495,y:115,turn:-.21,d:.43},
 {s:-2180,t:98,a:696,b:570,y:135,turn:.37,d:1.49},
 {s:-1160,t:-149,a:659,b:551,y:154,turn:-.32,d:2.49},
 {s:-68,t:101,a:771,b:604,y:181,turn:.13,d:3.11},
 {s:1110,t:247,a:667,b:546,y:208,turn:.38,d:4.43},
 {s:2140,t:-83,a:646,b:575,y:231,turn:-.26,d:5.38},
 {s:3160,t:211,a:718,b:462,y:252,turn:.41,d:6.33}
].map((b,i)=>({...b,i,co:Math.cos(b.turn),si:Math.sin(b.turn)}));
const lobe=(t,k)=>1+.093*Math.sin(3*t+k)+.044*Math.sin(7*t+2.1*k)+.026*Math.cos(11*t-k);
export function opalBasinReach(b){
 const l=opalBasins[b.i-1],r=opalBasins[b.i+1];
 return {lo:l?(b.s-l.s)*.5-44:1600,hi:r?(r.s-b.s)*.5-44:1600};
}
function gate(b,t){
 const u=b.a*lobe(t,b.d)*Math.cos(t),v=b.b*lobe(t,b.d)*Math.sin(t),x=b.co*u-b.si*v;
 const span=opalBasinReach(b),allow=(x<0?span.lo:span.hi)-18*Math.sin(t*3.0+b.d)**2;
 return {scale:Math.min(1,allow/(Math.abs(x)+1.e-7)),u,v};
}
export function opalBasinOffset(b,t,r=1){
 const q=gate(b,t),d=r*q.scale;
 return [b.s+(b.co*q.u-b.si*q.v)*d,b.t+(b.si*q.u+b.co*q.v)*d];
}
export function opalBasinRadius(b,s,t){
 const x=s-b.s,z=t-b.t,u=(b.co*x+b.si*z)/b.a,v=(-b.si*x+b.co*z)/b.b;
 const a=Math.atan2(v,u),lim=gate(b,a).scale;
 return Math.hypot(u,v)/(lobe(a,b.d)*lim);
}
function angleTo(b,q){
 const dx=q.s-b.s,dz=q.t-b.t;
 return Math.atan2((-b.si*dx+b.co*dz)/b.b,(b.co*dx+b.si*dz)/b.a);
}
export const opalSpillways=opalBasins.slice(0,-1).map((b,i)=>{
 const q=opalBasins[i+1],a=opalBasinOffset(b,angleTo(b,q),.954),z=opalBasinOffset(q,angleTo(q,b),.954);
 return {i,a,z,dx:z[0]-a[0],dz:z[1]-a[1],span:Math.hypot(z[0]-a[0],z[1]-a[1]),low:b.y,high:q.y};
});
export function opalSpillPoint(ch,t,lateral=0){
 t=Math.max(0,Math.min(1,t));const v=lateral+8.5*Math.sin(t*Math.PI)*(ch.i%2?1:-1);
 const s=ch.a[0]+ch.dx*t-ch.dz*v/ch.span,z=ch.a[1]+ch.dz*t+ch.dx*v/ch.span;
 const level=ch.low+(ch.high-ch.low)*(.22*sm(0,.36,t)+.61*sm(.28,.78,t)+.17*sm(.67,1,t));
 return {s,t:z,...opalSeat(s,z),level};
}
function opalSpillBed(s,t,bed){
 for(const ch of opalSpillways){
  if(Math.abs(s-(ch.a[0]+ch.z[0])*.5)>ch.span*.84||Math.abs(t-(ch.a[1]+ch.z[1])*.5)>ch.span*.84)continue;
  const local=((s-ch.a[0])*ch.dx+(t-ch.a[1])*ch.dz)/(ch.span*ch.span);
  if(local<-.12||local>1.12)continue;
  const seat=opalSpillPoint(ch,local),off=Math.hypot(s-seat.s,t-seat.t);
  const w=(1-sm(6.6,19.4,off))*sm(-.12,.063,local)*(1-sm(.951,1.12,local));
  if(w>.001)bed=bed+(seat.level-.92+.34*sm(0,9,off)-bed)*w;
 }
 return bed;
}
export const OPAL_SPILL_MARK={id:'opal-chalk-spillway',name:'Opal · Slipstone Falls',...opalSpillPoint(opalSpillways[1],.44,-36)};
export function opalSpillEntry(){
 const a=OPAL_SPILL_MARK,b=opalSpillPoint(opalSpillways[1],.66,-5);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.10};
}
export function opalField(x,z,original,N){
 if(Math.abs(x-O.x)>5500||Math.abs(z-O.z)>4890)return original;
 const {s,t}=opalLocal(x,z),a=Math.abs(s),d=Math.abs(t);
 const weight=(1-sm(4170,5290,a))*(1-sm(1660,3580,d));
 if(!weight)return original;
 const n=N(s*.00063-26,t*.00114+99),channels=N(s*.00812-44,t*.00682+57);
 const shoulder=sm(550,1400,d)*(1-sm(1820,2840,d));
 const shelf=10*Math.sin(s*.0027+.14*Math.sin(t*.0018+2.2))+
  55*shoulder+47*shoulder*(N(s*.0031+35,t*.0046-88)**2)+11*n;
 const edge=1280+220*Math.sin(s*.00107+.31)+127*Math.sin(s*.00264-.17);
 const e=t-edge;
 const pad=sm(-130,270,e)*(1-sm(800,1730,e))*(1-sm(2660,4180,Math.abs(s)));
 const fracture=1-Math.abs(2*N(s*.00734+t*.0039-83,t*.00433+7)-1);
 const scars=1-Math.abs(2*N(s*.023+13,t*.0103+57)-1);
 const crest=(58+57*N(s*.00225+22,t*.0016-9)+149*Math.pow(fracture,3.25))*pad;
 const gullies=1-.45*Math.pow(scars,6.4);
 const h=180+s*.022+shelf+6*channels+crest*gullies;
 let blend=0,raw=0,sum=0;
 for(const b of opalBasins){
  if(Math.abs(s-b.s)>b.a*1.65||Math.abs(t-b.t)>b.b*1.85)continue;
  const R=opalBasinRadius(b,s,t),mask=1-sm(.94,1.36,R);
  if(!mask)continue;
  const bottom=b.y-21-(1-sm(.01,.55,R))*(18+b.i*1.7)+2.9*(channels-.5);
  const rim=b.y+3.2+(3.9+2.9*channels)*Math.sin(sm(.82,1.33,R)*Math.PI);
  const walls=bottom+(rim-bottom)*sm(.59,.967,R);
  const w=mask**4;raw+=w*walls;sum+=w;blend=Math.max(blend,mask);
 }
 const cut=sum>0?h+(raw/sum-h)*blend:h;
 return original+(opalSpillBed(s,t,cut)-original)*weight;
}
export function opalZone(x,z){
 if(Math.abs(x-O.x)>5400||Math.abs(z-O.z)>4500)return 0;
 const {s,t}=opalLocal(x,z);
 return (1-sm(3490,4560,Math.abs(s)))*(1-sm(1790,3120,Math.abs(t)));
}
export const OPAL_LANDMARK={id:'opal-terraces',name:'Opal Terraces',...opalSeat(-2060,-858),major:true,tint:'#76b6ad'};
export function opalArrival(){
 const a=OPAL_LANDMARK,b=opalSeat(-1760,-100);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.08};
}

export function opalWaterAt(x,z){
 if(Math.abs(x-O.x)>5070||Math.abs(z-O.z)>3180)return null;
 const {s,t}=opalLocal(x,z);
 for(const b of opalBasins){
  if(Math.abs(s-b.s)>b.a*1.23||Math.abs(t-b.t)>b.b*1.45)continue;
  if(opalBasinRadius(b,s,t)<=.972)return {y:b.y,id:b.i};
 }
 return null;
}
export function opalSwimEntry(){
 const b=opalBasins[1],a=opalSeat(...opalBasinOffset(b,Math.PI*1.59,1.082)),p=opalSeat(...opalBasinOffset(b,Math.PI*1.59,.79));
 return {...a,yaw:Math.atan2(p.x-a.x,p.z-a.z),pitch:-.10};
}

export const OPAL_VISTA={id:'opal-chalk-vista',name:'Opal · Chalk Vista',...opalSeat(-1330,-1265)};
export function opalVistaEntry(){
 const a=OPAL_VISTA,b=opalSeat(-350,-150);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.165};
}

export const OPAL_NORTH_LOOK={id:'opal-north-lookout',name:'Opal · White Reef Overlook',...opalSeat(-380,1600)};
export function opalNorthOverlook(){
 const a=OPAL_NORTH_LOOK,b=opalSeat(-105,100);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.212};
}
