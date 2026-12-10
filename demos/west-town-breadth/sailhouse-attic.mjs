import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';

const C=h=>new T.Color(h);
const rand=k=>{const a=Math.sin(23.11+k*77.314)*67138.308;return a-Math.floor(a);};
export function laySailhouseSills({scene,floorY}){
 return fitThresholdSeams({scene,floorY},[
  {id:'Sailhouse south loading sill',axis:'x',length:[-90.54,-80.13],first:[-36.28,-35.40],last:[-36.28,-35.45],seed:189,step:.40,line:null,
   base:'#958b75',grout:'#786f60',edge:'#837762',low:.018,high:.026,min:28,edgeWiggle:.16,proofStride:3},
  {id:'North service lane approaching the Sailhouse',axis:'x',length:[-80.13,-67.65],first:[-36.02,-35.46],last:[-36.02,-35.32],seed:167,step:.39,line:null,
   base:'#958f7b',grout:'#796e60',edge:'#837762',low:.019,high:.026,min:28,edgeWiggle:.16,proofStride:3}
 ]);
}
function fan(q){
 const {x,y,w,h}=q;
 return [[x-w,y],[x+w,y],[x+w,y+h*.74],[x+w*.53,y+h],[x-w*.53,y+h],[x-w,y+h*.74]];
}
export const atticOpenings=w=>[
 {x:-w*.333,y:5.29,w:.66,h:1.52,screen:true},
 {x:-w*.10,y:5.17,w:1.27,h:1.87},
 {x:w*.17,y:5.26,w:.87,h:1.66},
 {x:w*.375,y:5.33,w:.53,h:1.43,screen:true},
].map(q=>({...q,points:fan(q)}));
export function sceneSailAttic(d,t,w,holes,sealTrade=false){
 const oak=C('#685643'),shade=C('#474a40'),glass=C('#758077'),tile=C('#535b54'),stone=C('#a3947d');
 const b=(k,x,y,z,W,H,S,c)=>d.box(k,W,H,S,x,y,z,c,t);
 const p=(k,poly,a,z,c)=>d.add(k,prism(poly,a,z),c,t,.016);
 let glazing=0,bladeCount=0;
 for(const [i,q] of holes.entries()){
  const {x,y,w,h,screen}=q,window=q.points;
  // Square skirt behind the actual six-sided opening, to keep the
  // spotlighted plaster bevel from revealing sky at eye-height angles.
  b('oak',x,y+h*.49,-.371,w*2+.18,h+.16,.128,shade);
  p('plaster',window,-.363,-.317,shade.clone().multiplyScalar(.72));
  b('limestone',x,y-.058,.041,2*w+.34,.142,.259,stone);
  for(const side of [-1,1]){
   d.bar('oak',[x+side*(w+.054),y-.021,.056],[x+side*(w+.054),y+h*.756,.056],.144,.155,oak,t);
   d.bar('oak',[x+side*(w+.054),y+h*.76,.058],[x+side*(w*.53+.045),y+h+.069,.061],.119,.135,oak,t);
  }
  b('oak',x,y+h+.051,.057,1.12*w+.083,.136,.204,oak);
  if(screen){
   for(let j=0;j<9;j++){
    const f=j/8,width=2*w*(1-.43*Math.max(0,(f-.82)*5.1))-.061;
    d.add('oak',new T.BoxGeometry(width,.058,.125).rotateX(-.52).translate(x,y+.104+(h-.23)*f,-.162),
      oak.clone().multiplyScalar(.76+.29*rand(i*91+j*57)),t,.018);
    bladeCount++;
   }
  }else{
   const n=i===1?5:4;
   for(let j=0;j<n;j++){
    const u=x+((j+.5)/n-.5)*2*w,head=h*(.780+.141*Math.max(0,1-((u-x)/w)**2));
    for(let k=0;k<3;k++){
     const gap=.074,hh=(head-.14)/3;
     b(sealTrade?'glazedLoft':'glass',u,y+.059+(k+.5)*hh,-.262,2*w/n-gap,hh-.031,.038,
       glass.clone().lerp(stone,.10+.24*rand(i*73+j*173+k*67)).multiplyScalar(.75+.26*rand(k*99+j)));
     glazing++;
    }
    if(j) b('oak',x-w+j*2*w/n,y+h*.43,-.228,.062,h*.86,.078,oak);
   }
   for(const f of [.288,.557,.826]){
    b('oak',x,y+h*f,-.189,w*(f>.80?1.63:1.91),.061,.084,oak);
   }
   for(const k of [-1,1])d.bar('oak',[x+k*(w*.82),y+.109,-.133],[x+k*(w*.23),y+h*.33,-.127],.044,.081,oak,t);
  }
 }
 for(const f of [-.404,-.219,.074,.282,.452]){
  const a=f*w;
  b('oak',a,6.28,.022,.192,2.37,.198,oak.clone().multiplyScalar(.88+.14*rand(f)));
  d.bar('oak',[a,5.12,.079],[a+Math.sign(-a)*.33,5.61,.078],.117,.120,oak,t);
 }
 b('oak',0,7.26,.054,w-.032,.193,.252,oak);
 const r=w*.5-.009;
 d.add('tile',surf([-r,7.48,-.019,r,7.48,-.019,-r,7.29,.216,r,7.29,.216],[0,2,1,1,2,3]),tile,t,.018);
 return {apertures:holes.length,glazing,bladeCount,rearClosed:true,...(sealTrade?{lowGlareGlass:true}:{}),retainedLowerDoor:true,maxProjection:.224};
}
