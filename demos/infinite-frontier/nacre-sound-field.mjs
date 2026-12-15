import {stavehavenHeight,gradeStaveTrace,STAVE_TRACE,STAVE_COVE} from './nacre-stavehaven-field.mjs';
import {nacreHarpShoal,NACRE_HARP} from './nacre-outer-harp-field.mjs';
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
].map((p,i)=>({...p,i,c:Math.cos(p.roll),m:Math.sin(p.roll)}));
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
export const NACRE_BAR={s:-1385,mainland:nacreShore(-1385)+108,islet:-747};
export const nacreBarAxis=t=>NACRE_BAR.s+63*Math.sin(Math.PI*t)-38*Math.sin(t*2*Math.PI);
export function nacreBarLocal(x,z){
 const q=nacreLocal(x,z),t=(q.v-NACRE_BAR.mainland)/(NACRE_BAR.islet-NACRE_BAR.mainland);
 return {t,offset:q.s-nacreBarAxis(t),...q};
}
export function nacreBarSeat(t,lateral=0){
 const v=NACRE_BAR.mainland+(NACRE_BAR.islet-NACRE_BAR.mainland)*t;
 return {...nacreSeat(nacreBarAxis(t)+lateral,v),t};
}
export function nacreBarLevel(t,off=0){
 const trough=sm(.503,.558,t)*(1-sm(.652,.708,t));
 return 9.21+4.33*(1-sm(.03,.185,t))+30*sm(.798,.971,t)-6.51*trough+ .83*Math.cos(t*26.)-.0071*off**2;
}
export const NACRE_BAR_ENTRY={id:'nacre-pearl-narrows',name:'Nacre · Pearl Narrows',...nacreBarSeat(.012)};
export const NACRE_BAR_END={id:'nacre-shell-islet',name:'Nacre · Shell Islet Landing',...nacreBarSeat(.961)};
export function nacreBarEntry(){
 const a=NACRE_BAR_ENTRY,b=nacreBarSeat(.042);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.104};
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
  const d=nacreIsletRadius(p,s,v),toe=1-sm(.76,1.24,d),u=(s-p.s)/p.a,w=(v-p.v)/p.b;
  const erosion=N(s*.018+13,v*.0179+31),cracks=1-Math.abs(2*N(s*.012+v*.0057-53,v*.028+17)-1),
    steepFlute=1-Math.abs(2*N(s*.034-v*.0051+7,v*.0104-12)-1);
  const crag=sm(.19,.84,d)*(1-sm(.66,1.06,d)),
    head=1-sm(.40,.90,d+.116*cracks*crag),
    split=(1-sm(.13,.53,Math.hypot((u+.30)*1.1,(w-.24)*.9))),
    haystack=(1-sm(.11,.49,Math.hypot((u-.13)*1.31,(w+.38)*1.13))),
    mat=(1-sm(.06,.62,Math.hypot(u-.15,w+.12))),
    topline=p.i%3===0?.40+.60*split:p.i%3===1?.37+.27*mat+.39*split+.28*haystack:.40+.63*haystack;
  const archRock=(p.h-27)*head*(.63+.45*topline)+crag*(27*erosion+8*Math.cos(d*34+u*8.9)-37*steepFlute**5),
    height=-16+27*toe+archRock+31*mat*topline;
  h=Math.max(h,height);
 }
 h=nacreHarpShoal(s,v,h);
 h=gradeStaveTrace(s,v,stavehavenHeight(s,v,h,N));
 const dw=Math.abs(v-nacreWalk(s)),road=25+3.8*Math.sin(s*.00136)+2.01*Math.sin(s*.00381-.44);
 const path=(1-sm(4.5,27,dw))*sm(-4120,-3510,s)*(1-sm(3320,4130,s));
 h+=(road-h)*path;
 const t=(v-NACRE_BAR.mainland)/(NACRE_BAR.islet-NACRE_BAR.mainland);
 if(t>=-.08&&t<=1.06){
  const off=s-nacreBarAxis(t),width=42+22*Math.sin(t*6.28)**2;
  const blend=(1-sm(8.1,width,Math.abs(off)))*sm(-.012,.033,t)*(1-sm(.975,1.06,t));
  h+=(nacreBarLevel(t,off)-h)*blend;
 }
 return orig+(h-orig)*strength;
}
export function stavehavenEntry(){
 const a=nacreSeat(STAVE_TRACE[0].s,STAVE_TRACE[0].v),b=nacreSeat(STAVE_TRACE[1].s,STAVE_TRACE[1].v);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.06};
}
export const STAVEHAVEN_TRACE=STAVE_TRACE.map(p=>nacreSeat(p.s,p.v));
export const STAVEHAVEN_RIM={id:'nacre-stavehaven-rim',name:'Stavehaven · The Copper Rim',...STAVEHAVEN_TRACE.at(-1),tint:'#b08768'};
export const STAVEHAVEN_MARK={id:'nacre-stavehaven',name:'Outer Nacre · Stavehaven',...nacreSeat(STAVE_COVE.s,STAVE_COVE.v),tint:'#b28f73'};
export const NACRE_HARP_MARK={id:'nacre-outer-harp',name:'Nacre · Outer Harp Arch',...nacreSeat(NACRE_HARP.s,NACRE_HARP.v),tint:'#a59568'};
export const NACRE_VISTA={id:'nacre-sound',name:'Nacre Sound',...nacreSeat(-1580,nacreWalk(-1580)),major:true,tint:'#639b92'};
export const NACRE_HEAD={id:'nacre-pearl-head',name:'Nacre · Pearl Head',...nacreSeat(-184,nacreWalk(-184))};
export function nacreEntry(){
 const a=NACRE_VISTA,b=nacreSeat(-1420,-985);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.022};
}
