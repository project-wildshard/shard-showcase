// Wind Gate is a cut between two actual ridge shoulders. Keep the graded
// passage and the standing masonry foundations physically unchanged.
const sat=x=>Math.min(1,Math.max(0,x));
const s=(a,b,x)=>{const q=sat((x-a)/(b-a));return q*q*(3-2*q);};
const ribs=[
 [19760,5554,142,107,61,.23],
 [19920,6055,130,118,69,-.64],
 [19638,6040,156,122,41,.21],
 [20145,5480,142,144,49,.7]
];
export function saddleButtresses(u,v,N){
 if(u<19280||u>20650||v<5050||v>6500)return 0;
 const side=Math.abs(v-5791),clear=s(29,92,side);
 if(clear<=0)return 0;
 let h=0;
 for(const [x,z,a,b,height,theta] of ribs){
  const c=Math.cos(theta),sn=Math.sin(theta),dx=u-x,dz=v-z;
  const f=(c*dx+sn*dz)/a,j=(-sn*dx+c*dz)/b;
  const warp=(N(u*.011+66,v*.013-14)-.5)*.36;
  const r=Math.hypot(f,j)+warp;
  const shoulder=(1-s(.22,1.6,r))*(.72+.28*N(u*.037+17,v*.031-34));
  const slabs=(1-s(.47,1.37,r))*.15*(1-Math.abs(2*N(u*.020,v*.016)-1));
  h=Math.max(h,height*(shoulder+slabs));
 }
 return h*clear;
}
