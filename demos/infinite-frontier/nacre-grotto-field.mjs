import {nacreLocal,nacreSeat,nacreShore,smoothNacre} from './nacre-sound-field.mjs';
export const NACRE_GROTTO_S=1130,NACRE_GROTTO_V=nacreShore(NACRE_GROTTO_S)+115;
const S=NACRE_GROTTO_S,V=NACRE_GROTTO_V;
export const NACRE_GROTTO={id:'nacre-pearl-grotto',name:'Nacre · Pearl Grotto',...nacreSeat(S,V)};
export const grottoAxis=s=>3.75*Math.sin(s*.047+.12)+1.9*Math.sin(s*.085-1.3);
export const grottoSeat=(u,v)=>nacreSeat(S+u,V+v);
export function grottoLocal(x,z){const a=nacreLocal(x,z);return {u:a.s-S,v:a.v-V};}
export const grottoNear=(x,z)=>Math.hypot(x-NACRE_GROTTO.x,z-NACRE_GROTTO.z)<870;
export function grottoEntry(){
 const a=grottoSeat(-59,grottoAxis(-59)),b=grottoSeat(-38,grottoAxis(-38));
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.07};
}
export function grottoField(u,y,v){
 const hp=smoothNacre(1,10,y);
 function ellipse(a,b,c,r,t,w){return(Math.hypot(a/r,b/t,c/w)-1)*Math.min(r,t,w);}
 const crown=ellipse(u+4,y-3.8,v-2,47,17.6,14.3),
  shelf=ellipse(u-19,y-6.7,v-5,27,15.2,13.4),
  lip=ellipse(u+22,y-5.5,v+1.6,26,14.9,13);
 const ripple=1.18*Math.sin(u*.206+v*.159)*Math.sin(y*.51+.35*Math.sin(v*.38))+
       .71*Math.cos(v*.64+y*.19)*Math.sin(u*.436)+.46*Math.sin(y*.82+u*.24);
 const shelfWall=ellipse(u+9,y-7.8,v-11.4,22,15.7,9.3);
 const solid=Math.min(crown,shelf,lip,shelfWall)+ripple*hp;
 const offset=v-grottoAxis(u),top=4.3+.72*Math.sin(u*.11),floor=2.55+.85*Math.sin(u*.034);
 const hollow=(Math.hypot(offset/(4.7+.85*Math.cos(u*.069)),(y-floor)/top)-1)*4.55;
 const vault=ellipse(u+5,y-4.4,v-3.9,14.3,8.7,8.6);
 const slot=ellipse(u-16,y-2.6,v+3.4,17.6,6.95,5.9);
 const seaCleft=ellipse(u+17.5,y-3.3,v-10.8,9.1,8.7,5.1);
 let air=Math.min(hollow,vault,slot,seaCleft,y+1.25),shell=Math.max(solid,-air);
 const needles=[[-16,3.42,7.8,2.8],[-9,6.55,11.2,3.8],[2,5.84,11.8,3.2],[7,-3.83,8.3,2.48],[18,-4.13,7.41,2.4],[22,-1.3,6.81,1.43]];
 for(const [su,sv,sy,len] of needles){
  if(Math.abs(u-su)>3.7||Math.abs(v-sv)>3.7)continue;
  const t=(sy-y)/len;
  if(t<-.34||t>1.1)continue;
  const radius=1.67*(1.04-Math.max(0,t))+.19,off=Math.hypot((u-su)-.33*t,(v-sv)+.26*t);
  shell=Math.min(shell,Math.max(off-radius,(t-1)*len,(-.30-t)*len));
 }
 return shell;
}
export function grottoPassable(x,y,z,base){
 if(Math.abs(x-NACRE_GROTTO.x)>61||Math.abs(z-NACRE_GROTTO.z)>61)return true;
 const {u,v}=grottoLocal(x,z);
 return Math.min(grottoField(u,y-base+.42,v),grottoField(u,y-base+1.63,v))>-.18;
}
