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
export const BLUE_FAULT_START=290,BLUE_FAULT_END=1850;
export const blueFaultV=s=>mix(thunderBench(s),thunderLine(s)-46+23*Math.sin((s-1037)*.0062),sm(350,1380,s));
export const blueFaultY=s=>mix(thunderTrackY(s),48+3.6*Math.sin((s-1340)*.0042),sm(405,1540,s));
export const blueFaultSeat=s=>thunderSeat(s,blueFaultV(s));
export const BLUE_SPAN=Object.freeze({s:1942,v:blueFaultV(1942),deck:50.18,half:33.5});
export const blueSpanVein=v=>BLUE_SPAN.s+13*Math.sin((v-BLUE_SPAN.v)*.0146)+9*Math.sin((v-BLUE_SPAN.v)*.0285);
export const blueSpanSeat=(a,b=0)=>thunderSeat(BLUE_SPAN.s+a,BLUE_SPAN.v+b);
export const BLUE_SPAN_MARK={id:'thunderglass-blue-span',name:'Thunderglass · Faultspan',...blueSpanSeat(0),tint:'#8aabb0'};
export const blueSpanEntry=()=>{const a=blueFaultSeat(1857),b=blueFaultSeat(1902);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.05};};
export function blueSpanLocal(x,z){const p=thunderLocal(x,z);return {u:p.s-BLUE_SPAN.s,w:p.v-BLUE_SPAN.v};}
export function blueSpanFloor(x,z,bed,current){
 const a=blueSpanLocal(x,z);
 return Math.abs(a.u)<BLUE_SPAN.half&&Math.abs(a.w)<3.50&&current>=BLUE_SPAN.deck-1.25?Math.max(bed,BLUE_SPAN.deck):bed;
}
export function blueSpanClear(state,x,z){
 if(state.y<BLUE_SPAN.deck-.40||state.y>BLUE_SPAN.deck+1.14)return true;
 if(Math.hypot(x-BLUE_SPAN_MARK.x,z-BLUE_SPAN_MARK.z)>54)return true;
 const a=blueSpanLocal(state.x,state.z),b=blueSpanLocal(x,z);
 if(Math.abs(a.u)<BLUE_SPAN.half-1.3&&Math.abs(a.w)<3.75&&Math.abs(b.u)<BLUE_SPAN.half-1.1&&Math.abs(b.w)>3.26)return false;
 return true;
}
export const blueSpanNear=(x,z)=>Math.hypot(x-BLUE_SPAN_MARK.x,z-BLUE_SPAN_MARK.z)<555;

const lookoutControls=[
 [1984,BLUE_SPAN.v,50.08],[2104,75,53],[2215,230,61],[2278,318,76],
 [2182,420,100],[2225,495,124],[2335,541,132],[2411,633,149],
 [2332,724,164],[2238,744,178],[2208,815,198],[2102,853,219],[2033,879,240],
 [2038,911,247],[2049,919,247.8]
];
function smoothLookout(nodes){
 const curve=[];
 for(let i=0;i<nodes.length-1;i++){
  const a=nodes[Math.max(0,i-1)],b=nodes[i],c=nodes[i+1],d=nodes[Math.min(i+2,nodes.length-1)];
  const length=Math.hypot(c[0]-b[0],c[1]-b[1]);
  const steps=Math.max(4,Math.ceil(length/10));
  for(let j=0;j<steps;j++){
   const t=j/steps,t2=t*t,t3=t2*t;
   curve.push(b.map((p,k)=>.5*((2*p)+(-a[k]+c[k])*t+(2*a[k]-5*p+4*c[k]-d[k])*t2+(-a[k]+3*p-3*c[k]+d[k])*t3)));
  }
 }
 curve.push(nodes.at(-1).slice());return curve;
}
export const THUNDER_LOOKOUT=smoothLookout(lookoutControls);
let lookoutDistance=0;
const lookoutSpans=THUNDER_LOOKOUT.slice(1).map((b,i)=>{
 const a=THUNDER_LOOKOUT[i],ds=b[0]-a[0],dv=b[1]-a[1],length=Math.hypot(ds,dv),along=lookoutDistance;lookoutDistance+=length;
 return {a,b,ds,dv,length,along};
});
export const THUNDER_LOOKOUT_LENGTH=lookoutDistance;
const lookBins=new Map(),lookKey=(s,v)=>s+':'+v;
for(const k of lookoutSpans){
 const {a,b}=k;
 for(let i=Math.floor((Math.min(a[0],b[0])-46)/64);i<=Math.floor((Math.max(a[0],b[0])+46)/64);i++)
  for(let j=Math.floor((Math.min(a[1],b[1])-46)/64);j<=Math.floor((Math.max(a[1],b[1])+46)/64);j++){
   const key=lookKey(i,j);if(!lookBins.has(key))lookBins.set(key,[]);lookBins.get(key).push(k);
  }
}
export function thunderLookoutAt(s,v){
 const rows=lookBins.get(lookKey(Math.floor(s/64),Math.floor(v/64)));if(!rows)return null;
 let m=null;
 for(const {a,b,ds,dv,length,along} of rows){
  const d=s-a[0],f=v-a[1],t=clip((d*ds+f*dv)/(length*length)),dist=Math.hypot(d-ds*t,f-dv*t);
  if(dist<46&&(!m||dist<m.dist))m={dist,y:mix(a[2],b[2],t),along:along+t*length};
 }
 return m;
}
export function thunderLookoutStep(metre){
 const d=Math.max(0,Math.min(THUNDER_LOOKOUT_LENGTH,metre));
 const k=lookoutSpans.find(k=>k.along+k.length>=d)??lookoutSpans.at(-1),t=(d-k.along)/k.length;
 return thunderSeat(k.a[0]+k.ds*t,k.a[1]+k.dv*t);
}
export const THUNDER_LOOKOUT_MARK={id:'thunderglass-windcrest',name:'Thunderglass · Windcrest',...thunderLookoutStep(THUNDER_LOOKOUT_LENGTH-12),tint:'#bbc6b3'};
export const windcrestEntry=()=>{const a=thunderLookoutStep(0),b=thunderLookoutStep(34);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.085};};
function gradeWindcrest(s,v,y){
 if(s<1932||s>2460||v< -64||v>966)return y;
 const route=thunderLookoutAt(s,v),t=route?1-sm(15.6,45.1,route.dist):0;
 return route?mix(y,route.y,t):y;
}

function cutBlueSpan(s,v,y){
 if(s<1780||s>2260||Math.abs(v-BLUE_SPAN.v)>420)return y;
 const w=v-BLUE_SPAN.v,o=s-blueSpanVein(v),d=Math.abs(o),ax=Math.abs(w);
 const pit=(1-sm(280.,420.,ax))*(1-sm(14+3*Math.sin(w*.059),34+5*Math.cos(w*.081),d));
 const texture=2.35*Math.sin(w*.091+o*.17)*Math.sin(o*.047-w*.10);
 const bottom=y-22-7.1*Math.cos(w*.008)**2+texture;
 y=mix(y,bottom,pit);
 const west=(1-sm(2.3,17.,Math.abs(v- BLUE_SPAN.v+(1-sm(1850.,1909.,s))*(BLUE_SPAN.v-blueFaultV(s)))))*sm(1849,1881,s)*(1-sm(1907,1915,s));
 const east=(1-sm(3.45,18.,Math.abs(w-11*sm(1963,2162,s))))*sm(1970,1983,s)*(1-sm(2102,2180,s));
 y=mix(y,BLUE_SPAN.deck-.08,west);
 y=mix(y,BLUE_SPAN.deck-.10-8.9*sm(1980,2176,s),east);
 const edge=Math.abs(s-BLUE_SPAN.s),bearing=(1-sm(4.4,16,Math.abs(w)))*sm(25.2,31.2,edge)*(1-sm(42.7,55.4,edge));
 return mix(y,BLUE_SPAN.deck-.115,bearing);
}

export const BLUE_FAULT_MARK={id:'thunderglass-blue-fault',name:'Thunderglass · Blue Fault',...blueFaultSeat(1720),tint:'#8c9ca5'};
export const blueFaultEntry=()=>{const a=blueFaultSeat(265),b=blueFaultSeat(302);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.07};};
function setBlueFault(s,v,y,N){
 if(s<BLUE_FAULT_START||s>BLUE_FAULT_END+270)return y;
 const dv=v-blueFaultV(s),bank=Math.abs(dv);
 const shoulder=sm(550,1060,s)*(1-sm(1750,2118,s));
 if(shoulder>.001&&bank<235){
  const str=1-Math.abs(2*N(s*.036+v*.004+24,v*.061-7)-1);
  const ledgePos=42+8*Math.sin(s*.019)+(dv>0?4.1*Math.sin(s*.071):7.2*Math.cos(s*.027));
  const face=sm(ledgePos-12,ledgePos+7,bank)*(1-sm(143,235,bank));
  const roof=(dv>0?72:46)+16*Math.sin(s*.014+(dv>0?1.2:-.7))+16*N(s*.014,v*.014);
  const cliff=blueFaultY(s)+13+roof*face-(str**3)*18*face;
  const berm=(1-sm(148,232,bank))*sm(24,66,bank);
  y=mix(y,Math.max(y,cliff),shoulder*berm);
 }
 // The route's broad graded crown is independent of triangle interpolation
 // at cell seams; visible path edge is narrower than the supporting grade.
 const lane=(1-sm(13.5,55,bank))*sm(BLUE_FAULT_START,403,s)*(1-sm(BLUE_FAULT_END-2,BLUE_FAULT_END+235,s));
 return mix(y,blueFaultY(s),lane);
}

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
 y=setBlueFault(s,v,y,N);
 y=cutBlueSpan(s,v,y);
 y=gradeWindcrest(s,v,y);
 return mix(bed,y,edge);
}
const across=(a,b)=>1.7*a-1.1*b;
