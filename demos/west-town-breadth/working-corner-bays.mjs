import * as T from 'three';
import {prism} from './rebuilt-block.mjs';

const C=s=>new T.Color(s);
const R=n=>{const x=Math.sin(n*64.319+.91)*32853.137;return x-Math.floor(x);};

const choices={
 'mercer-north':{u:-4.56,r:1.45,foot:3.77,spring:5.32,rise:.52,z:-.35,stone:'#a89073',oak:'#574638',glazed:true},
 'mercer-east':{u:3.96,r:1.27,foot:3.79,spring:5.37,rise:.46,z:-.35,stone:'#aa967b',oak:'#574538',glazed:true},
 'zip-north':{u:6.97,r:1.30,foot:4.02,spring:6.10,rise:.77,z:-.63,stone:'#8f8069',oak:'#67513d',glazed:false},
 'zip-west':{u:-7.08,r:1.37,foot:4.00,spring:6.01,rise:.77,z:-.63,stone:'#8f8774',oak:'#5e5141',glazed:false},
};

export function workingBayProfile(id){
 const q=choices[id];
 if(!q)throw Error('Unrecognized working bay '+id);
 const {u,r,foot,spring,rise}=q;
 const p=[[u-r,foot],[u+r,foot],[u+r,spring],
  ...Array.from({length:24},(_,i)=>[u+r*Math.cos((i+1)*Math.PI/24),spring+rise*Math.sin((i+1)*Math.PI/24)])];
 return {...q,p};
}

export function fitWorkingBay(d,t,id){
 const {u,r,foot,spring,rise,z,p,stone,oak,glazed}=workingBayProfile(id);
 const warmth=C(stone),heart=C(oak),ash=warmth.clone().lerp(C('#bca98b'),.35),shadow=C('#39372e');
 const cut=(m,q,lo,hi,c,seed)=>d.add(m,prism(q,lo,hi),c,t,.014,seed);
 const box=(m,dx,dy,dz,x,y,Z,c)=>d.box(m,dx,dy,dz,x,y,Z,c,t);
 // An inner well, not a painted window; both the loft and shop glazing
 // sit behind enough wall for a coherent edge at oblique angles.
 if(!glazed){
  cut('oak',p,z-.038,z+.010,shadow,8811);
  const boards=19;
  for(let j=0;j<boards;j++){
   const x=u+((j+.5)/boards*2-1)*r,h=spring+rise*Math.sqrt(1-((x-u)/r)**2)-foot-.132;
   box('oak',2*r/boards-.010,h,.034,x,foot+.07+h/2,z+.039,heart.clone().lerp(shadow,.29+.45*R(j*219+87)));
  }
  for(const y of [.64,1.45])box('iron',2*r-.15,.084,.078,u,foot+y,z+.056,C('#48433b'));
  box('oak',.089,2.74,.067,u,foot+1.42,z+.073,heart);
  // The mouth also has a stand-off loading sill and open timber cheeks.
  for(const side of [-1,1]){
   box('oak',.121,spring-foot+.02,.331,u+side*(r-.076),(spring+foot)/2,-.119,heart.clone().multiplyScalar(.87));
   d.bar('oak',[u+side*(r+.142),foot-.58,.035],[u+side*(r+.057),foot-.055,.233],.137,.132,heart,t);
  }
  box('oak',2*r+.34,.164,.537,u,foot-.087,.017,heart);
 }else{
  cut('glass',p,z-.066,z-.007,C('#414b41'),4545);
  for(const x of [-.55,0,.55]){
   const H=spring+rise*Math.sqrt(1-x*x)-foot-.058;
   box('oak',.072,H,.084,u+r*x,foot+.025+H/2,z+.066,heart);
  }
  for(const y of [foot+.52,foot+1.16,spring+.007])box('oak',2*r-.049,.068,.092,u,y,z+.041,heart.clone().multiplyScalar(.90));
  // Angled stone cheek offsets shade at the lip, not on the face plane.
  box('limestone',2*r+.36,.134,.498,u,foot-.063,-.033,ash);
 }
 const headWidth=glazed?.194:.234;
 for(const side of [-1,1]){
  const n=glazed?7:8,dy=(spring-foot)/n;
  for(let j=0;j<n;j++){
   const a=u+side*r,b=a+side*(headWidth+.043*R(j*55+side));
   const lo=Math.min(a,b),hi=Math.max(a,b),y=foot+j*dy;
   cut('limestone',[[lo,y+.010],[hi,y+.016],[hi-.014,y+dy-.016],[lo+.011,y+dy-.011]],
    -.115,.092+.019*R(j*89+side),warmth.clone().lerp(ash,.19+.63*R(j*33+side)),j*119+side);
  }
 }
 const point=(a,k)=>[u+(r+k)*Math.cos(a),spring+(rise+.83*k)*Math.sin(a)];
 for(let j=0;j<17;j++){
  const a=Math.PI*(j+.044)/17,b=Math.PI*(j+.952)/17,W=headWidth+(j===8?.054:.013*R(j));
  cut('limestone',[point(a,0),point(b,0),point(b,W),point(a,W)],-.121,j===8?.151:.108,
   warmth.clone().lerp(ash,.24+.63*R(j*89)).multiplyScalar(.94+.13*R(431+j*71)),j*719);
 }
 return {id,centre:u,width:r*2,sill:foot,head:spring+rise,recess:-z,replacesStockWindow:glazed,existingEntrancesUnchanged:true};
}
