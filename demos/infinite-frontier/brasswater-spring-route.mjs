import {groundAtWalk,mix,clip} from './world.mjs';
import {brasswaterUV,brasswaterWorld} from './brasswater-basin.mjs';
export const springPosition=brasswaterWorld(-186.8,18.0);
export const springWheel={u:-173.8,v:19.87};
export const springEntry={...brasswaterWorld(-227,18),yaw:1.9207963267948965,pitch:.022};
export const springInterior={...brasswaterWorld(-203.9,12.89),yaw:1.6525,pitch:.025};
export const springShore={...brasswaterWorld(-94.14,19.5),yaw:-1.3684,pitch:.120};
export const springCourtY=23.43,bankPathWidth=3.02;
export const terraceY=u=>u<=-168?springCourtY:mix(springCourtY,9.78,clip((u+168)/78));
export function springFloor(x,z,actual){
 const {u,v}=brasswaterUV(x,z);
 if(u>=-210&&u<=-163&&v>-2.76&&v<38.76)return Math.max(actual,springCourtY);
 if(u>-219&&u<-210&&Math.abs(v-18)<5.9)return Math.max(actual,mix(actual,springCourtY,clip((u+219)/9)));
 if(u>=-172&&u<=-90&&Math.abs(v-18)<bankPathWidth)return Math.max(actual,terraceY(u));
 return actual;
}
export function nearSpringWheel(x,z,y) {
 const {u,v}=brasswaterUV(x,z);
 return Math.hypot(u-springWheel.u,v-springWheel.v)<3.1&&Math.abs(y-springCourtY)<1.38;
}
const columnU=[-205.4,-198.45,-191.5,-184.55,-177.6,-170.65,-164.95];
export function springAllows(pos,x,z){
 const {u,v}=brasswaterUV(x,z),p=brasswaterUV(pos.x,pos.z);
 if(u< -221||u>-87||v<-4||v>42)return true;
 const inRamp=p.u>-161&&p.u<-93&&Math.abs(p.v-18)<bankPathWidth;
 if(inRamp&&pos.y>=terraceY(p.u)-.51&&u>-161&&u<-93&&Math.abs(v-18)>bankPathWidth-.18)return false;
 if(Math.hypot(u+181.4,v-29.8)<5.20)return false;
 for(const q of columnU)for(const a of [7.24,34.47]){
   if(Math.hypot(u-q,v-a)<.655)return false;
 }
 return true;
}
export const springColumnRows=columnU;
