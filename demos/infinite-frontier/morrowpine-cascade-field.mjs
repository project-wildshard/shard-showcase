import {morrowChannel,morrowLocal,morrowSeat,morrowWetRadius,morrowTrail,smoothMorrow as sm} from './morrowpine-basin-field.mjs';
const S=-1807,edge=morrowChannel(S)-morrowWetRadius(S),cap=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const profile=[[-28,6.84],[0,7.88],[94,13.87],[202,22],[364,32],[493,39],[535,40.4],
 [590,58.3],[664,67],[723,91.5],[756,122],[832,157],[926,179],[987,188],[1090,203],[1140,207]];
export const MORROW_CASCADE_LENGTH=1168;
export const morrowCascadeS=k=>S+37*Math.sin(k*.00244+.4)+21*Math.sin(k*.00715-.3);
export const morrowCascadeWidth=k=>10+4.8*Math.sin(k*.014+1.15)**2+5.8*(1-sm(10,140,k));
export function morrowCascadeY(k){
 for(let j=1;j<profile.length;j++){
  const [b,w]=profile[j];if(k>b)continue;
  const [a,v]=profile[j-1],t=cap((k-a)/(b-a),0,1),e=.78*t+.22*t*t*(3-2*t);
  return v+(w-v)*e;
 }
 return profile.at(-1)[1];
}
export function morrowCascadePoint(k,side=0){return {...morrowSeat(morrowCascadeS(k)+side,edge-k),y:morrowCascadeY(k),k,side};}
export function morrowCascadeLocal(x,z){
 const q=morrowLocal(x,z),k=edge-q.v;
 return {k,side:q.s-morrowCascadeS(k)};
}
export function cutMorrowCascade(x,z,h){
 const q=morrowLocal(x,z);if(Math.abs(q.s-S)>125)return h;
 const k=edge-q.v;if(k<-83||k>1230)return h;
 const d=Math.abs(q.s-morrowCascadeS(k)),w=morrowCascadeWidth(k),depth=1.58+.87*Math.sin(k*.045)**2,
  bend=morrowCascadeY(k)-depth+.13*Math.min(d,w)+.28*Math.sin(k*.13);
 const strength=(1-sm(w*.77,Math.max(32,w+12+Math.abs(h-bend)*.61),d))*sm(-83,1,k)*(1-sm(1100,1230,k));
 return h+(bend-h)*strength;
}
export const MORROW_FEATHER_FALL={id:'morrowpine-feather-falls',name:'Morrowpine · Feather Falls',...morrowCascadePoint(742)};
export function morrowFallsEntry(){
 const a=morrowSeat(-1920,morrowTrail(-1920)),b=morrowCascadePoint(732);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.032};
}
