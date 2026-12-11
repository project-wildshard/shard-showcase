import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const C=s=>new T.Color(s);
const rnd=i=>{const n=Math.sin(17.193+i*43.193)*31769.73;return n-Math.floor(n);};

// A loading hood carried by bent braces into the wall, not by posts in
// the lane. The high, split clay profile breaks the long flat façade.
export function fitNorthReceivingHood(d,t){
 const oak=C('#665142'),oiled=C('#413b34'),clay=C('#78634d'),pale=C('#9c795c');
 const edge=[[-3.17,3.20],[-2.16,3.26],[-1.12,3.47],[0,3.68],[1.18,3.54],[2.09,3.33],[3.08,3.23]];
 const at=x=>{
  const i=Math.min(edge.length-2,Math.max(0,edge.findIndex(([u])=>u>=x)-1));
  const [ax,ay]=edge[i],[bx,by]=edge[i+1];
  return T.MathUtils.lerp(ay,by,T.MathUtils.clamp((x-ax)/(bx-ax),0,1));
 };
 const box=(m,w,h,l,x,y,z,c)=>d.box(m,w,h,l,x,y,z,c,t);
 let tiles=0;
 // Across the fall, convex tile faces create real shadows even at near range.
 for(let row=0;row<5;row++){
  const z0=-.016+row*.204,z1=z0+.232;
  for(let j=0;j<31;j++){
   const x0=-3.17+(j-.2*(row%2))*6.25/31,x1=Math.min(3.08,x0+.197),a=Math.max(-3.17,x0+.008);
   if(x1-a<.04)continue;
   const bulge=.026+.023*rnd(row*317+j*19),step=(a+x1)/2,lead=(rnd(j*19+row*113)-.48)*.015;
   const y=(x,z)=>at(x)+.45*(1-z)+lead;
   const p=[a,y(a,z0),z0,step,y(step,z0)+bulge,z0,x1,y(x1,z0),z0,
     a,y(a,z1)-.016,z1,step,y(step,z1)+bulge,z1,x1,y(x1,z1)-.018,z1];
   d.add('tile',surf([...p,...p],[0,3,1,1,3,4,1,4,2,2,4,5,6,7,9,7,10,9,7,8,10,8,11,10]),clay.clone().lerp(pale,.11+.53*rnd(row*79+j*11)).multiplyScalar(.81+.30*rnd(j*117+row*13)),t,.012);
   tiles++;
  }
 }
 for(let i=1;i<edge.length;i++){
  const [x,y]=edge[i-1],[a,b]=edge[i];
  d.add('oak',prism([[x,y-.119],[a,b-.119],[a,b+.013],[x,y+.013]],.913,1.035),oak.clone().multiplyScalar(.89+.16*rnd(i*21)),t,.012);
 }
 for(const x of [-2.80,-2.44,2.34,2.72]){
  const y=at(x)-.20;
  const path=new T.Shape();path.moveTo(.012,y-.71);path.quadraticCurveTo(.35,y-.67,.91,y);
  path.lineTo(.735,y+.018);path.quadraticCurveTo(.32,y-.42,.012,y-.50);path.closePath();
  const brace=new T.ExtrudeGeometry(path,{depth:.12,bevelEnabled:true,bevelSize:.013,bevelThickness:.011,bevelSegments:1,curveSegments:12});
  brace.rotateY(-Math.PI/2).translate(x+.06,0,0);
  d.add('oak',brace,oak,t,.014);
  box('oak',.17,.96,.16,x,y-.26,.066,oiled);
  box('iron',.091,.111,.016,x,y-.64,.153,C('#4c4c42'));
 }
 // Small spaced board soffit makes the overhang read as a construction.
 for(let i=0;i<28;i++){
  const x=-3.06+i*.221,y=at(x)-.089;
  d.bar('oak',[x,y+.44,.044],[x,y,.972],.177,.059,oak.clone().lerp(oiled,.17+.46*rnd(i*179)),t);
 }
 return {tiles,braces:4,span:6.25,projection:1.035,minBraceHeight:2.24,doorFootprintChanged:false};
}
