import {WATER,groundAtWalk,clip} from './world.mjs';

export const quay={x:10120,z:8201,yaw:2.6179938779914944};
const sd=Math.sin(quay.yaw),cd=Math.cos(quay.yaw);
export const toQuay=(x,z)=>({u:(x-quay.x)*cd-(z-quay.z)*sd,v:(x-quay.x)*sd+(z-quay.z)*cd});
export const fromQuay=(u,v)=>({x:quay.x+cd*u+sd*v,z:quay.z-sd*u+cd*v});
const y=(u,v)=>{const q=fromQuay(u,v);return groundAtWalk(q.x,q.z);};
export const berth=fromQuay(5.06,19.6);
export const dockEntry={...fromQuay(.32,5.2),yaw:quay.yaw,pitch:-.11};
export const berthWalk=fromQuay(2.36,19.6);
const deck=[[-12.4,16.78],[-9,17.26],[-6,16.54],[-3,14.04],[0,11.69],[4,9.58],[9,8.3],[28,8.3]];
export const quayDeck=v=>{
 for(let i=1;i<deck.length;i++)if(v<=deck[i][0]){
  const [a,b]=deck[i-1],[c,d]=deck[i];return b+(d-b)*clip((v-a)/(c-a));
 }
 return deck.at(-1)[1];
};
export const pierLeft=v=>v<-.5?0:v<1?-.44:v<3?-.44-(v-1)*.42:v<5.5?-1.28-(v-3)*.544:-2.64;
export const pierRight=v=>v<5.5?1.85+clip((v+2)/7.5)*.79:2.64;
export function quaySurface(x,z,g) {
 const {u,v}=toQuay(x,z);
 const onMain=v>=-12.4&&v<=28&&u>=pierLeft(v)-.055&&u<=pierRight(v);
 const onMoor=v>=14.4&&v<=24.4&&u>=1.36&&u<=3.65;
 return onMain||onMoor?Math.max(g,quayDeck(v)):g;
}
export function canEmbark(x,z,footY){
 const {u,v}=toQuay(x,z);
 return Math.abs(v-19.6)<2.45&&u>-.7&&u<3.8&&Math.abs(footY-quayDeck(v))<.84;
}
export function canDisembark(x,z,speed){
 return Math.hypot(x-berth.x,z-berth.z)<4.85&&Math.abs(speed)<2.5;
}

export const hullAdmissible=(x,z,yaw,surface)=>{
 const u=Math.sin(yaw),v=Math.cos(yaw);
 for(const [a,b] of [[0,0],[3.7,0],[-3.25,0],[.8,1.15],[.8,-1.15],[-1.9,.95],[-1.9,-.95]]){
  if(surface(x+u*a+v*b,z+v*a-u*b)>WATER-1.06)return false;
 }
 const q=toQuay(x,z);
 return (q.u>4.03||q.u<-3.80||q.v<-10||q.v>31);
};
// Below the normal visual frame cap, a foreground skiff already under
// straight full sail can catch up moderately. Tight steering, starting,
// docking, neutral and background ticks keep the conservative cap.
export function skiffFrameBudget(elapsed,visible,input,speed){
 const dt=Number.isFinite(elapsed)?Math.max(0,elapsed):0;
 const steady=visible&&input.fast&&input.forward&&!input.back&&!input.left&&!input.right&&speed>=11;
 return Math.min(dt,steady?.44:.22);
}
export const waterLift=(x,z,t)=>Math.sin(x*.031+z*.049-t*1.34)*.072+Math.sin(x*.137-z*.054+t*.89)*.038;
export function skiffStep(s,p,time,surface,t,landingAllows=()=>true){
 return skiffStepUsingHull(s,p,time,t,(x,z,b)=>hullAdmissible(x,z,b,surface)&&landingAllows(x,z,b));
}
export function skiffStepUsingHull(s,p,time,t,clear){
 const dt=clip(time,0,.065),steer=+p.right- +p.left,power=+p.forward- +p.back,target=power<0?-6.4:power*(p.fast?23:12.5);
 let speed=s.vesselSpeed+(target-s.vesselSpeed)*Math.min(1,dt*(power?1.2:2.15));
 let bearing=s.bearing+steer*dt*(.64+Math.min(Math.abs(speed)/10,1)*.37)*(speed<-.7?-1:1);
 if(!clear(s.x,s.z,bearing))bearing=s.bearing;
 let x=s.x+Math.sin(bearing)*speed*dt,z=s.z+Math.cos(bearing)*speed*dt;
 if(!clear(x,z,bearing)){x=s.x;z=s.z;speed=0;}
 const yaw=s.yaw+(bearing-s.bearing);
 return {...s,x,z,bearing,yaw,y:WATER+waterLift(x,z,t),vesselSpeed:speed,vy:0,vesselRudder:steer};
}
