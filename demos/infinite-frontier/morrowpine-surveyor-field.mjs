import {tarnPoint} from './morrowpine-headwater-field.mjs';
const a=tarnPoint(-.58,1.189),lake=tarnPoint(-.58,.82);
export const TARN_SURVEYOR={id:'morrowpine-tarn-surveyor',name:'Greyglass · Water Survey',x:a.x,z:a.z,yaw:Math.atan2(lake.x-a.x,lake.z-a.z)};
const U=Math.cos(TARN_SURVEYOR.yaw),V=Math.sin(TARN_SURVEYOR.yaw);
export function tarnSurveySeat(u,v){return {x:a.x+U*u+V*v,z:a.z-V*u+U*v};}
export function tarnSurveyLocal(x,z){const p=x-a.x,q=z-a.z;return {u:p*U-q*V,v:p*V+q*U};}
export const tarnSurveyorNear=(x,z)=>Math.hypot(x-a.x,z-a.z)<570;
export function tarnSurveyorEntry(){
 const p=tarnSurveySeat(0,-23),d=tarnSurveySeat(0,.66);
 return {...p,yaw:Math.atan2(d.x-p.x,d.z-p.z),pitch:-.029};
}
export function tarnSurveyorCanRecord(s,y){
 const q=tarnSurveyLocal(s.x,s.z);
 return Math.hypot(q.u,q.v-.68)<2.09&&Math.abs(s.y-y)<2.1;
}
export function tarnSurveyorAllows(s,x,z,y){
 if(s.y>y+3.1)return true;
 const q=tarnSurveyLocal(x,z);
 if((q.u/.67)**2+((q.v-.68)/.72)**2<1)return false;
 return [[-2.85,-2.87],[2.85,-2.87],[-2.85,2.87],[2.85,2.87]].every(([u,v])=>Math.hypot(u-q.u,v-q.v)>.37);
}
