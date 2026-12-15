export const THUNDER=Object.freeze({x:-208618.38109653423,z:42334.83184880734,yaw:1.08});
const {x:X,z:Z,yaw}=THUNDER,C=Math.cos(yaw),S=Math.sin(yaw),clip=n=>Math.max(0,Math.min(1,n));
const sm=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t);};
const mix=(a,b,x)=>a+(b-a)*x;
export const thunderSeat=(s,v)=>({x:X+C*s+S*v,z:Z-S*s+C*v});
export const thunderLocal=(x,z)=>{x-=X;z-=Z;return {s:C*x-S*z,v:S*x+C*z};};
const zone=(s,v)=>(1-sm(2270,4050,Math.abs(s)))*(1-sm(1520,2910,Math.abs(v)));
export function thunderglassZone(x,z){
 if(Math.abs(x-X)>5000||Math.abs(z-Z)>4700)return 0;
 const p=thunderLocal(x,z);return zone(p.s,p.v);
}
export const thunderBench=s=>-487+158*Math.sin((s+600)*.00172)+32*Math.sin(s*.0061+.64);
export const thunderLine=s=>31*Math.sin(s*.00195)+64*Math.sin(s*.00066);
export const thunderTrackSeat=s=>thunderSeat(s,thunderBench(s));
export const thunderTrackY=s=>121+12*Math.sin(s*.00203+.14)+8*Math.cos(s*.00418);
export const THUNDER_MARK={id:'thunderglass-basin',name:'Thunderglass Basin',...thunderTrackSeat(-340),major:true,tint:'#86a0a4'};
export const thunderWalkEntry=()=>{const a=thunderTrackSeat(-650),b=thunderTrackSeat(-575);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.085};};
export const thunderRidgeCentres=[
 [-2120,621,680,462,302,.48],[-1380,776,480,409,325,.15],[-860,959,494,375,389,.56],
 [-602,1255,533,293,336,.41],[-132,891,403,488,465,.62],[445,1166,524,383,351,.86],
 [1020,1107,569,502,410,.97],[1810,912,492,444,295,.59],[2130,1527,635,374,265,.21]
].map(([s,v,a,b,h,yaw])=>({s,v,a,b,h,c:Math.cos(yaw),q:Math.sin(yaw)}));
export function thunderHeight(x,z,bed,N){
 if(Math.abs(x-X)>5000||Math.abs(z-Z)>4700)return bed;
 const {s,v}=thunderLocal(x,z),edge=zone(s,v);if(edge<.0001)return bed;
 const line=thunderLine(s),b=v-line,p=Math.abs(b),cut=N(s*.00239+41,b*.0031-37),grit=N(s*.018+72,b*.026-11);
 // A dry swept floor, an eroded low south shelf, and long connected
 // high fractured northern ridges. Positive and negative shores differ.
 let y=47+17*cut+5.4*(grit-.5);
 y+=sm(190,480,p)*(36+11*Math.sin(s*.004+b*.009)+8*cut);
 y+=sm(395,1080,p)*(42+25*Math.sin(s*.00137+.03)+27*cut);
 if(b>140)y+=sm(216,644,b)*(44+25*Math.sin(s*.00171+b*.00127)+18*cut);
 y-=19*(1-sm(96,250,p))*(.61+.39*N(s*.00656+11,b*.027+7));
 const scour=1-Math.abs(2*N(s*.027+b*.0091+82,b*.0121-55)-1);
 for(const q of thunderRidgeCentres){
  const dx=s-q.s,dv=b-q.v;
  if(Math.abs(dx)>q.a*1.55||Math.abs(dv)>q.b*1.57)continue;
  const a=(dx*q.c-dv*q.q)/q.a,l=(dx*q.q+dv*q.c)/q.b,t=Math.atan2(l,a),r=Math.hypot(a,l)/(1+.15*Math.sin(3*t+.4)+.095*Math.cos(t*5+q.q*8));
  if(r>1.22)continue;
  const wing=1-sm(.18,1.22,r),cliff=1-sm(.19,.79,r+.061*Math.sin(t*5-across(a,l)));
  const crowns=1-sm(.09,.61,r+.069*Math.cos(t*4+q.c*5));
  const fracture=(.34+.66*scour)**3*(.63+.37*Math.cos(t*10+s*.00094))*(1-sm(.64,1.19,r));
  const form=117+wing*49+cliff*(q.h-171)+crowns*28-46*fracture;
  y=Math.max(y,mix(90,form,(1-sm(1.02,1.22,r))));
 }
 const tread=(1-sm(13.4,59,Math.abs(v-thunderBench(s))))*sm(-1620,-1310,s)*(1-sm(760,1040,s));
 y=mix(y,thunderTrackY(s),tread);
 return mix(bed,y,edge);
}
const across=(a,b)=>1.7*a-1.1*b;
