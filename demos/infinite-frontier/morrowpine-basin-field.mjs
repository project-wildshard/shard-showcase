import {morrowCirqueRidge} from './morrowpine-cirque-ridge-field.mjs';
export const MORROW={x:449100,z:68100,yaw:.76};
const C=Math.cos(MORROW.yaw),S=Math.sin(MORROW.yaw);
export const smoothMorrow=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
const sm=smoothMorrow;
export function morrowSeat(s,v){return{x:MORROW.x+C*s+S*v,z:MORROW.z-S*s+C*v};}
export function morrowLocal(x,z){const a=x-MORROW.x,b=z-MORROW.z;return{s:C*a-S*b,v:S*a+C*b};}
export function morrowChannel(s){return 230*Math.sin(s*.00072+.4)+146*Math.sin(s*.00143-1.3)+48*Math.sin(s*.00306+.79);}
export function morrowWetRadius(s){return 31+16*Math.sin(s*.0011-.1)**2+14*Math.sin(s*.00343+.87)**2+
  57*Math.exp(-((s-790)**2)/2700000)+52*Math.exp(-((s+2060)**2)/340000);}
export const morrowTrail=s=>morrowChannel(s)+morrowWetRadius(s)+80+34*Math.sin(s*.00168+.79);
export function morrowZone(x,z){
 if(Math.abs(x-MORROW.x)>7900||Math.abs(z-MORROW.z)>7900)return 0;
 const {s,v}=morrowLocal(x,z);
 return(1-sm(4150,5800,Math.abs(s)))*(1-sm(1990,3990,Math.abs(v-morrowChannel(s))));
}
export function morrowField(x,z,base,N){
 const w=morrowZone(x,z);if(!w)return base;
 const {s,v}=morrowLocal(x,z),offset=v-morrowChannel(s),a=Math.abs(offset),r=morrowWetRadius(s);
 const bank=a-r,slope=sm(55,913,bank),talus=sm(508,1280,bank)*(1-sm(2254,3775,bank));
 const waterBed=3.9-20*(1-sm(0,1,a/r))+4.7*N((s+390)*.00125,offset*.00114-6);
 const unit=N((s+2600)*.00166,offset*.00273+12),rip=N(s*.0063+75,offset*.00841);
 const shelf=13+11*unit+10*sm(36,395,bank);
 const edge=1-Math.abs(2*N(s*.0021+offset*.0012+53,(s*.00062-offset*.0044)-11)-1);
 const fracture=1-Math.abs(2*N(s*.0042+offset*.0028-43,offset*.0027+18)-1);
 const crease=1-Math.abs(2*N(s*.0312-offset*.0029+8.,offset*.01429-19.)-1);
 const rock=(101*slope+225*edge**2.3+106*fracture**4.2)*talus*(1-.37*crease**5);
 const shoulder=(32*unit+25*rip)*slope+rock+6.1*Math.sin((bank+50)*.011+(s*.00471));
 const plain=waterBed+(shelf+shoulder-waterBed)*sm(-3,41,bank);
 const old=morrowCirqueRidge(s,offset,plain,N);
 const trail=morrowTrail(s),d=Math.abs(v-trail),floor=20.8+3.8*Math.cos(s*.00136+.4)+2.4*Math.sin(s*.00299);
 const path=(1-sm(5.3,29,d))*sm(-4420,-4010,s)*(1-sm(3940,4500,s));
 return base+(old+(floor-old)*path-base)*w;
}
export const MORROW_PASS={id:'morrowpine-basin',name:'Morrowpine Basin',...morrowSeat(-2240,morrowTrail(-2240)),major:true,tint:'#567c6b'};
export const MORROW_MERE={id:'morrowpine-longwater',name:'Morrowpine · Longwater',...morrowSeat(818,morrowTrail(818))};
export function morrowEntry(){
 const a=MORROW_PASS,b=morrowSeat(-1715,morrowChannel(-1715)+62);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.104};
}
