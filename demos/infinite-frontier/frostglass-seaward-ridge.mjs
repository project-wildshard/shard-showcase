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
 // Three tilted fault blocks and four uneven towers, not conic mounds.
 // Bias the landform face toward town. The profiles are wide enough to
 // survive the streaming mesh and retain the notches from the bay.
 const blocks=[
  [-423,304,126,117,120,.29],[-214,336,118,78,161,-.19],
  [100,348,152,142,137,.24],[420,321,143,134,196,.33],
  [668,366,143,169,174,-.17],[883,337,120,86,122,.30],
  [1121,354,111,81,135,-.22]
 ];
 let rack=0,ribs=0;
 for(const [axis,depth,deep,wide,lift,dip] of blocks){
  const p=(s-axis-(d-depth)*dip)/wide,q=(d-depth)/deep;
  if(Math.abs(p)>=1.38||Math.abs(q)>=1.28)continue;
  const lean=p+.17*q,roll=q+.11*p;
  const distort=(N(s*.015+24,v*.012-17)-.5)*.13;
  const ledge=Math.max(Math.abs(lean)*(.92+.07*roll),Math.abs(roll))+.07*Math.abs(lean*roll)+distort;
  const second=1-smooth(.69,.97,ledge),surface=1-smooth(.31,.72,ledge+.084*Math.cos(lean*7.12));
  const low=17*(1-smooth(.84,1.20,ledge)),bench=(lift*.42)*second;
  const slot=(1-smooth(.047,.184,Math.abs(lean-.26+.26*roll+.035*Math.sin(roll*19))))*smooth(-1.03,-.61,roll);
  const tower=lift*.61*surface*(1-.56*slot);
  const fins=1.-Math.abs(2.*N(s*.030+23.6+q*.7,v*.0051-31)-1.);
  const rib=smooth(.47,.89,fins)*(1-smooth(.63,.98,ledge))*smooth(-.99,-.42,roll);
  const bias=(14*lean+9*roll)*surface;
  const part=low+bench+tower+bias-30*slot*second;
  if(part>0)rack+=part**3;
  ribs=Math.max(ribs,rib*17);
 }
 const crest=.83*Math.cbrt(rack)+ribs;
 const strata=(1-smooth(.36,.66,N(s*.0072+42.7,v*.011+tide(s))))*(9+10*Math.cos(s*.0147))*smooth(155,276,d);
 const plunge=(39+13*Math.sin(d*.022))*slot*smooth(97,197,d)*(1-smooth(360,550,d));
 const texture=(9*(N(s*.026+11,v*.021-23)-.5)+12*(N(s*.011-27,v*.015+49)-.5))*smooth(88,181,d);
 const taper=1-smooth(413,657,d);
 return base+Math.max(0,footing+fault+crest+texture+strata-plunge)*taper*reach;
}
const tide=s=>.61*Math.sin(s*.0141);
