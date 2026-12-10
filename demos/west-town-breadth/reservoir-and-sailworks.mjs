import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
const C=x=>new T.Color(x);
const R=k=>{const q=Math.sin(k*67.931+4.13)*44157.297;return q-Math.floor(q);};
const col=(c,k,s=.27)=>c.clone().multiplyScalar(1+s*(R(k)-.55));
const V=p=>p.map(q=>new T.Vector2(...q));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
function out(d,t){
 return {
 b:(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t),
 p:(m,path,a,b,c)=>d.add(m,prism(path,a,b),c,t,.022),
 cut:(m,shape,holes,a,b,c)=>{
  const s=new T.Shape(V(shape));
  for(const q of holes)s.holes.push(new T.Path(V(q)));
  d.add(m,new T.ExtrudeGeometry(s,{depth:b-a,bevelEnabled:false}).translate(0,0,a),c,t,.020);
 },
 q:(m,a,b,c,e,tint)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),tint,t,.023),
 s:(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t),
 };
}

export function buildReservoirGallery({d,t,w,h}){
 if(Math.abs(w-13.2)>.02||h!==9)throw Error('Reservoir exterior envelope changed');
 const {b,p,cut,q,s}=out(d,t);
 const base=C('#aaa58e'),rock=C('#a49a82'),oak=C('#514c3f'),edge=C('#737160'),glass=C('#506c65'),tile=C('#57665e');
 const start=3.55,top=9;
 const bounds=[-4.68,4.61],opening=[[-4.68,3.97],[4.61,3.97],[4.61,6.50],[3.95,7.31],[2.22,7.65],[-2.25,7.65],[-4.01,7.28],[-4.68,6.46]];
 cut('plaster',rect(-w*.5,start,w*.5,top),[opening],-.45,.019,base);
 p('oak',opening,-.984,-.913,oak.clone().multiplyScalar(.67));
 for(let i=0;i<opening.length;i++){
  const a=opening[i],e=opening[(i+1)%opening.length];
  q('limestone',[...a,.009],[...e,.009],[...e,-.913],[...a,-.913],col(rock,i*53));
 }
 // Large roof slopes with turned ends tie the projecting hood into the
 // original upper wall; there are no posts along the original street.
 const spine=[[-6.35,7.09,.047],[-5.15,7.28,.368],[-4.65,7.62,.397],[-2.61,8.106,.397],
  [0,8.31,.429],[2.56,8.06,.391],[4.60,7.60,.386],[5.15,7.23,.346],[6.29,7.09,.051]];
 for(let i=0;i<spine.length-1;i++){
  const [A,B]=spine.slice(i,i+2),at=(x,v)=>[
   T.MathUtils.lerp(A[0],B[0],x),T.MathUtils.lerp(A[1],B[1],x)+.316*v,
   T.MathUtils.lerp(T.MathUtils.lerp(A[2],B[2],x),-.109,v)
  ];
  q('oak',at(0,0),at(1,0),at(1,1),at(0,1),oak);
  const n=Math.ceil((B[0]-A[0])/.216);
  for(let j=0;j<n;j++){
   const f=(j+.023)/n,g=(j+.986)/n,r=(a,c)=>at(a,c).map((u,k)=>k===1?u+.023:u);
   q('tile',r(f,0),r(g,0),r(g,1),r(f,1),col(tile,j*639+i*569));
  }
  s('oak',A,B,.138,.121,oak);
 }
 for(const [i,x] of [-4.72,-2.73,0,2.73,4.64].entries()){
  const hp=i===0||i===4?7.38:i===2?8.09:7.94;
  s('oak',[x,hp-.59,-.051],[x,hp-.074,.364],.175,.121,oak);
 }
 // The rail and the mesh behind it follow the plane of the inset gallery;
 // no rectangular dark decals across the old wall.
 const widths=[[bounds[0],-2.29],[-2.29,0],[0,2.24],[2.24,bounds[1]]];
 for(const [i,[a,e]] of widths.entries()){
  const h=i===0||i===3?6.28:7.30;
  const n=6,pan=(e-a)/n;
  for(let j=0;j<n;j++){
   const x=a+(j+.5)*pan;
   b('glass',x,(h+4.36)*.5,-.814,pan-.046,h-4.36,.037,col(glass,i*821+j*89,.39));
   b('oak',x-pan*.48,(h+4.36)*.5,-.755,.060,h-4.23,.12,oak);
  }
  for(const y of [4.29,5.27,h+.047])b('oak',(a+e)*.5,y,-.746,e-a+.016,.10,.126,oak);
 }
 for(const [i,x] of [bounds[0]-.184,-2.29,0,2.24,bounds[1]+.183].entries()){
  const g=i===0||i===4?6.24:7.48;
  b('oak',x,(g+4.01)*.5,-.396,.181,g-3.98,.352,oak);
  b('limestone',x,4.043,-.43,.287,.262,.37,rock);
 }
 for(const x of [-5.82,5.78]){
  p('limestone',[[x-.39,start],[x+.40,start],[x+.298,6.311],[x+.171,8.79],[x-.169,8.79],[x-.30,6.32]],-.092,.167,edge);
  for(let j=0,y=start+.14;y<8.72;j++,y+=.349)b('limestone',x,y,.107,.72-.073*(y-start),.296,.147,col(rock,j*789+x*195));
 }
 b('limestone',0,3.874,-.227,9.87,.221,.683,rock);
 b('oak',0,4.366,-.162,9.51,.143,.197,oak);
 for(let j=0;j<31;j++){
  const x=(j-15)*.302;
  b('oak',x,4.106,-.162,.065,.434,.107,col(oak,j*821));
 }
 return {lot:43,face:'west',gallerySpan:9.29,recess:.913,lowerDoorsRetained:2,originalRoofRetained:true,originalWaterFeatureKept:true,postsInStreet:0};
}

export function buildSailmakerScreen({d,t,w,h}){
 if(Math.abs(w-10.2)>.02||h!==7.5)throw Error('Sailmaker shell requirement changed');
 const {b,p,cut,q,s}=out(d,t);
 const low=3.18,wood=C('#665543'),old=C('#554d3f'),stone=C('#a29983'),cloth=C('#b3a383'),soil=C('#7a7060');
 const big=[[-4.20,3.90],[4.05,3.90],[4.05,5.19],[3.02,6.30],[1.22,6.85],[-1.19,6.85],[-3.07,6.33],[-4.20,5.29]];
 const outline=rect(-w*.5,low,w*.5,h);
 cut('plaster',outline,[big],-.416,-.019,stone);
 p('oak',big,-.813,-.757,old);
 // Open canvas bays set well back into the shell. A slight billow varies
 // the outline, and the canvas is attached to the original-depth sill.
 const points=[[-3.93,5.28],[-2.92,6.18],[-1.18,6.68],[1.20,6.68],[2.96,6.16],[3.80,5.18]];
 let bays=0;
 for(let i=0;i<points.length-1;i++){
  const A=points[i],B=points[i+1];
  const x0=A[0]+.064,x1=B[0]-.064;
  const h0=A[1]+(B[1]-A[1])*.08,h1=B[1]+(A[1]-B[1])*.08;
  for(let k=0;k<9;k++)for(let row=0;row<8;row++){
   const pt=(a,b)=>{
    const y0=4.13+.053*Math.sin(a*Math.PI);
    const y1=h0+(h1-h0)*a;
    return [x0+(x1-x0)*a,y0+(y1-y0)*b,-.501+.104*Math.sin(Math.PI*a)*Math.sin(Math.PI*b)-.033*Math.sin(a*5.8)];
   };
   const a=k/9,e=(k+1)/9,g=row/8,z=(row+1)/8;
   const c=col(cloth,i*91+(k===0||k===8?711:57)+(row%3)*7,.13);
   q('linen',pt(a,g),pt(e,g),pt(e,z),pt(a,z),c);
  }
  s('oak',[A[0],A[1],-.298],[B[0],B[1],-.298],.113,.154,wood);
  b('oak',A[0],(A[1]+3.93)*.5,-.323,.123,A[1]-3.91,.186,old);
  b('oak',(x0+x1)*.5,4.08,-.325,x1-x0+.07,.12,.159,wood);
  bays++;
 }
 b('oak',3.80,4.555,-.335,.126,1.246,.199,old);
 for(const i of [-1,1]){
  const x=i*4.629;
  p('limestone',[[x-.269,low],[x+.27,low],[x+.224,4.05],[x+.114,6.63],[x-.121,6.63],[x-.211,4.07]],-.088,.183,soil);
 }
 const ridge=[[-4.91,5.23,.36],[-3.21,6.51,.41],[-1.30,7.08,.46],[1.30,7.08,.46],[3.17,6.51,.41],[4.91,5.23,.36]];
 for(let j=0;j<ridge.length-1;j++){
  const A=ridge[j],B=ridge[j+1],a=[A[0],A[1]+.23,-.052],b=[B[0],B[1]+.23,-.052];
  q('tile',A,B,b,a,col(C('#5e655b'),j*619,.19));
  s('oak',A,B,.16,.13,wood);
  for(const x of [0,.37,.70]){
   const m=[A[0]+(B[0]-A[0])*x,A[1]+(B[1]-A[1])*x,A[2]+(B[2]-A[2])*x];
   s('oak',[m[0],m[1]-.31,-.018],m,.117,.097,wood);
  }
 }
 b('oak',0,3.637,.076,w-.033,.209,.323,wood);
 for(const x of [-4.25,-2.74,-1.23,1.18,2.66,4.20])
  s('oak',[x,3.196,-.055],[x,3.589,.213],.143,.123,wood);
 return {lot:19,face:'south',canvasPanels:bays,recess:.757,clearSpan:8.25,originalRoofRetained:true,lowerDoorRetained:true,keepsPassage:true};
}
