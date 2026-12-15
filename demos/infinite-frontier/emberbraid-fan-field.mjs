export const EMBERBRAID=Object.freeze({x:-226360,z:57600,yaw:.69,span:22800,width:7490});
const {x:X,z:Z,yaw}=EMBERBRAID,C=Math.cos(yaw),S=Math.sin(yaw);
const clip=t=>Math.max(0,Math.min(1,t)),sm=(a,b,t)=>{const x=clip((t-a)/(b-a));return x*x*(3-2*x);};
const blend=(a,b,t)=>a+(b-a)*t;
export const emberSeat=(s,v)=>({x:X+C*s+S*v,z:Z-S*s+C*v});
export function emberLocal(x,z){const a=x-X,b=z-Z;return {s:C*a-S*b,v:S*a+C*b};}
export const emberAxis=s=>207*Math.sin(s*.000716+.33)+121*Math.sin(s*.00169-1.24)+46*Math.sin(s*.00398+.10);
export const emberEast=s=>205+83*Math.sin(s*.00108+.52)+106*Math.sin(s*.000412+.61);
export const emberWest=s=>182+45*Math.sin(s*.00139+2.25)+102*Math.cos(s*.00038+.62);
export function emberWidth(s){
 const a=Math.sin(s*.00115+.60),b=Math.sin(s*.00383+.83);
 return 44+17*a*a+15*b*b;
}
function zone(s,v){return (1-sm(10100,12320,Math.abs(s)))*(1-sm(2328,4310,Math.abs(v-emberAxis(s))));}
export function emberBraidZone(x,z){
 if(Math.abs(x-X)>13510||Math.abs(z-Z)>11400)return 0;
 const {s,v}=emberLocal(x,z);return zone(s,v);
}
export function emberBranches(s){
 const axis=emberAxis(s),a=sm(.34,.61,Math.sin(s*.000283+.72)),b=sm(.35,.71,Math.cos(s*.000419-1.12));
 return [{v:axis,w:emberWidth(s)},{v:axis+emberEast(s)*a,w:(38+14*Math.sin(s*.00176))*a},{v:axis-emberWest(s)*b,w:(36+11*Math.cos(s*.00171))*b}];
}
export const emberRimV=s=>emberAxis(s)+721+73*Math.sin(s*.0014-.3);
export const emberTrailY=s=>114+12*Math.sin(s*.00165)+7*Math.sin(s*.00451+.27);
// Erosion is anisotropic here: hard caps form broken spines over
// broad slumped aprons. All of these sites sit beyond the wet channels.
export const EMBER_RED_MASSIF=[
 [-1480,-705,196,178,108,.27],[-1075,-692,168,148,153,.47],[-836,-746,134,111,186,.64],
 [-570,-811,204,169,143,.30],[-269,-698,171,130,122,.44],
 [110,-674,149,130,167,.34],[373,-787,213,174,198,.54],[587,-713,139,160,230,.62],
 [827,-823,159,134,181,.48],[1036,-965,264,184,156,.29],
 [1548,-786,136,132,161,.46],[1781,-890,193,169,116,.33],
].map(([s,v,a,b,h,yaw])=>({s,v,a,b,h,c:Math.cos(yaw),q:Math.sin(yaw)}));
function redMassif(s,w,h,N){
 if(s< -1930||s>2170||w> -445||w< -1320)return h;
 const apron=(1-sm(840,1270,Math.abs(w)))*sm(465,642,Math.abs(w)),
  grain=1-Math.abs(2*N(s*.014+w*.009,w*.0068-72)-1);
 h+=apron*(36+49*grain**2)*(.34+.66*(1-sm(.41,.89,N(s*.0044+21,w*.0053))));
 for(const p of EMBER_RED_MASSIF){
  const ds=s-p.s,dw=w-p.v;
  if(Math.abs(ds)>p.a*1.53||Math.abs(dw)>p.b*1.58)continue;
  const a=(ds*p.c-dw*p.q)/p.a,b=(ds*p.q+dw*p.c)/p.b,t=Math.atan2(b,a);
  const l=1+.14*Math.sin(3*t+p.q*9)+.079*Math.cos(5*t-.97)+.046*Math.sin(9*t+.3);
  const r=Math.hypot(a,b)/l;
  if(r>1.21)continue;
  const wing=(1-sm(.25,1.2,r))*38;
  const flutes=(1-Math.abs(2*N(s*.047+w*.021+51,w*.012-89)-1))**4;
  const ramp=(1-sm(.17,.768,r-.073*Math.sin(t*4+1.7)))*(.82+.18*Math.cos(a*3.1-b*2.6));
  const table=(1-sm(.59,.97,r))*22+wing;
  const cap=(1-sm(.05,.39,r))*(12+15*flutes);
  const cut=flutes*sm(.19,.39,r)*(1-sm(.72,.98,r));
  const stem=(1-sm(.87,1.1,r))*54;
  h=Math.max(h,41+stem+table+(p.h-60)*(ramp-cut*.31)+cap);
 }
 return h;
}
export const EMBER_CHALK_REACH=Object.freeze({s:9100,v:580,bench:102});
export const chalkBench=s=>emberAxis(s)+EMBER_CHALK_REACH.v+28*Math.sin((s-9100)*.0036)+11*Math.sin((s-9100)*.011);
export const gypsumNorth=8870,gypsumSouth=4260;
export const gypsumRouteV=s=>blend(emberRimV(s),chalkBench(s),sm(4260,8870,s))+sm(4680,5150,s)*(1-sm(8200,8700,s))*(23*Math.sin(s*.00321)+11*Math.sin(s*.0079));
export const gypsumRouteSeat=s=>emberSeat(s,gypsumRouteV(s));
const gypsumProfile=[[4260,emberTrailY(4260)],[4560,emberTrailY(4560)],[4860,111],[5300,118],[5810,117],[6280,105],[6550,96],[6850,89],[7130,73],[7400,76],[7740,108],[8010,116],[8250,109],[8540,97],[8770,96.25],[8870,97.21]];
function gypsumTrail(s,v,y){
 if(s<gypsumSouth||s>gypsumNorth)return y;
 const d=Math.abs(v-gypsumRouteV(s));if(d>56)return y;
 const end=(s<4500?sm(4260,4500,s):1)*(1-sm(8780,8870,s));
 let i=1;while(i<gypsumProfile.length-1&&s>gypsumProfile[i][0])i++;
 const [a,h0]=gypsumProfile[i-1],[b,h1]=gypsumProfile[i];
 const h=blend(h0,h1,sm(a,b,s))+.09*Math.cos(d*.52);
 return blend(y,h,(1-sm(5.2,56,d))*end);
}
// Above the pass, two caprock domes share a resistant seam and are
// cut by runoff. The raised toe fades well outside the walking route.
export const GYPSUM_CROWNS=Object.freeze({s:7295,bank:909,west:7250,east:7443});
export const GYPSUM_CROWNS_MARK={id:'emberbraid-gypsum-crowns',name:'Emberbraid · Gypsum Crowns',...gypsumRouteSeat(7280),tint:'#ddbb8b'};
export const gypsumCrownsReviewEntry=()=>{const a=gypsumRouteSeat(7065),b=gypsumRouteSeat(7103);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.055};};
function gypsumCrowns(s,v,h,N){
 const u=s-GYPSUM_CROWNS.s,b=v-emberAxis(s),w=b-GYPSUM_CROWNS.bank;
 if(Math.abs(u)>510||w< -157||w>370)return h;
 const fan=(1-sm(209,510,Math.abs(u)))*sm(-157,-41,w)*(1-sm(189,370,w));
 const toe=fan*(21+18*N(s*.007,b*.007));
 let land=h+toe;
 for(const [k,a,z,ra,rb,peak] of [[0,7250,913,157,127,260],[1,7443,998,124,159,238]]){
  const x=(s-a)/ra,y=(b-z)/rb,angle=Math.atan2(y,x);
  const r=Math.hypot(x,y)/(1+.12*Math.sin(angle*3+.73+k)+.095*Math.cos(angle*5+2*k));
  if(r>1.31)continue;
  const gull=1-Math.abs(2*N(s*.061+b*.009+19,b*.013-77*k)-1);
  const girdle=25*(1-sm(.58,.88,r))+(8+6*Math.sin(angle*7))*(1-sm(.99,1.31,r));
  const stage=(1-sm(.34,1.34,r)),shoulder=sm(.11,.87,stage),ridge=sm(.35,.60,stage);
  const top=104+stage*(peak-104)*(.94+.11*Math.cos(angle*2+.9)*r)+girdle;
  const scars=18*gull*gull**2*shoulder*(1-ridge*.33);
  land=Math.max(land,blend(h,top-scars,(1-sm(1.11,1.31,r))*fan));
 }
 return land;
}
function chalkReach(s,v,h,N){
 const u=s-EMBER_CHALK_REACH.s,w=v-emberAxis(s);
 if(Math.abs(u)>1880||w<322||w>1680)return h;
 const blendIn=(1-sm(1280,1880,Math.abs(u)))*sm(359,468,w)*(1-sm(1430,1680,w));
 const pillars=1-Math.abs(2*N(s*.0019-80,w*.0028+6)-1);
 const beds=1-Math.abs(2*N(s*.015+w*.0063+41,w*.0112+37)-1);
 const ceiling=18+99*sm(375,627,w)+66*sm(670,860,w)+40*sm(890,1190,w);
 const slabs=(1-sm(180,980,Math.abs(u+184)))*(1-sm(925,1375,w))*sm(574,772,w);
 const chine=slabs*(19+43*pillars**2.9)*(.71+.29*beds);
 const warped=ceiling+chine-22*slabs*beds**3;
 const base=blend(h,warped,blendIn);
 const d=Math.abs(v-chalkBench(s));
 const path=(1-sm(6.2,49,d))*sm(-460,-350,u)*(1-sm(385,500,u));
 const y=EMBER_CHALK_REACH.bench+9*Math.sin(u*.0019)+3.6*Math.sin(u*.0045+.19);
 return blend(base,y,path);
}
export function emberBraidHeight(x,z,bed,N){
 if(Math.abs(x-X)>13510||Math.abs(z-Z)>11400)return bed;
 const {s,v}=emberLocal(x,z),w=zone(s,v);
 if(w<.0001)return bed;
 const axis=emberAxis(s),bank=Math.abs(v-axis),bench=N(s*.0011-61,v*.00154+13),ash=N(s*.017+14,v*.019-55);
 const vein=1-Math.abs(2*N(s*.00393+91,v*.0061-17)-1);
 const shoulder=sm(336,958,bank),continental=sm(957,1850,bank);
 const shelf=sm(342+31*Math.sin(s*.013),421+23*Math.cos(s*.009),bank);
 const shoe=599+43*Math.sin(s*.0044),crest=Math.max(shoe+27,692+56*Math.cos(s*.00393+.5));
 const scallop=sm(shoe,crest,bank);
 const butteWeight=Math.max(0,1-Math.abs(2*N(s*.000881-.23,v*.00132+15)-1));
 const spires=continental*(17+139*butteWeight**4)*(1-sm(2240,4150,bank));
 let h=15+8*bench+45*shoulder+26*shelf+37*scallop+spires+((1+vein*12)*shoulder+1.3)*(ash-.5);
 for(const q of emberBranches(s)){
  if(q.w<3)continue;
  const d=Math.abs(v-q.v),g=sm(q.w*.76,q.w*1.46,d);
  const channel=-8+2.8*Math.sin(v*.097+s*.007);
  h=blend(Math.min(h,channel),h,g);
 }
 h=redMassif(s,v-axis,h,N);
 h=gypsumCrowns(s,v,h,N);
 h=chalkReach(s,v,h,N);
 const vTrail=Math.abs(v-emberRimV(s));
 const tread=(1-sm(4.4,35,vTrail))*sm(-5250,-4600,s)*(1-sm(4410,4820,s));
 h=blend(h,emberTrailY(s),tread);
 h=gypsumTrail(s,v,h);
 const d=emberDescentAt(s,v);
 if(d)h=blend(h,d.y,1-sm(4.,31.,d.dist));
 const towpath=emberTowAt(s,v);
 if(towpath)h=blend(h,towpath.y,1-sm(2.6,14.3,towpath.dist));
 const quarryPath=emberQuarryAt(s,v);
 if(quarryPath)h=blend(h,quarryPath.y,1-sm(6.2,48.9,quarryPath.dist));
 return blend(bed,h,w);
}
export const chalkReachSeat=s=>emberSeat(s,chalkBench(s));
export const EMBER_CHALK_MARK={id:'emberbraid-chalk-reach',name:'Emberbraid · Chalk Reach',...chalkReachSeat(9094),major:true,tint:'#dbbd9b'};
export function emberQuarryFlightEntry(){
 const a=emberQuarryAtDistance(EMBER_QUARRY_LENGTH-13),b=EMBER_CHALK_MARK;
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.047};
}
export const EMBER_FAN_MARK={id:'emberbraid-fan',name:'Emberbraid Fan',...emberSeat(86,emberRimV(86)),major:true,tint:'#be7454'};
export const EMBER_FAN_JUNCTION={id:'emberbraid-junction',name:'Emberbraid · Three Waters',...emberSeat(-305,emberAxis(-305)),tint:'#a9795a'};
export const emberRimPoint=s=>emberSeat(s,emberRimV(s));
export function emberRimEntry(){
 const a=emberRimPoint(-170),b=emberRimPoint(-112);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.09};
}

// A long switchback follows splash-free straths from the rim down to a
// dry island between the inner channels. It meets the existing rim by grade.
export const EMBER_DESCENT=[
 [-58,null,null],[-204,639,99],[-344,587,86],[-282,555,76],
 [-127,510,64],[-73,466,53],[-216,427,43],[-374,395,34],
 [-555,355,26],[-660,274,21],[-713,226,18],[-770,169,16]
].map(([s,v,y])=>({s,v:v===null?emberRimV(s):emberAxis(s)+v,y:y??emberTrailY(s)}));
const descent=EMBER_DESCENT.slice(1).map((b,i)=>{
 const a=EMBER_DESCENT[i],ds=b.s-a.s,dv=b.v-a.v,len=Math.hypot(ds,dv);
 return {a,b,ds,dv,len};
});
export const EMBER_DESCENT_LENGTH=descent.reduce((m,x)=>{x.before=m;return m+x.len;},0);
export function emberDescentLocalPoint(t){
 const i=clip(t/EMBER_DESCENT_LENGTH)*EMBER_DESCENT_LENGTH;
 const x=descent.find(q=>i<=q.before+q.len)??descent.at(-1),u=(i-x.before)/x.len;
 return {s:x.a.s+x.ds*u,v:x.a.v+x.dv*u,y:blend(x.a.y,x.b.y,u)};
}
export function emberDescentAt(s,v){
 if(s<-840||s>28||v< -120||v>909)return null;
 let q=null,best=1375;
 for(const x of descent){
  const ds=s-x.a.s,dv=v-x.a.v,t=clip((ds*x.ds+dv*x.dv)/(x.len*x.len)),k=(ds-x.ds*t)**2+(dv-x.dv*t)**2;
  if(k<best){best=k;q={y:blend(x.a.y,x.b.y,t),dist:Math.sqrt(k),along:x.before+x.len*t};}
 }
 return q;
}
export const emberDescentPoint=t=>{const p=emberDescentLocalPoint(t);return emberSeat(p.s,p.v);};
export function emberDescentEntry(){
 const a=emberDescentPoint(0),b=emberDescentPoint(14);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.094};
}
export const EMBER_SAFFRON_BAR={id:'emberbraid-saffron-bar',name:'Emberbraid · Saffron Bar',...emberDescentPoint(EMBER_DESCENT_LENGTH),tint:'#c59d61'};

export function emberSaffronEntry(){
 const a=emberDescentPoint(EMBER_DESCENT_LENGTH-95),b=emberDescentPoint(EMBER_DESCENT_LENGTH-71);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.073};
}

// The bar terminus continues into a bank-level reach rather than a viewpoint stop.
export const EMBER_TOWPATH=[
 [-770,169,16],[-818,171,15.8],[-863,160,15.9],[-902,143,15.3],
 [-934,126,14.4],[-969,111,14.7],[-1012,106,15.7]
].map(([s,v,y])=>({s,v:emberAxis(s)+v,y}));
const tow=EMBER_TOWPATH.slice(1).map((b,i)=>{
 const a=EMBER_TOWPATH[i],ds=b.s-a.s,dv=b.v-a.v,len=Math.hypot(ds,dv);return {a,b,ds,dv,len};
});
export const EMBER_TOW_LENGTH=tow.reduce((m,q)=>{q.before=m;return m+q.len;},0);
export function emberTowAt(s,v){
 if(s< -1040||s> -744||v< -34||v>103)return null;
 let q=null,best=610;
 for(const p of tow){
  const a=s-p.a.s,b=v-p.a.v,t=clip((a*p.ds+b*p.dv)/(p.len*p.len)),d=(a-t*p.ds)**2+(b-t*p.dv)**2;
  if(d<best){best=d;q={dist:Math.sqrt(d),along:p.before+t*p.len,y:blend(p.a.y,p.b.y,t)};}
 }
 return q;
}
export function emberTowPoint(metres){
 const d=clip(metres/EMBER_TOW_LENGTH)*EMBER_TOW_LENGTH,g=tow.find(q=>d<=q.before+q.len)??tow.at(-1);
 const t=(d-g.before)/g.len;return emberSeat(g.a.s+g.ds*t,g.a.v+g.dv*t);
}
export function emberTowEntry(){
 const a=emberTowPoint(0),b=emberTowPoint(10);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.05};
}
export const EMBER_REED_GATE={id:'emberbraid-reed-gate',name:'Emberbraid · Reed Gate',...emberTowPoint(EMBER_TOW_LENGTH),tint:'#aab276'};

export function emberWillowVistaEntry(){
 const a=emberTowPoint(EMBER_TOW_LENGTH-63),b=emberTowPoint(EMBER_TOW_LENGTH-49);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.037};
}

// West of the bridge: a succession of cut benches avoids both the wet
// channel and the steepest knuckles of the red massif.
export const EMBER_QUARRY=[
 [-1151,-106,16.6],[-1210,-170,17.5],[-1130,-240,18.4],[-1015,-312,22],
 [-930,-368,32],[-1040,-423,47],[-915,-495,60],[-779,-538,72],
 [-681,-565,93],[-523,-570,99],[-404,-601,112],[-260,-595,119],
 [-178,-629,130],[-29,-614,132],[118,-612,141],[221,-669,153],
 [346,-673,163],[503,-687,181],[602,-692,206]
].map(([s,v,y])=>({s,v:emberAxis(s)+v,y}));
const quarry=EMBER_QUARRY.slice(1).map((b,i)=>{
 const a=EMBER_QUARRY[i],ds=b.s-a.s,dv=b.v-a.v,len=Math.hypot(ds,dv);return {a,b,ds,dv,len};
});
export const EMBER_QUARRY_LENGTH=quarry.reduce((a,q)=>{q.before=a;return a+q.len;},0);
export function emberQuarryAt(s,v){
 if(s< -1275||s>657||v> -130||v< -1070)return null;
 let near=null,best=2576;
 for(const a of quarry){
  const u=s-a.a.s,w=v-a.a.v,t=clip((u*a.ds+w*a.dv)/(a.len*a.len)),d=(u-a.ds*t)**2+(w-a.dv*t)**2;
  if(d<best){best=d;near={dist:Math.sqrt(d),along:a.before+t*a.len,y:blend(a.a.y,a.b.y,t)};}
 }
 return near;
}
export function emberQuarryAtDistance(x){
 const y=clip(x/EMBER_QUARRY_LENGTH)*EMBER_QUARRY_LENGTH,a=quarry.find(k=>y<=k.before+k.len)??quarry.at(-1),t=(y-a.before)/a.len;
 return emberSeat(a.a.s+a.ds*t,a.a.v+a.dv*t);
}
export const EMBER_QUARRY_PEAK={id:'emberbraid-copper-quarry',name:'Emberbraid · Copper Quarry',...emberQuarryAtDistance(EMBER_QUARRY_LENGTH),tint:'#c48a68'};

export function emberQuarryScoutEntry(){
 const p=emberQuarryAtDistance(EMBER_QUARRY_LENGTH-111),q=emberQuarryAtDistance(EMBER_QUARRY_LENGTH-83);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.064};
}
