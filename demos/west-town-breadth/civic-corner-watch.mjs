import * as T from 'three';
import {surf} from './rebuilt-block.mjs';

// Street-side watches are engaged in the corner, not freestanding props.
// Local ring zero faces the worn corner. The back half dies into the tower
// and the supported corbel is above the existing door and footway.
export function civicCornerWatchPlan(l,id){
 if(id!==8&&id!==9)throw Error('Unexpected civic watch lot');
 if(l.x0!==-16||l.x1!==-9||(id===8?l.z1!==-7:l.z0!==7))throw Error('Civic watch envelope moved');
 const side=id===8?1:-1;
 return {x:l.x0+.48,z:id===8?l.z1-.53:l.z0+.53,theta:side===1?3*Math.PI/4:5*Math.PI/4,
   root:id===8?4.57:4.33,body:id===8?5.93:5.55,head:id===8?8.66:7.98,
   radius:id===8?1.12:1.03,side,timber:id===9};
}
const col=(hex,k)=>new T.Color(hex).multiplyScalar(.96+.07*Math.sin(k*15.19));
export function buildCivicCornerWatch(d,l,id){
 const p=civicCornerWatchPlan(l,id),{x,z,theta,root,body,head,radius,timber}=p,N=timber?8:18;
 const stone=timber?'#827965':'#958a73',mortar='#665e50',oak='#5d4533',roof=timber?'#4a615c':'#5d685e';
 const at=(a,y,r)=>[x+Math.cos(theta+a)*r,y,z+Math.sin(theta+a)*r];
 const step=2*Math.PI/N;
 const q=(m,a,b,c,e,hex,s)=>{
  // Explicit metre-based UVs give the aged material the same scale as the tower.
  const vs=[a,b,c,e],w=Math.hypot(b[0]-a[0],b[2]-a[2]);
  const uv=[0,a[1],w,b[1],w,c[1],0,e[1]];
  d.add(m,surf(vs.flat(),[0,2,1,0,3,2],uv),col(hex,s),null,.023);
 };
 const panel=(m,a,b,y,Y,r,R,hex,k)=>q(m,at(a,y,r),at(b,y,r),at(b,Y,R),at(a,Y,R),hex,k);
 const ring=(m,y,Y,r,R,hex,k,opening=()=>false)=>{
  for(let j=0;j<N;j++){
   const a=(j-.5)*step,b=(j+.5)*step;
   if(!opening(j))panel(m,a,b,y,Y,r,R,hex,k+13*j);
  }
 };
 const soffit=(y,r)=>{for(let j=0;j<N;j++){
  const a=(j-.5)*step,b=a+step;
  q('limestone',at(b,y,r),at(a,y,r),at(a,y,.001),at(b,y,.001),stone,12+j);
 }};
 const baseR=.54;
 // Flared heavy stones take the load down and into the west and lane walls.
 for(let row=0;row<6;row++){
  const fy=row/6,top=(row+1)/6,r=baseR+(radius-baseR)*Math.pow(fy,.85),R=baseR+(radius-baseR)*Math.pow(top,.85);
  const y=root+(body-root)*fy,Y=root+(body-root)*top;
  ring('limestone',y,Y,r,R,mortar,row);
  for(let j=0;j<N;j++){
   const a=(j-.5+row*.5)*step,b=a+step;
   panel('limestone',a+.012,b-.012,y+.018,Y-.008,r+.033,R+.033,stone,id*9+row*37+j);
  }
 }
 soffit(root,baseR);
 ring('limestone',body-.11,body+.07,radius+.085,radius+.073,stone,20);
 // Three dark, physically recessed apertures point up the two streets and
 // across the diagonal. Broad timber faces differ from the narrow stone lancets.
 const slits=new Set(timber?[N-1,0,1]:[N-2,0,2]);
 const sill=body+(timber?.57:.68),lintel=head-(timber?.36:.51),rBack=radius-(timber?.31:.41);
 const bands=timber?10:12;
 for(let row=0;row<bands;row++){
  const y=body+(head-body)*row/bands,Y=body+(head-body)*(row+1)/bands;
  if(Y<=sill||y>=lintel){ring(timber?'oak':'limestone',y,Y,radius,radius,timber?oak:stone,74+row*43);continue;}
  const low=Math.max(y,sill),high=Math.min(Y,lintel);
  if(low>y)ring(timber?'oak':'limestone',y,low,radius,radius,timber?oak:stone,111+row*53);
  if(Y>high)ring(timber?'oak':'limestone',high,Y,radius,radius,timber?oak:stone,128+row*23);
  ring(timber?'oak':'limestone',low,high,radius,radius,timber?oak:stone,139+row*57,j=>slits.has(j));
 }
 for(const j of slits){
  const a=(j-.5)*step,b=(j+.5)*step,m=timber?'oak':'limestone',skin=timber?oak:stone;
  panel('glass',a,b,sill,lintel,rBack,rBack,'#445d58',id+j);
  q(m,at(a,sill,radius),at(a,sill,rBack),at(a,lintel,rBack),at(a,lintel,radius),skin,38+j);
  q(m,at(b,sill,rBack),at(b,sill,radius),at(b,lintel,radius),at(b,lintel,rBack),skin,18+j);
  q(m,at(a,sill,radius),at(b,sill,radius),at(b,sill+.025,rBack),at(a,sill+.025,rBack),stone,57+j);
  q(m,at(a,lintel,rBack),at(b,lintel,rBack),at(b,lintel,radius),at(a,lintel,radius),stone,14+j);
  const s=j*step;
  d.bar(timber?'oak':'iron',at(s,sill,rBack+.045),at(s,lintel,rBack+.045),timber?.065:.041,.055,col(oak,120+j));
  d.bar('limestone',at(a,sill-.041,radius+.05),at(b,sill-.041,radius+.05),.09,.15,col(stone,56+j));
 }
 if(timber)for(let j=0;j<N;j++){
  const a=(j+.5)*step;
  d.bar('oak',at(a,body+.06,radius+.026),at(a,head,radius+.026),.105,.105,col('#483b2b',227+j));
 }
 // A deep dark eave and a shallow staggered standing seam cap shed rain
 // into the adjoining wall. Both caps stay below the original roof deck.
 ring(timber?'oak':'limestone',head-.11,head+.045,radius+.105,radius+.118,timber?oak:stone,588);
 for(let k=0;k<6;k++){
  const f=k/6,F=(k+1)/6,y=head+.04+f*(timber?.94:1.14),Y=head+.04+F*(timber?.94:1.14);
  const radiusAt=t=>(radius+.16)*Math.pow(1-t,timber?.7:.83)+.012;
  for(let j=0;j<N;j++)panel('tile',(j-.5)*step,(j+.5)*step,y,Y,radiusAt(f),radiusAt(F),roof,400+k*3+j*17);
 }
 return {...p,lowestY:root,topY:head+.04+(timber?.94:1.14),maxRadius:radius+.172,apertures:slits.size,retainedDoorAndDeck:true};
}
