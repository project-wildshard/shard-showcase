// Cinder's fault bowl is a volcanic-looking fantasy terrain study. The
// original market foundation and road are deliberately outside its collar.
export const cinderBasin={x:33271,z:-62348,s:.10649661111743426,c:-.9943130652970934};
const sm=(a,b,t)=>{const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3-2*q);};
const mix=(a,b,t)=>a+(b-a)*t;
export function cinderBasinLocal(x,z){
 const X=x-cinderBasin.x,Z=z-cinderBasin.z,{c,s}=cinderBasin;
 return {u:X*c-Z*s,v:X*s+Z*c};
}
export function cinderBasinSeat(u,v){
 const {x,z,c,s}=cinderBasin;return {x:x+u*c+v*s,z:z-u*s+v*c};
}
export function cinderBasinHeight(x,z,h,N){
 if(Math.abs(x-cinderBasin.x)>1140||Math.abs(z-cinderBasin.z)>1610)return h;
 const {u,v}=cinderBasinLocal(x,z);
 const shield=sm(129,353,v)*(1.-sm(993,1370,v))*(1.-sm(510,799,Math.abs(u)));
 if(shield<.00001)return h;
 const plan=N(u*.0061+13,v*.0058+108,612075),crack=N(u*.0342-11,v*.0321+19,612076);
 const seam=u+35*Math.sin(v*.0161+.4)+48*(plan-.5),ell=Math.hypot((seam-18)/342,(v-639)/303);
 const bowl=1.-sm(.66,1.016,ell);
 const floor=14.4+13.0*plan+4*crack;
 const bench=sm(.67,.99,ell)*(1.-sm(1.01,1.43,ell));
 const radial=Math.atan2(v-639,seam-18);
 const breaks=.19+.81*sm(.08,.66,.47+.31*Math.cos(radial*4.3-.28)+.31*(N(u*.0047,v*.0073,612091)-.5));
 const rim=94*bench*breaks;
 const pillars=12.4*bench*sm(.27,.77,N(u*.0503+v*.023, v*.0129-u*.024,612088));
 const offset=(Math.abs(u)/660)**.62;
 const quarry=(Math.max(0,h-floor)*bowl*.93);
 const spur=14.1*sm(.51,.81,plan)*bowl*sm(37,145,Math.abs(seam));
 const fringe=10.2*bowl*Math.sin(v*.025+seam*.018+.77)*sm(.56,.89,ell);
 const mineral=h+rim+pillars-quarry+spur+fringe+crack*shield*2.1;
 return mix(h,mineral,shield*(.89+.084*offset));
}
