const clip=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t);};
export const FROST_RIDGE_TILES=Object.freeze([
 {s:-105,v:-1318,range:148},{s:209,v:-1338,range:171},
 {s:476,v:-1323,range:188},{s:744,v:-1361,range:171},
 {s:1024,v:-1429,range:138}
]);
export function frostRidgeSection(s){
 // A broken, coherent fault runs behind the town, rather than a row of
 // independent hills. Deep slots align diagonally into the back of the beds.
 const edge=-1100.-54*Math.cos(s*.00351+.75)-49*Math.sin(s*.00612-1.21);
 const reach=smooth(-758,-528,s)*(1-smooth(1134,1455,s));
 return {edge,reach};
}
export function frostRidgeHeight(s,v,base,N){
 if(v> -1003||v< -1900||s< -758||s>1455)return base;
 const {edge,reach}=frostRidgeSection(s),d=edge-v;
 if(reach<.004||d<8||d>690)return base;
 const stagger=27*Math.cos(s*.0106+.49)+21*Math.sin(s*.0046-1.03),f=d+stagger;
 const slitA=1-smooth(24,108,Math.abs(s-46-.38*(d-195)+23*Math.sin(d*.013)));
 const slitB=1-smooth(19,115,Math.abs(s-644+.44*(d-220)+19*Math.sin(d*.014)));
 const slitC=1-smooth(25,100,Math.abs(s-992+.26*(d-215)));
 const slot=Math.max(slitA,slitB*.82,slitC*.68);
 const footing=28*smooth(20,136,f-19*slot);
 const fault=61*smooth(118,212,f-45*slot)*(1-smooth(400,624,d));
 // Five uneven rock crests bend with the fault rather than sharing one
 // horizontal top. Soft-union the unequal peaks so adjacent saddles and
 // cirques read continuously, with no regular layer-cake silhouette.
 const axial=(s-12*Math.sin(d*.012)-.17*(d-310));
 const peak=(side,depth,steep,width,lift)=>{
  const q=Math.abs((axial-side)/width),z=Math.abs((d-depth)/steep);
  return lift*Math.exp(-Math.pow(q,1.52)-Math.pow(z,1.7));
 };
 const shapes=[
  peak(-423,302,126,97,91),peak(-185,299,133,68,106),
  peak(190,328,144,163,117),peak(479,296,131,77,153),
  peak(756,355,127,181,129),peak(1118,339,115,76,99)
 ];
 const crest=.78*Math.pow(shapes.reduce((v,a)=>v+a*a*a,0),1/3);
 const strata=(1-smooth(.36,.66,N(s*.0072+42.7,v*.011+tide(s))))*(9+10*Math.cos(s*.0147))*smooth(155,276,d);
 const plunge=(39+13*Math.sin(d*.022))*slot*smooth(97,197,d)*(1-smooth(360,550,d));
 const texture=(9*(N(s*.026+11,v*.021-23)-.5)+12*(N(s*.011-27,v*.015+49)-.5))*smooth(88,181,d);
 const taper=1-smooth(413,657,d);
 return base+Math.max(0,footing+fault+crest+texture+strata-plunge)*taper*reach;
}
const tide=s=>.61*Math.sin(s*.0141);
