import {WATER,groundAtWalk,clip,mix} from './world.mjs';
import {quay,berth} from './blackglass-skiff-route.mjs';

const a=quay.yaw,u=Math.sin(a),v=Math.cos(a);
export const cairnVector=a;
export function cairnWorld(r,s){
 return {x:berth.x+v*r+u*s,z:berth.z-u*r+v*s};
}
export function cairnLocal(x,z){
 const X=x-berth.x,Z=z-berth.z;
 return {r:v*X-u*Z,s:u*X+v*Z};
}
export const cairnPort=cairnWorld(0,701.8);
export const farFoot=cairnWorld(2.28,702.15);
export const cairnWatchOrigin=cairnWorld(10.05,755.7);
export const cairnWatchMark=cairnWorld(2.40,750.2);
export const cairnVisit={...cairnWorld(2.28,705.8),yaw:a,pitch:.05};
export const cairnVista={...cairnWorld(-2.6,750.2),yaw:Math.atan2(u*10.6+v*11.4,v*10.6-u*11.4),pitch:.020};
export const returnBearing=a-Math.PI;

const handrail=3.32,deckLevel=8.24;
const points=[[694,deckLevel],[702,deckLevel],[706,9.29],[715,14.85],[722,19.25],[728,24.55],[735,25.22],[741,24.28],[747,23.41],[752,22.78]];
export const rampCentre=s=>s<719?2.26:s<731?mix(2.26,1.20,clip((s-719)/12)):s<744?mix(1.20,2.27,clip((s-731)/13)):2.27;
export const rampWidth=s=>s<705.6?1.02:s<746?.86:1.73;
export function cairnRampY(s){
 for(let i=1;i<points.length;i++){
  const [u,y]=points[i-1],[v,h]=points[i];
  if(s<=v)return mix(y,h,clip((s-u)/(v-u)));
 }
 return points.at(-1)[1];
}
export function cairnDeck(x,z,g){
 const {r,s}=cairnLocal(x,z);
 if(s<694||s>752||Math.abs(r-rampCentre(s))>rampWidth(s))return g;
 return Math.max(g,cairnRampY(s));
}
export function cairnOnFoot(x,z,y){
 const {r,s}=cairnLocal(x,z);
 return s>=696.7&&s<=706.4&&r>=1.18&&r<=3.31&&Math.abs(y-cairnRampY(s))<.85;
}
export function cairnMoorable(x,z,speed){
 return Math.hypot(x-cairnPort.x,z-cairnPort.z)<6.20&&Math.abs(speed)<2.55;
}
export const atCairnMark=(x,z,y)=>Math.hypot(x-cairnWatchMark.x,z-cairnWatchMark.z)<2.9&&Math.abs(y-cairnRampY(750.2))<1.5;
export function cairnDeckAllows(st,x,z){
 const a=cairnLocal(st.x,st.z),b=cairnLocal(x,z);
 const d=geometricRamp(a.r,a.s);
 if(d&&st.y>=cairnRampY(a.s)-.65&&b.s>695&&b.s<750&&!geometricRamp(b.r,b.s))return false;
 const p=cairnLocal(cairnWatchOrigin.x,cairnWatchOrigin.z);
 if(Math.abs(b.r-p.r)<4.68&&Math.abs(b.s-p.s)<6.2&&st.y>21)return false;
 return true;
}
export function geometricRamp(r,s){
 return s>=694&&s<=752&&Math.abs(r-rampCentre(s))<=rampWidth(s)-.06;
}

export function cairnHullAllows(x,z,heading){
 const p=cairnLocal(x,z);
 if(p.s<688||p.s>756||Math.abs(p.r)>13)return true;
 const a=Math.sin(heading),b=Math.cos(heading);
 for(const [fore,side] of [[0,0],[3.73,0],[-3.55,0],[1.1,1.15],[1.1,-1.15],[-1.72,1.14],[-1.72,-1.14]]){
  const q=cairnLocal(x+a*fore+b*side,z+b*fore-a*side);
  if(q.s>=694&&q.s<=752&&Math.abs(q.r-rampCentre(q.s))<=rampWidth(q.s))return false;
 }
 return true;
}
