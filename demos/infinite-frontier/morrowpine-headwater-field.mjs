import {morrowSeat,morrowLocal,smoothMorrow as sm} from './morrowpine-basin-field.mjs';
import {morrowCascadePoint,morrowCascadeLocal} from './morrowpine-cascade-field.mjs';
const mouth=morrowCascadePoint(1105),m=morrowLocal(mouth.x,mouth.z);
const s0=m.s+15,v0=m.v-207,A=191,B=226;
export const MORROW_TARN_Y=204.5;
export const MORROW_HEADWATER={id:'morrowpine-headwater',name:'Morrowpine · Greyglass Tarn',...morrowSeat(s0,v0),y:MORROW_TARN_Y};
export const tarnRim=angle=>1+.044*Math.sin(angle*3+.3)+.039*Math.cos(angle*5-.6)+.021*Math.sin(angle*9+1.5);
const profile=(t,r)=>tarnRim(t)*r;
export function tarnPoint(t,r=1){
 const h=profile(t,r),a=Math.cos(t)*h,b=Math.sin(t)*h;
 return morrowSeat(s0+a*A+.16*b*B,v0+b*B);
}
export function tarnLocal(x,z){
 if(Math.abs(x-MORROW_HEADWATER.x)>430||Math.abs(z-MORROW_HEADWATER.z)>430)return null;
 const q=morrowLocal(x,z),b=(q.v-v0)/B,a=(q.s-s0-.16*b*B)/A,t=Math.atan2(b,a),rho=Math.hypot(a,b)/tarnRim(t);
 return {rho,t};
}
export function shapeMorrowHeadwater(x,z,ground){
 const q=tarnLocal(x,z);
 if(!q||q.rho>=1.85)return ground;
 const {rho,t}=q,channel=sm(.78,1.27,Math.sin(t))*Math.exp(-Math.pow(10*Math.cos(t),2)),
  ripple=(.72*Math.sin(t*9+rho*22)+.39*Math.sin(t*17-rho*17))*sm(.02,.66,rho),
  // Bowl center is deep, then shelves ascend to an actual graded shoreline.
  bowl=MORROW_TARN_Y-19*(1-sm(.24,1,rho))+.16*ripple*(1-sm(.88,1.02,rho)),
  bank=MORROW_TARN_Y+7*sm(.99,1.17,rho)+32*sm(1.17,1.80,rho)+ripple*sm(1.005,1.13,rho),
  outlet=MORROW_TARN_Y-1.15+.9*(rho-1);
 let earth=rho<1?bowl:bank;
 earth+=(outlet-earth)*channel*sm(.66,.90,rho)*(1-sm(1.05,1.29,rho));
 const {k,side}=morrowCascadeLocal(x,z),channelW=(1-sm(11,29,Math.abs(side)))*sm(980,1040,k)*(1-sm(1142,1194,k));
 const mixed=earth+(ground-earth)*sm(1.25,1.85,rho);
 const riverBed=Math.min(MORROW_TARN_Y-1.75,morrowCascadePoint(k).y-2);
 return mixed+(Math.min(ground,riverBed)-mixed)*channelW;
}
export function morrowTarnWaterAt(x,z){
 const q=tarnLocal(x,z);
 return q&&q.rho<1.09?{y:MORROW_TARN_Y,id:MORROW_HEADWATER.id}:null;
}
export function morrowTarnPlantGround(x,z,y,margin=1.12){
 const lake=morrowTarnWaterAt(x,z);
 return !lake||y>=lake.y+margin;
}
export function morrowTarnEntry(){
 const a=tarnPoint(-.51,1.118),p=tarnPoint(-.66,.52);
 return {...a,yaw:Math.atan2(p.x-a.x,p.z-a.z),pitch:-.065};
}
