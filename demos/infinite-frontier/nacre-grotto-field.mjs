import {nacreLocal,nacreSeat,nacreShore,smoothNacre} from './nacre-sound-field.mjs';
const S=1130,V=nacreShore(S)+115;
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
 const solid=Math.min(crown,shelf,lip)+ripple*hp;
 const offset=v-grottoAxis(u),top=4.3+.72*Math.sin(u*.11),floor=2.55+.85*Math.sin(u*.034);
 const hollow=(Math.hypot(offset/(4.7+.85*Math.cos(u*.069)),(y-floor)/top)-1)*4.55;
 const air=Math.min(hollow,(y+1.25)*1.0);
 return Math.max(solid,-air);
}
export function grottoPassable(x,y,z,base){
 if(Math.abs(x-NACRE_GROTTO.x)>61||Math.abs(z-NACRE_GROTTO.z)>61)return true;
 const {u,v}=grottoLocal(x,z);
 return Math.min(grottoField(u,y-base+.42,v),grottoField(u,y-base+1.63,v))>-.18;
}
