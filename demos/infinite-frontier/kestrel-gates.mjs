// The eastern arc meets a 7-km slot in uplifted slate. A curved floor
// remains connected; three differently angled rock gates are physical
// ridges in the same height field used by player footing and the Atlas.
import {glassCoilLocal,glassCoilSeat} from './glasscoil-caldera.mjs';
export const KESTREL={u:67660,v:27650,yaw:.42,length:7210,width:6430};
const O=glassCoilSeat(KESTREL.u,KESTREL.v);
const C=Math.cos(KESTREL.yaw),S=Math.sin(KESTREL.yaw);
const cap=x=>Math.min(1,Math.max(0,x));
const sm=(a,b,n)=>{const x=cap((n-a)/(b-a));return x*x*(3-2*x)};
export function kestrelLocalInArc(u,v){
 const x=u-KESTREL.u,z=v-KESTREL.v;return {s:C*x-S*z,t:S*x+C*z};
}
export function kestrelSeat(s,t){return glassCoilSeat(KESTREL.u+C*s+S*t,KESTREL.v-S*s+C*t);}
export const kestrelCenter=s=>136*Math.sin((s-441)/654)+226*Math.sin(s/1620)+22*Math.sin(s/238);
export function kestrelSections(s){
 const gates=[[-1890,410,614,350],[-496,350,671,322],[1360,550,750,387]];
 const x=gates.map(([c,r,a,b])=>Math.exp(-((s-c)**2)/(r*r)));
 return {left:110+81*Math.sin(s/760)**2-37*x[0]+34*x[2],right:131+67*Math.sin((s-68)/870)**2+23*x[0]-31*x[1],
  crest:47+Math.max(...x.map((v,i)=>v*gates[i][3])),gate:Math.max(...x)};
}
export function kestrelField(x,z,original,N){
 if(Math.abs(x-O.x)>6500||Math.abs(z-O.z)>6500)return original;
 const a=glassCoilLocal(x,z);
 if(Math.abs(a.u-KESTREL.u)>5100||Math.abs(a.v-KESTREL.v)>4550)return original;
 const {s,t}=kestrelLocalInArc(a.u,a.v),off=t-kestrelCenter(s),d=Math.abs(off),q=kestrelSections(s);
 const taper=(1-sm(2590,3620,Math.abs(s)))*(1-sm(2180,3290,d));
 if(taper<=0)return original;
 const strike=N(s*.0078+(off<0?47:-89),t*.0045-49);
 const width=(off<0?q.left:q.right)+42*(strike-.4);
 const lines=N(s*.00625-67,t*.0053+99),fold=N(s*.00181+82,t*.0017-87);
 const frayed=N(s*.041+17,t*.037+44);
 const stair=22*Math.sin(s*.0088+.9*(off<0?-1:1))+13*Math.sin(s*.0193);
 const tread=sm(width*.63,width+28+stair,d);
 const middle=sm(width+18+stair,width+117-stair*.33,d);
 const head=sm(width+83-stair*.19,width+204+stair*.7,d);
 const canyon=.28*tread+.47*middle+.25*head;
 const support=sm(90,510,d)*(1-sm(1220,2750,d));
 const rift=1-Math.abs(2*N(s*.0042+off*.0023+12.4,d*.0031+9.)-1);
 const cracks=.30*rift**9+.11*Math.sin(s*.032+off*.014)*Math.sin(d*.041);
 const chute=(.65+.35*(1.-sm(.65,1,rift)))*sm(width*.79,width+162,d);
 const cliff=(.71+.28*fold)*q.crest*canyon*(1-sm(width+492,width+1370,d))*(1-cracks*chute);
 const tilted=(s*.16+(off<0?-1:1)*d*.19),ply=(1-Math.abs(2*N(tilted*.014+10,off*.007+63)-1));
 const slate=cliff*(.11*lines+.10*ply**4);
 const bench=sm(width+18,width+49,d)*(1-sm(width+94,width+145,d));
 const terrace=(18+27*fold+32*q.gate)*support+bench*(9+24*strike)+4.5*frayed*(.2+.8*canyon);
 const braid=Math.exp(-((off-3.7*Math.sin(s*.052))**2)/862);
 const floor=115+s*.013+22*fold+3.2*lines-6.0*braid;
 const ans=floor+cliff+slate+terrace;
 return original+(ans-original)*taper;
}
export function isKestrelGates(x,z){
 const a=glassCoilLocal(x,z);
 if(Math.abs(a.u-KESTREL.u)>5100||Math.abs(a.v-KESTREL.v)>4550)return false;
 const q=kestrelLocalInArc(a.u,a.v);
 return Math.abs(q.s)<3250&&Math.abs(q.t-kestrelCenter(q.s))<2200;
}
export const KESTREL_LANDMARK={id:'kestrel-gates',name:'Kestrel Gates',...kestrelSeat(-2340,kestrelCenter(-2340)+42),major:true,tint:'#768a85'};
export function kestrelArrival(){
 const a=KESTREL_LANDMARK,b=kestrelSeat(-1730,kestrelCenter(-1730)+10);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.065};
}

export const KESTREL_RIM={id:'kestrel-west-rim',name:'Kestrel · West Rim',...kestrelSeat(-1950,kestrelCenter(-1950)-560)};
export function kestrelRimSeat(){
 const a=KESTREL_RIM,b=kestrelSeat(-1110,kestrelCenter(-1110)+87);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.255};
}

export function kestrelLightStrength(x,z){
 if(Math.abs(x-O.x)>5900||Math.abs(z-O.z)>5900)return 0;
 const a=glassCoilLocal(x,z),b=kestrelLocalInArc(a.u,a.v),d=Math.abs(b.t-kestrelCenter(b.s));
 return (1-sm(2590,3920,Math.abs(b.s)))*(1-sm(1690,3410,d));
}
