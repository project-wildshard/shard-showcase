export const NACRE={x:471260,z:-25960,yaw:-.57};
const {x:X,z:Z,yaw}=NACRE,C=Math.cos(yaw),S=Math.sin(yaw);
export const smoothNacre=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
const sm=smoothNacre;
export function nacreSeat(s,v){return{x:X+C*s+S*v,z:Z-S*s+C*v};}
export function nacreLocal(x,z){const a=x-X,b=z-Z;return{s:C*a-S*b,v:S*a+C*b};}
export const nacreShore=s=>285*Math.cos((s-450)*.00086)-185*Math.sin(s*.00142+.68)+84*Math.sin(s*.00213-.42);
export const nacreWalk=s=>nacreShore(s)+158+25*Math.sin(s*.00189+.42);
export const nacreIslets=[
 {s:-1900,v:-961,a:246,b:155,h:137,roll:.39},
 {s:-1385,v:-810,a:169,b:119,h:96,roll:-.22},
 {s:-1040,v:-974,a:121,b:89,h:89,roll:.57},
 {s:-452,v:-1254,a:354,b:213,h:182,roll:.16},
 {s:375,v:-1048,a:308,b:176,h:164,roll:-.37},
 {s:1121,v:-1498,a:236,b:159,h:127,roll:.29},
 {s:2098,v:-1198,a:377,b:175,h:191,roll:.38},
 {s:2980,v:-1580,a:229,b:177,h:102,roll:-.22}
].map(p=>({...p,c:Math.cos(p.roll),m:Math.sin(p.roll)}));
export function nacreIsletRadius(p,s,v){
 const u=s-p.s,w=v-p.v,A=(p.c*u-p.m*w)/p.a,B=(p.m*u+p.c*w)/p.b;
 const direction=Math.atan2(B,A);
 return Math.hypot(A,B)/(1+.112*Math.cos(direction*3+p.roll)+.069*Math.sin(direction*5));
}
export function nacreZone(x,z){
 if(Math.abs(x-X)>7400||Math.abs(z-Z)>6000)return 0;
 const {s,v}=nacreLocal(x,z);
 return(1-sm(4300,5380,Math.abs(s)))*(1-sm(2400,3480,Math.abs(v)));
}
export function nacreHeight(x,z,orig,N){
 const strength=nacreZone(x,z);if(!strength)return orig;
 const {s,v}=nacreLocal(x,z),r=v-nacreShore(s),noise=N(s*.0054+36,v*.0058+26);
 const exposed=sm(260,900,r),mantle=sm(210,560,r)*(1-sm(2120,2980,r));
 const caveAntic=1-Math.abs(2*N((s-v*.28)*.00469-61,v*.00287)-1);
 const coast=7+31*sm(0,250,r)-17*sm(1,120,-r)-22*sm(100,640,-r);
 // Cliff teeth erode into a broad tilted limestone bed, leaving the tide level
 // identical on both sides of every chunk boundary.
 const erosion=.71+.29*N(s*.0053+17,v*.00381-21);
 let h=coast+mantle*(41+54*exposed+167*caveAntic**2)*erosion+noise*(2.7+7.2*mantle)-1.25;
 for(const p of nacreIslets){
  if(Math.abs(s-p.s)>p.a*1.65||Math.abs(v-p.v)>p.b*1.9)continue;
  const d=nacreIsletRadius(p,s,v),toe=1-sm(.76,1.24,d),head=1-sm(.46,.84,d),spire=(d<.69?1-sm(.15,.69,d):0),
     height=-16+27*toe+(p.h-32)*head+(17+24*N(s*.016,v*.012))*spire;
  h=Math.max(h,height);
 }
 const dw=Math.abs(v-nacreWalk(s)),road=25+3.8*Math.sin(s*.00136)+2.01*Math.sin(s*.00381-.44);
 const path=(1-sm(4.5,27,dw))*sm(-4120,-3510,s)*(1-sm(3320,4130,s));
 h+=(road-h)*path;
 return orig+(h-orig)*strength;
}
export const NACRE_VISTA={id:'nacre-sound',name:'Nacre Sound',...nacreSeat(-1580,nacreWalk(-1580)),major:true,tint:'#639b92'};
export const NACRE_HEAD={id:'nacre-pearl-head',name:'Nacre · Pearl Head',...nacreSeat(-184,nacreWalk(-184))};
export function nacreEntry(){
 const a=NACRE_VISTA,b=nacreSeat(-1420,-985);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.022};
}
