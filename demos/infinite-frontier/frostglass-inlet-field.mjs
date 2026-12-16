import {frostBatteredHeadlandHeight} from './frostglass-battered-headlands.mjs';
import {needleExposure} from './frostglass-needle-exposure.mjs';
import {frostRidgeHeight} from './frostglass-seaward-ridge.mjs';
import {needleClimbGrade} from './frostglass-needle-climb-field.mjs';
import {lanternArchBed,LANTERN_ARCH} from './frostglass-lantern-arch-field.mjs';
import {frostStackRelief,needleFoldBench} from './frostglass-stack-profiles.mjs';
export const FROSTGLASS=Object.freeze({x:-198370.73727220483,z:24114.011448790123,yaw:.83});
const {x:X,z:Z,yaw}=FROSTGLASS,C=Math.cos(yaw),S=Math.sin(yaw),cl=t=>Math.max(0,Math.min(1,t));
const sm=(a,b,t)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x);};
const mix=(a,b,t)=>a+(b-a)*t;
export const frostglassSeat=(s,v)=>({x:X+C*s+S*v,z:Z-S*s+C*v});
export function frostglassLocal(x,z){x-=X;z-=Z;return {s:C*x-S*z,v:S*x+C*z};}
const zone=(s,v)=>(1-sm(2760,5390,Math.abs(s)))*(1-sm(1780,3460,Math.abs(v)));
export function frostglassZone(x,z){
 if(Math.abs(x-X)>6470||Math.abs(z-Z)>6170)return 0;
 const {s,v}=frostglassLocal(x,z);return zone(s,v);
}
export const frostAxis=s=>159*Math.sin(s*.00145)+112*Math.sin(s*.00381+.41);
export const frostSouthShoulder=s=>frostAxis(s)-1210-125*Math.sin(s*.00196-2.1)-75*Math.cos(s*.00412);
export const frostShoreY=s=>42+6.8*Math.sin(s*.00225+.81)+4.2*Math.sin(s*.0062);
export const frostShoreSeat=s=>frostglassSeat(s,frostSouthShoulder(s));

const coldwaterWay=[
 [437,frostSouthShoulder(437),frostShoreY(437)],
 [382,-864,49.4],[311,-815,44.0],[301,-771,37.6],
 [366,-739,31.4],[464,-720,23.0],[546,-728,17.0],
 [592,-706,12.0],[629,-682,9.85],[659,-686,9.45]
];
function fitColdwaterWay(nodes){
 const curve=[];
 for(let i=0;i<nodes.length-1;i++){
  const a=nodes[Math.max(0,i-1)],b=nodes[i],c=nodes[i+1],d=nodes[Math.min(i+2,nodes.length-1)];
  const length=Math.hypot(c[0]-b[0],c[1]-b[1]),div=Math.max(6,Math.ceil(length/7));
  for(let j=0;j<div;j++){
   const t=j/div,t2=t*t,t3=t2*t;
   curve.push(b.map((v,k)=>.5*(2*v+(-a[k]+c[k])*t+(2*a[k]-5*v+4*c[k]-d[k])*t2+(-a[k]+3*v-3*c[k]+d[k])*t3)));
  }
 }
 curve.push(nodes.at(-1));return curve;
}
export const COLDWATER_WAY=fitColdwaterWay(coldwaterWay);
let wayLen=0;
const coldSegments=COLDWATER_WAY.slice(1).map((b,i)=>{
 const a=COLDWATER_WAY[i],x=b[0]-a[0],z=b[1]-a[1],len=Math.hypot(x,z),arc=wayLen;wayLen+=len;return {a,b,x,z,len,arc};
});
export const COLDWATER_METRES=wayLen;
export function coldwaterAt(s,v){
 if(s<254||s>711||v< -965||v> -644)return null;
 let q=null;
 for(const {a,b,x,z,len,arc} of coldSegments){
  const u=s-a[0],w=v-a[1];if(Math.abs(u)>68||Math.abs(w)>68)continue;
  const t=cl((u*x+w*z)/(len*len)),d=Math.hypot(u-x*t,w-z*t);
  if(d<45&&(!q||d<q.d))q={d,y:mix(a[2],b[2],t),arc:arc+t*len};
 }
 return q;
}
export function coldwaterStep(d){
 d=Math.max(0,Math.min(COLDWATER_METRES,d));
 const s=coldSegments.find(s=>d<=s.arc+s.len)??coldSegments.at(-1),t=(d-s.arc)/s.len;
 return frostglassSeat(s.a[0]+t*s.x,s.a[1]+t*s.z);
}
export const COLDWATER_MARK={id:'frostglass-coldwater-slip',name:'Frostglass · Coldwater Slip',...coldwaterStep(COLDWATER_METRES-13),tint:'#b0c7b3'};
export const coldwaterEntry=()=>{const a=coldwaterStep(0),b=coldwaterStep(29);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.073};};

export const FROST_QUAYS=[
 {id:'frostglass-coldwater-quay',name:'Frostglass · Coldwater Quay',s:654,v:-679,dir:1,span:54,deck:9.35,footV:-683,tint:'#bee2df'},
 {id:'frostglass-needle-quay',name:'Frostglass · Needle Quay',s:690,v:-62,dir:-1,span:52,deck:9.36,footV:-60,tint:'#95bcc1'}
].map(q=>({...q,...frostglassSeat(q.s,q.v)}));
export const frostQuaySeat=(i,u=0,w=0)=>frostglassSeat(FROST_QUAYS[i].s+w,FROST_QUAYS[i].v+u*FROST_QUAYS[i].dir);
export const frostQuayNear=(x,z)=>FROST_QUAYS.some(q=>Math.hypot(x-q.x,z-q.z)<830);
export const frostQuayEntry=()=>{const a=coldwaterStep(COLDWATER_METRES-49),b=coldwaterStep(COLDWATER_METRES-24);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.07};};
export const frostQuayBend=(port,u)=>.94*Math.sin(u*.083+port*.62)*sm(3,15,u);
// A wide splayed heel catches ordinary foot traffic off the shore path.
export const frostQuayHalfWidth=(port,u)=>3.2+(port===0?2.45*(1-sm(11,24,u)):0);
export const frostQuayDeck=(port,u)=>FROST_QUAYS[port].deck-.49*sm(9.8,48.4,u);
export function frostQuayLocal(i,x,z){const p=frostglassLocal(x,z),q=FROST_QUAYS[i],u=(p.v-q.v)*q.dir;return {u,w:p.s-q.s-frostQuayBend(i,u)};}
export function frostQuayFloor(x,z,prior,current){
 if(!frostQuayNear(x,z))return prior;
 for(let i=0;i<FROST_QUAYS.length;i++){
  const a=frostQuayLocal(i,x,z),deck=frostQuayDeck(i,a.u);
  if(a.u> -3.2&&a.u<FROST_QUAYS[i].span&&Math.abs(a.w)<frostQuayHalfWidth(i,a.u)&&current>=deck-1.1)return Math.max(prior,deck);
 }
 return prior;
}
export function frostQuayClear(state,x,z){
 if(!frostQuayNear(x,z))return true;
 for(let i=0;i<FROST_QUAYS.length;i++){
  const a=frostQuayLocal(i,state.x,state.z),b=frostQuayLocal(i,x,z),de=frostQuayDeck(i,a.u);
  if(a.u>1.8&&a.u<FROST_QUAYS[i].span-.5&&Math.abs(a.w)<frostQuayHalfWidth(i,a.u)+.38&&state.y>=de-.28&&state.y<de+1.28){
   if(b.u>2.1&&b.u<FROST_QUAYS[i].span+.1&&Math.abs(b.w)>frostQuayHalfWidth(i,b.u)-.19)return false;
   if(b.u>=FROST_QUAYS[i].span)return false;
  }
 }
 return true;
}


export const LANTERN_ARCH_MARK={id:'frostglass-lantern-arch',name:'Frostglass · Lantern Arch',...frostglassSeat(LANTERN_ARCH.s,LANTERN_ARCH.v),tint:'#ceb098'};
export const FROSTGLASS_MARK={id:'frostglass-inlet',name:'Frostglass Inlet',...frostShoreSeat(-430),major:true,tint:'#8eb6bd'};
export const frostglassWalkEntry=()=>{const a=frostShoreSeat(-820),b=frostShoreSeat(-768);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.06};};
export const FROST_STACKS=[
 [-1870,232,203,132,101,.36],[-1270,101,144,116,133,.08],[-943,315,178,172,165,.42],
 [-378,174,208,152,199,.44],[159,296,211,159,139,.82],[638,-106,146,121,113,.64],
 [973,83,212,176,156,.33],[1653,155,237,157,154,.28],[2176,7,258,177,119,.74]
].map(([s,v,a,b,h,z])=>({s,v,a,b,h,c:Math.cos(z),u:Math.sin(z)}));
function stackStone(s,b,h,N){
 let y=h;
 for(const [i,a] of FROST_STACKS.entries()){
  const x=s-a.s,z=b-a.v;if(Math.abs(x)>a.a*1.31||Math.abs(z)>a.b*1.40)continue;
  const u=(x*a.c-z*a.u)/a.a,v=(x*a.u+z*a.c)/a.b,t=Math.atan2(v,u);
  const relief=frostStackRelief(i,u,v,a.h,N);
  if(relief!==null){y=Math.max(y,h+relief);continue;}
  const r=Math.hypot(u,v)/(1+.14*Math.cos(t*3+.5)+.081*Math.sin(t*5+.6*a.u));
  if(r>1.21)continue;
  const cut=1-Math.abs(2*N(s*.052+81,b*.018-16)-1),base=(1-sm(.59,1.18,r))*38;
  const shoulder=1-sm(.31,.83,r+.052*Math.sin(5*t)),crown=1-sm(.09,.51,r+.053*Math.cos(t*4));
  const ordinary=base+shoulder*(a.h*.78-12*cut**4)+crown*24;
  // South landing and the Needle approach remain on the original bed.
  const permission=1-sm(0.,1.,(Math.hypot(s-690,b-(-62-frostAxis(s)))-89)/52);
  const sculpted=i===5?needleFoldBench(u,v,a.h,N,ordinary):ordinary;
  y=Math.max(y,h+mix(sculpted,ordinary,i===5?permission:0.));
 }
 return y;
}
export function frostglassHeight(x,z,bed,N){
 if(Math.abs(x-X)>6470||Math.abs(z-Z)>6170)return bed;
 const {s,v}=frostglassLocal(x,z),edge=zone(s,v);if(edge<.0001)return bed;
 const b=v-frostAxis(s),d=Math.abs(b);
 const width=915+124*Math.sin(s*.00076-.44)+63*Math.cos(s*.0033+.4);
 const n=N(s*.0048-38,b*.0037+93),h=N(s*.00183+17,b*.0018+56),detail=N(s*.031+52,b*.027-11);
 const r=Math.hypot(s/2590,b/width)/(1+.07*Math.sin(s*.004)+.075*Math.cos(s*.00812+b*.0063));
 let land=mix(-16+5*n+1.6*detail,21+20*n,sm(.86,1.13,r))+sm(1.03,1.35,r)*(26+39*h);
 const str=(1-Math.abs(2*N(s*.011+18,b*.019-24)-1))**3;
 const north=sm(921,1380,b)*(1-sm(1880,2780,b))*(1-sm(1980,3170,Math.abs(s)));
 land+=north*(35+98*str+98*h)*(.80+.2*Math.sin(s*.0042));
 land+=sm(1200,1650,d)*(1-sm(2100,3100,d))*(21+49*h)*(1-sm(2410,3730,Math.abs(s)));
 land=stackStone(s,b,land,N);
 const inletLead=-509+38*Math.sin(s*.0036+.84)+22*Math.sin(s*.0101);
 const lead=(1-sm(80,189,Math.abs(b-inletLead)))*(1-sm(2260,2690,Math.abs(s)));
 land=mix(land,Math.min(land,-8.2+1.9*n+1.3*detail),lead);
 const path=(1-sm(13.6,65,Math.abs(v-frostSouthShoulder(s))))*sm(-1510,-1260,s)*(1-sm(750,1060,s));
 land=mix(land,frostShoreY(s),path);
 land=frostRidgeHeight(s,v,land,N);
 land=frostBatteredHeadlandHeight(s,v,land,N);
 const slip=coldwaterAt(s,v);
 if(slip){
  const ribbon=(1-sm(13.5,44.8,slip.d));
  land=mix(land,slip.y,ribbon);
 }
 // Needle Quay meets an actual low, dry arrival platform on the island.
 const landing=FROST_QUAYS[1],u=s-landing.s,w=v-landing.v;
 const center=(1-sm(3.5,38,Math.abs(u)))*sm(-7.6,.3,w)*(1-sm(22,61,w));
 land=mix(land,9.41+.53*sm(7.5,25,w),center);
 land=needleExposure(s-landing.s,(v-landing.v)*landing.dir,land,N);
 land=needleClimbGrade(s-landing.s,(v-landing.v)*landing.dir,land);
 // The low natural lip once poked through the first planks at Needle.
 // Trim only the existing arrival gap and leave the courtyard grade,
 // open skiff sound and the next terrace unchanged.
 const arrivalU=(v-landing.v)*landing.dir;
 const arrivalW=s-landing.s-frostQuayBend(1,arrivalU);
 if(arrivalU>-4.5&&arrivalU<16&&Math.abs(arrivalW)<7.8){
  const ramp=sm(-4.5,-1.7,arrivalU)*(1-sm(11.0,16.0,arrivalU));
  const clear=(1-sm(5.3,7.8,Math.abs(arrivalW)))*ramp;
  land=mix(land,Math.min(land,frostQuayDeck(1,arrivalU)-.315),clear);
 }
 return mix(bed,lanternArchBed(s,v,land),edge);
}
