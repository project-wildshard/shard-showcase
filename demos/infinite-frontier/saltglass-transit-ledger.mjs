import {saltglassLocal,saltglassSeat} from './saltglass-archipelago-field.mjs';
export const saltglassLandfall=saltglassSeat(420,-620);
export function saltglassTransit(start,west){
 if(!west)return undefined;
 let prev={...start},distance=0,mid=false,broken=false;
 return {
  advance(p){
   const d=Math.hypot(p.x-prev.x,p.z-prev.z);prev={x:p.x,z:p.z};
   if(!(d<=6.25)){broken=true;return;}
   distance+=d;
   const q=saltglassLocal(p.x,p.z);
   if(Math.abs(q.u)<16&&Math.abs(q.v+620)<110)mid=true;
  },
  reachedEast(i){
   const p=saltglassLocal(prev.x,prev.z);
   return i===1&&p.u>329&&distance>704&&mid&&!broken;
  }
 };
}
