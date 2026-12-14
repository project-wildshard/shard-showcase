// An eroded fold left behind the Russet Exchange, on real traversable
// terrain. Local coordinates match the market’s world-facing view.
export const russetEscarpment={x:73044,z:47366,s:.6976476095452318,c:-.7164410742662817};
const S=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);};
const G=(u,v)=>Math.exp(-u*u-v*v);
const beds=[
 {u:-286,v:472,a:171,b:191,h:242,tilt:.34},
 {u:42,v:672,a:135,b:160,h:187,tilt:-.53},
 {u:247,v:468,a:132,b:173,h:205,tilt:.56},
 {u:-61,v:774,a:126,b:235,h:156,tilt:-.26},
 {u:380,v:642,a:155,b:158,h:158,tilt:.09}
];
export function russetCoordinates(x,z){
 const dx=x-russetEscarpment.x,dz=z-russetEscarpment.z,{s,c}=russetEscarpment;
 return {u:c*dx-s*dz,v:s*dx+c*dz};
}
export function russetFootprint(x,z){
 const {u,v}=russetCoordinates(x,z);
 return S(95,236,v)*(1-S(1000,1275,v))*(1-S(550,725,Math.abs(u)));
}
export function russetRelief(x,z,N){
 if(Math.abs(x-73044)>1575||Math.abs(z-47366)>1575)return 0;
 const {u,v}=russetCoordinates(x,z),bound=russetFootprint(x,z);if(bound<.00001)return 0;
 const spill=N(u*.012-15,v*.009+141,761590),n=N(u*.038+68,v*.031-18,761592);
 // The shoulder is low and mergeable. Stepped resistant layers make
 // identifiable cliff faces, rather than another mound of sinusoidal noise.
 let mass=0,grade=0;
 for(const b of beds){
  const U=u-b.u+(v-b.v)*b.tilt,V=v-b.v;
  const r=Math.sqrt((U/b.a)**2+(V/b.b)**2)+.16*(spill-.5)+.055*(n-.5);
  const plate=(1-S(.49,1.08,r))*.51+(1-S(.96,1.52,r))*.30+(1-S(.20,.76,r))*.19;
  const candidate=b.h*plate;
  mass=Math.max(mass,candidate);
  grade+=b.h*.19*G(U/(b.a*1.8),V/(b.b*1.46));
 }
 const y=mass+grade;
 // Cross-slope drainage is larger near the foot; the lip survives.
 const gullies=1-S(.035,.17,Math.abs(N(u*.019-19,v*.004-9,761606)-.48));
 const shelf=(y+(spill-.5)*17)/23,whole=Math.floor(shelf),fract=shelf-whole;
 const formed=23*(whole+S(.23,.78,fract))+(spill-.5)*8.5;
 const height=(formed*.75+y*.25)-(9+17*(1-S(90,215,y)))*gullies*S(18,70,y);
 return Math.max(0,height*bound);
}
