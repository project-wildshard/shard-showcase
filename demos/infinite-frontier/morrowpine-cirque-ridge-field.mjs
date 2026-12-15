// Model the large south-facing escarpment as a folded glacial headwall with
// three broad buttresses, rather than a row of noise-spawned conical peaks.
const sat=(u)=>Math.max(0,Math.min(1,u)),sm=(a,b,t)=>{const x=sat((t-a)/(b-a));return x*x*(3-2*x);};
const bumps=[[-2940,470,59],[-2150,470,91],[-1280,440,73],[-625,380,32]];
export function morrowCirqueRidge(s,offset,base,N){
 const d=-offset,rim=sm(635,1120,d)*(1-sm(2210,2910,d)),range=sm(-4110,-3290,s)*(1-sm(-645,140,s));
 const w=rim*range;
 if(w<.001)return base;
 const dip=105*Math.sin((s+2800)*.00123)+50*Math.sin((s+1130)*.0022);
 let flank=0;
 for(const [p,sigma,a] of bumps)flank+=a*Math.exp(-((s-p)**2)/(sigma**2));
 const primary=111*sm(640,1440,d+dip*.52)+53*sm(1100,1640,d+dip*.45);
 const scarp=1-Math.abs(2*N(s*.00163-d*.00143+55,d*.00211+s*.00055-61)-1);
 const split=1-Math.abs(2*N(s*.0039-d*.00155+5,d*.0018+s*.00088-36)-1);
 const seep=1-Math.abs(2*N((s+12)*.0078-d*.004+21,d*.021-23)-1);
 const fold=d*.31-s*.116+46*(N(s*.0015+67,d*.0017)-.5);
 const flex=Math.sin(fold*.050)+.38*Math.sin(fold*.109);
 const rock=primary+flank*(.49+.46*sm(900,1620,d))+(scarp**2.3)*69+.11*flank*split+
  flex*(.97+6.1*sm(1120,1850,d))-14*seep**4.2;
 // Long gullies are incised into the connected cirque wall instead of
 // repeating large cones. Keep the upper shoulders part of the same fold,
 // while a sparse stripe of scree carries down toward the basin floor.
 const gullies=[
  -2690+.191*(d-900)+49*Math.sin(d*.0048),
  -1795-.165*(d-1030)+58*Math.sin(d*.0033+.9),
  -980+.101*(d-1220)-34*Math.sin(d*.0047+.7)
 ];
 let cut=0,fan=0;
 for(const [i,c] of gullies.entries()){
  const t=(s-c)/(.056*d+17+17*i),ledge=1-Math.abs(2*N(.0077*s-8*i,.0057*d+3*i)-1);
  cut=Math.max(cut,Math.exp(-t*t)*(20+16*ledge)*sm(935,1280,d));
  const ft=(s-c)/(.094*d+38);
  fan=Math.max(fan,Math.exp(-ft*ft)*sm(625,878,d)*(1-sm(1020,1180,d)));
 }
 const summit=rock-cut+7.8*fan+(7+17*N(s*.006-11,d*.005+4))*sm(865,1570,d);
 return base+(summit-base)*w*.89;
}
