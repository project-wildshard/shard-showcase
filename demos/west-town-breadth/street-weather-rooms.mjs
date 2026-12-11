import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';

const C=c=>new T.Color(c);
const R=(x)=>.5+.5*Math.sin(x*37.131+.42);
const mix=T.MathUtils.lerp;
const placements=[
 {id:3,face:'west',anchor:[-88.64,0,-12],yaw:-Math.PI/2},
 {id:38,face:'north',anchor:[-47,0,36.4],yaw:Math.PI},
 {id:23,face:'west',anchor:[-90.56,0,-25.5],yaw:-Math.PI/2}
];
function kit(parent,p,label){
 const root=new T.Group();root.name=label;
 const d=drafter(),t=new T.Matrix4().makeRotationY(p.yaw).setPosition(...p.anchor);
 const tone=(h,i)=>C(h).multiplyScalar(.86+.26*R(i));
 const box=(m,u,y,z,w,h,q,c,k=0)=>d.box(m,w,h,q,u,y,z,tone(c,k),t);
 const bar=(m,a,b,w,h,c,k=0)=>d.bar(m,a,b,w,h,tone(c,k),t);
 const skin=(m,p,c,k=0,flip=false)=>{
  const a=p.flat(),geo=surf(a,flip?[0,2,1,0,3,2]:[0,1,2,0,2,3]);d.add(m,geo,tone(c,k),t,.016);
 };
 const block=(outline,lo,hi,c,k)=>d.add('limestone',prism(outline,lo,hi),tone(c,k),t,.017);
 const finish=()=>{const triangles=d.attach(root);parent.add(root);return triangles;};
 return {box,bar,skin,block,finish,t};
}
function crossRoom({parent,p}){
 const {box,bar,skin,block,finish}=kit(parent,p,'Mercers’ Lane continuous working shelter');
 const weavers=p.id===23,wood=weavers?'#564f3d':'#6a5744',shadow='#4d493c',ochre=weavers?'#a18b68':'#a17b65',olive=weavers?'#707958':'#5e675b',stone='#aaa085';
 const lo=weavers?-4.82:-5.45,hi=weavers?5.16:5.45,stretch=hi-lo,N=weavers?23:25;
 const H=(u,z)=>3.97-.435*(z/1.62)**1.28-.063*Math.sin(u*1.41+.2)*(z/1.62)**.7;
 for(let i=0;i<N;i++){
  const a=lo+stretch*i/N,b=lo+stretch*(i+1)/N;
  const c=i<(weavers?8:16)?(i%6<2?'#7d6b59':ochre):(i%5<2?'#88836b':olive);
  for(let j=0;j<6;j++){
   const z0=.02+(1.57*j)/6,z1=z0+1.57/6;
   const pts=[[a,H(a,z0),z0],[a,H(a,z1),z1],[b,H(b,z1),z1],[b,H(b,z0),z0]];
   skin('linen',pts,c,i*.62+j*.12);
   skin('linen',pts.map(([u,y,z])=>[u,y-.028,z]),c,i*.62+j*.12,true);
  }
  const edge=Math.min(i,N-1-i),drop=.115+.034*R(i*.25)+(edge<2?.036:0),z=1.606;
  const f=[[a,H(a,z),z],[b,H(b,z),z],[b,H(b,z)-drop,z+.03],[a,H(a,z)-drop,z+.03]];
  skin('linen',f,c,i*.62,false);skin('linen',f,c,i*.62,true);
  if(i%3===0)bar('oak',[a,H(a,.035)-.036,.035],[a,H(a,1.57)-.036,1.57],.081,.109,shadow,i);
 }
 bar('oak',[lo,3.903,.012],[hi,3.903,.012],.185,.236,wood,5);
 for(let j=0;j<12;j++){
  const a=mix(lo,hi,j/12),b=mix(lo,hi,(j+1)/12);
  bar('oak',[a,H(a,1.42)-.058,1.43],[b,H(b,1.42)-.058,1.43],.117,.099,wood,j);
 }
 const supports=weavers?[-4.52,-2.12,.21,2.63,4.79]:[-5.10,-2.72,-.21,2.24,4.95];
 for(const [k,x] of supports.entries()){
  block([[x-.164,3.01],[x+.172,3.04],[x+.198,3.371],[x-.190,3.382]],-.057,.118,stone,k);
  box('oak',x,3.502,.062,.161,.878,.238,wood,k);
  // Clear-span knee braces carry the outer rail without posts on the pavement.
  bar('oak',[x,3.11,.145],[x,H(x,1.421)-.083,1.42],.168,.165,wood,k+2);
  for(const [j,z] of [.687,1.003].entries()){
   const y=3.11+(H(x,1.421)-.083-3.11)*(z-.145)/(1.42-.145);
   box('iron',x,y,z,.182,.084,.092,'#646657',j+k*7);
  }
 }
 return {lot:p.id,face:p.face,clearSpan:+(hi-lo).toFixed(2),coveredDepth:1.6,braceSeats:supports.length,batches:finish()};
}
function waterRoom({parent,p}){
 const {box,bar,skin,block,finish}=kit(parent,p,'Range waterworks rain porch and raised moulded stone lintel');
 const oak='#53594e',stone='#999785',ash='#b0aa91',metal='#626e62';
 const w=3.82,N=26;
 // Segmental stone hood, with an inset leaded panel above the original door.
 const arch=x=>3.60+.58*Math.sqrt(Math.max(0,1-(x/4.11)**2));
 const y=(x,u)=>arch(x)-.285*u-.062*Math.sin(Math.PI*u);
 const Z=[-.02,.286,.59,.875,1.12];
 for(let i=0;i<N;i++){
  const a=-w+2*w*i/N,b=-w+2*w*(i+1)/N;
  for(let k=0;k<Z.length-1;k++){
   const u=Z[k],v=Z[k+1],p=[[a,y(a,u),u],[a,y(a,v),v],[b,y(b,v),v],[b,y(b,u),u]];
   skin('tile',p,metal,i*.73+k*.43);
   skin('limestone',p.map(([x,y,z])=>[x,y-.103,z]),stone,i*.73+k*.43,true);
  }
  const l=a+.008,r=b-.008,z=1.123;
  block([[l,y(l,z)-.165],[r,y(r,z)-.165],[r,y(r,z)+.020],[l,y(l,z)+.020]],z,z+.154,ash,i);
  if(i%2===0)bar('iron',[a,y(a,.008)+.014,.008],[a,y(a,1.12)+.021,1.12],.022,.041,metal,i);
 }
 for(const [i,x] of [-3.44,-2.05,2.05,3.44].entries()){
  const A=y(x,.18),B=y(x,.977);
  block([[x-.26,2.88],[x+.27,2.88],[x+.318,A-.042],[x-.318,A-.027]],-.014,.145,stone,51+i);
  for(let j=0;j<3;j++){
   const yr=2.97+j*.189,fr=.206+j*.134,W=.402+j*.055;
   block([[x-W/2,yr],[x+W/2,yr],[x+W*.54,yr+.159],[x-W*.54,yr+.159]],.08,fr,ash,87+i*13+j);
  }
  bar('oak',[x,3.45,.42],[x,B-.069,.983],.151,.174,oak,i);
 }
 for(const x of [-w,w])bar('oak',[x,arch(x)-.068,.012],[x,y(x,1.12)-.108,1.127],.151,.176,oak,17+x);
 return {lot:38,face:'north',clearSpan:2*w,coveredDepth:1.277,pierSeats:4,batches:finish()};
}
export function buildStreetWeatherRooms({scene,lots,floorY}){
 const parent=new T.Group();parent.name='Street weather rooms at two weak approaches';
 const [cross,range,weavers]=placements;
 if(lots[2]?.x0!==-89||lots[37]?.z0!==36||lots[22]?.x0!==-91)throw Error('Native street weather room anchors moved');
 const minY=[3.0,2.87,3.0],floorSamples=[];
 for(const [j,p] of placements.entries()){
  const t=new T.Matrix4().makeRotationY(p.yaw).setPosition(...p.anchor);
  for(const u of [-3.47,-1.89,0,1.89,3.47])for(const z of [.62,1.14,1.63]){
   const {x,z:zz}=new T.Vector3(u,0,z).applyMatrix4(t),y=floorY(x,zz);
   if(y===null||y<-.1||y>.25||minY[j]-y<2.61)throw Error('Native floor or pedestrian clearance moved '+[p.id,x,y,zz]);
   floorSamples.push([p.id,x,y,zz]);
  }
 }
 const rooms=[crossRoom({parent,p:cross}),waterRoom({parent,p:range}),crossRoom({parent,p:weavers})];
 const bounds=parent.children.map(o=>new T.Box3().setFromObject(o,true));
 if(bounds.some((o,i)=>o.min.y<minY[i]-.01)||bounds[0].min.x<-90.31||bounds[1].min.z<35.10||bounds[2].min.x<-92.25)throw Error('Weather room enters the protected routes');
 scene.add(parent);
 return {rooms,floorSamples:floorSamples.length,nativeCollisionChanged:false,lowestAddedGeometry:bounds.map(x=>+x.min.y.toFixed(4))};
}
