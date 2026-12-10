import * as T from 'three';
import {buildTradePlinth} from './trade-plinths.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';
const C=x=>new T.Color(x);

export function buildPumpHouseNorthBase(d,t,width,doorR){
 const b=C('#777568'),m=C('#a09780'),stone=C('#837d6b'),dark=C('#686457');
 const cut=doorR+.304,h=1.567;
 const p=buildTradePlinth(d,t,width,[[-cut,cut]],b,34411,h);
 // The stone beds tie into a dressed header and the corners instead of
 // drifting into the old open arch. Keep the original steps, frame and void.
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(cut+.133),y=.217+i*.344;
   d.box('limestone',.23,.293,.185,x,y,.031,stone.clone().lerp(m,.16+i*.07),t);
  }
  for(let i=0;i<3;i++){
   const x=s*(width*.5-.219),y=1.78+i*.38;
   d.box('limestone',i===1?.61:.40,.341,.145,x,y,.044,m.clone().lerp(dark,.22+i*.05),t);
  }
 }
 return {...p,bayWidth:doorR*2,centreDoorKept:true,drainAboveGround:false};
}
const sections=[
 {id:'Pump House north street walk',axis:'x',length:[-55.57,-42.43],first:[17.93,20.32],last:[18.27,20.32],seed:415,step:.515,line:0,base:'#8c8877',grout:'#666658',edge:'#817969',low:.025,high:.036,min:66},
];
export function joinPumpHouseNorthStreet({scene,floorY}){return fitThresholdSeams({scene,floorY},sections);}
