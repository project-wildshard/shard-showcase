import {stableRearSplitDoor} from './stable-hay-receiving.mjs';
import * as T from 'three';
const C=s=>new T.Color(s);
const noise=i=>{const v=Math.sin(i*53.73+.751)*38171.91;return v-Math.floor(v);};
const shade=(c,i,s=.24)=>c.clone().multiplyScalar(1+s*(noise(i)-.54));
const lerp=T.MathUtils.lerp;
const rect=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]];
const path=p=>p.map(q=>new T.Vector2(...q));
function writer(d,t,prism,surf){
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const bar=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const solid=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.018);
 const sheet=(m,a,b,c,e,color)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6]),color,t,.020);
 return {box,bar,solid,sheet};
}
function segment(x,y,span,a,r,n=26){
 const w=span*.5;
 return [[x-w,y],[x+w,y],...Array.from({length:n+1},(_,i)=>[x+w*Math.cos(Math.PI*i/n),a+r*Math.sin(Math.PI*i/n)])];
}
export function stableWorkBay({d,t,w,h,prism,surf,hayReceiving=false}){
 if(w<16||h<5.1||h>5.5)throw Error('Stable rear donor does not fit');
 const posts=C('#574637'),planks=C('#665846'),stone=C('#9a8c75'),lime=C('#ac997b'),slate=C('#68645a'),dark=C('#393830');
 const {box,bar,solid,sheet}=writer(d,t,prism,surf);
 const openings=[
  {x:-5.37,span:2.48,y:1.10,a:2.81,r:.543,grille:true},
  {x:.18,span:4.92,y:1.01,a:3.17,r:1.03},
  {x:5.58,span:2.17,y:1.13,a:2.78,r:.504,grille:true},
 ];
 const shape=new T.Shape(path(rect(-w/2,.95,w/2,h)));
 for(const q of openings)shape.holes.push(new T.Path(path(segment(q.x,q.y,q.span,q.a,q.r))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.36,bevelEnabled:false}).translate(0,0,-.366),lime,t,.017);
 let voussoirs=0,splitDoor=null;
 for(const [i,q] of openings.entries()){
  const {x,span,y,a,r,grille}=q,half=span*.5;
  const p=segment(x,y,span,a,r);
  solid('oak',p,-.827,-.76,planks.clone().multiplyScalar(.71));
  const point=(o,m)=>[x+(half+m)*Math.cos(o),a+(r+m)*Math.sin(o)];
  for(let j=0;j<(grille?11:19);j++){
   const n=grille?11:19,A=(j+.028)*Math.PI/n,B=(j+.972)*Math.PI/n,l=(j===9&&!grille)?.282:.21;
   solid('limestone',[point(A,0),point(A,l),point(B,l),point(B,0)],-.114,.087,shade(stone,81+j*21+i*593));
   voussoirs++;
  }
  for(const side of [-1,1]){
   const xo=x+side*(half+.08);
   box('limestone',xo,(a+y)*.5,-.356,.163,a-y,.74,shade(stone,117+i*61+side));
   for(let row=0;row<8;row++){
    const from=lerp(y,a,row/8),to=lerp(y,a,(row+1)/8)-.012;
    box('limestone',xo,(from+to)/2,.035,.225+(row%3)*.025,to-from,.163,shade(stone,row*51+i*78+side));
   }
  }
  if(!grille&&hayReceiving){
   splitDoor=d.preserveShading(q=>{q.reserveShadingSeeds(20);},()=>stableRearSplitDoor({d,t,prism,x,half,y,spring:a,rise:r}));
  }else{
  const count=grille?10:17;
  for(let n=0;n<count;n++){
   const u=(n+.5)/count*2-1,z=grille?-.41:-.626,cap=a+r*Math.sqrt(1-u*u),tone=shade(planks,n*123+i*13);
   if(grille)
    box('oak',x+u*half,(cap+y)/2,z,.083,cap-y-.041,.101,tone);
   else
    box('oak',x+u*half,(cap+y+.12)/2,z,span/count-.011,cap-y-.13,.085,tone);
  }
  if(!grille){
   box('oak',x,2.17,-.559,span-.09,.125,.126,posts);
   box('oak',x,1.49,-.554,span-.09,.109,.116,posts);
   box('oak',x,2.11,-.532,.146,2.1,.105,posts);
  }
  }
  box('limestone',x,y-.052,.028,span+.46,.131,.397,stone);
 }
 // Three roof sections share a cambered ridge and retreated ends; the
 // centre rises above the hay opening rather than running a straight band.
 const P=[
  [-8.20,4.12,.162],[-5.85,4.18,.373],[-3.05,4.23,.431],[-2.50,4.39,.503],
  [-1.40,4.70,.511],[.18,4.98,.508],[1.60,4.72,.507],[2.65,4.38,.501],
  [3.20,4.22,.431],[5.9,4.17,.344],[8.20,4.11,.158],
 ];
 for(let j=0;j+1<P.length;j++){
  const A=P[j],B=P[j+1],q=(u,v)=>[lerp(A[0],B[0],u),lerp(A[1],B[1],u)+.24*v,lerp(lerp(A[2],B[2],u),-.063,v)];
  sheet('oak',q(0,0),q(1,0),q(1,1),q(0,1),posts);
  const n=Math.ceil((B[0]-A[0])/.245);
  for(let k=0;k<n;k++){
   const a=(k+.009)/n,b=(k+.988)/n,p=(u,v)=>q(u,v).map((x,i)=>i===1?x+.023:x);
   sheet('tile',p(a,0),p(b,0),p(b,1),p(a,1),shade(slate,k*71+j*89));
  }
  bar('oak',A,B,.15,.12,posts);
 }
 for(const x of [-7.40,-3.88,-2.64,2.86,4.12,7.63]){
  const y=Math.abs(x)<3?4.36:4.20;
  box('oak',x,y-.21,.042,.172,.70,.19,posts);
  bar('oak',[x,y-.46,.05],[x,y-.048,.395],.171,.146,posts);
 }
 return {...(splitDoor?{splitDoor}:{}),lot:7,side:'rear',openingWidths:openings.map(q=>q.span),recess:.76,voussoirs,overhang:.572,closed:true,lowerFootingAndRoofRetained:true};
}

export function zipStreetCuts(h){
 if(h<11.6||h>11.8)throw Error('Zip street deck plane moved');
 return [[-4.06,4.04],[4.01,4.04],[4.01,8.93],[3.55,9.53],[2.87,9.64],
  [-2.84,9.64],[-3.61,9.51],[-4.06,8.89]];
}
export function buildZipLoadingFront({d,t,w,h,prism,surf}){
 if(w<17||w>19)throw Error('Unexpected Zip street width');
 const cut=zipStreetCuts(h),{box,bar,solid,sheet}=writer(d,t,prism,surf);
 const oak=C('#544438'),grain=C('#766149'),stone=C('#9d9076'),back=C('#6a6452'),glaze=C('#687770'),tile=C('#625e54');
 solid('plaster',cut,-.942,-.883,back);
 for(let i=0;i<cut.length;i++){
  const a=cut[i],b=cut[(i+1)%cut.length];
  sheet('limestone',[...a,.016],[...b,.016],[...b,-.909],[...a,-.909],shade(stone,i*17));
 }
 for(const sign of [-1,1]){
  const x=sign*4.18;
  const base=[[x-.427,.031],[x+.427,.031],[x+.278,3.64],[x+.192,9.87],[x-.192,9.87],[x-.278,3.64]];
  solid('limestone',base,-.122,.173,stone);
  for(let k=0;k<21;k++){
   const y=.049+k*.463,w=lerp(.78,.39,Math.min(1,y/9.8));
   box('limestone',x,y+.215,.088,w,.427,.30,shade(stone,k*73+sign*27,.18));
  }
 }
 // A stepped canopy leads into the original door. The central hoist bay
 // is distinct from the two closed lookout/workroom galleries.
 const A=[-4.72,3.96,.386],B=[4.64,3.96,.386],F=[4.64,4.34,-.073],E=[-4.72,4.34,-.073];
 sheet('tile',A,B,F,E,tile);
 bar('oak',A,B,.191,.19,oak);
 for(const x of [-3.87,-2.92,-1.73,1.73,2.92,3.87]){
  bar('oak',[x,3.52,.047],[x,3.93,.359],.156,.16,grain);
 }
 for(const [n,y] of [4.32,6.80,9.02].entries()){
  box('oak',0,y,-.397,8.12,.182,.904,grain);
  box('oak',0,y+.006,.055,8.16,.194,.168,oak);
  for(let j=0;j<11;j++){
   const x=(j-5)*.72;
   box('oak',x,y-.127,-.35,.135,.159,.903,shade(grain,n*193+j*53));
  }
 }
 for(const x of [-3.93,-1.25,1.25,3.89]){
  box('oak',x,6.76,-.026,.187,5.29,.198,oak);
  box('oak',x,9.24,-.036,.22,.199,.236,grain);
 }
 for(const side of [-1,1])for(const [n,y] of [5.50,7.86].entries()){
  const x=side*2.59;
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const a=x+(i-2)*.45,b=y+(j-1)*.489;
   box('glazedLoft',a,b,-.637,.413,.457,.054,shade(glaze,i*131+n*83+j*389+side*5));
  }
  for(let i=0;i<6;i++){
   const a=x+(i-2.5)*.45;
   box('oak',a,y,-.57,.067,1.64,.099,oak);
  }
  for(const q of [-.764,-.246,.245,.765])
   box('oak',x,y+q,-.566,2.37,.083,.109,oak);
  box('oak',x,y-.81,-.537,2.54,.148,.267,grain);
 }
 for(let i=0;i<19;i++){
  const x=(i-9)*.122;
  box('oak',x,6.77,-.654,.115,4.19,.077,shade(grain,i*63,.21));
 }
 for(const y of [5.22,6.42,7.11,8.34])box('iron',0,y,-.591,2.27,.082,.102,C('#535349'));
 for(const dir of [-1,1])bar('oak',[dir*1.10,8.86,-.172],[dir*.12,9.51,-.175],.142,.173,grain);
 return {lot:6,face:'south',clearWidth:8.07,recess:.88,plantedPiers:2,verifiedMaxHeight:9.89,originalDoorAndRoofDeckKept:true,liveCollisionChanged:false};
}
