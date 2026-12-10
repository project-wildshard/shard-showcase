import * as T from 'three';
import {cutRenderCorner} from './park-lane-massing.mjs';

const C=x=>new T.Color(x);
const R=i=>{const q=Math.sin(i*91.27+9.17)*43537.44;return q-Math.floor(q);};

export function mainStreetCorner(id,l){
 if(![2,4].includes(id)||l.h!==(id===2?9:7)||l.x0!==(id===2?-72:-89)||l.z0!==6)throw Error('Unexpected Main Street corner footprint');
 const x=l.x0+(id===2?.4:.36),z=l.z0+(id===2?.4:.36);
 // The market's shallow street-side cut leaves both existing north
 // window frames intact and takes more mass from its wider west return.
 const draft=y=>(id===2?.242:.590)+(id===2?.005:.042)*y, west=id===2?-.106:0, Zscale=id===2?.31:1;
 const signed=(px,y,pz)=>px-x+(pz-z)*Zscale-draft(y);
 const point=(u,y,off=0)=>{
  const a=x+west,b=x+draft(y),t=T.MathUtils.lerp(a,b,u);
  return [t-off,y,z+(draft(y)-(t-x))/Zscale-off];
 };
 return {id,x,z,h:l.h,west,draft,Zscale,signed,point};
}

// Cut only the native visual shell, after both earlier side replacements.
// Nothing touches the source asset, sign planes, roof donors or floor meshes.
export function clipArmsNativeCorner({base,tag,shape}){
 let nativeMeshes=0;
 const target=new Set([24,408,720,600,504]);
 base.traverse(o=>{
  if(!o.isMesh||!o.visible||tag(o,base)!==2||!target.has(o.geometry.attributes.position.count))return;
  if(o.geometry.attributes.position.count===24&&!/lime$/i.test(o.material?.name??''))return;
  const world=o.geometry.clone().applyMatrix4(o.matrixWorld);
  const clipped=cutRenderCorner(world,shape.signed);
  if(clipped===world){world.dispose();return;}
  if(!clipped)throw Error('Unexpected full removal at Main Street corner');
  o.geometry=clipped.applyMatrix4(o.matrixWorld.clone().invert());
  nativeMeshes++;
 });
 if(nativeMeshes<1)throw Error('Main Street stock wall did not meet corner cut');
 return nativeMeshes;
}

export function closeMainStreetCorner({d,shape,surf,floorY}){
 const {point,h,id,x,z,draft}=shape,join=id===4;
 const palette=join?{base:'#897c66',lip:'#a7997d',lime:'#ad9b7f',mortar:'#6e6556',timber:'#5f4c3b',glass:'#4c5a51'}
 :{base:'#86877a',lip:'#a4a58e',lime:'#a19b86',mortar:'#666a60',timber:'#514f45',glass:'#485951'};
 const tone=(k,i,a=.15)=>C(palette[k]).multiplyScalar(1+a*(R(i+id*19)-.5));
 const foot=join?2.56:3.06,low=join?4.04:4.48,high=join?5.85:6.48;
 const p=(u,y,n)=>point(u,y,n);
 const q=(m,a,b,c,e,col)=>d.add(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3,0,2,1,0,3,2]),col,null,.016);
 const face=(m,u,v,a,b,n,col)=>q(m,p(u,a,n),p(v,a,n),p(v,b,n),p(u,b,n),col);
 const beam=(m,a,b,w,t,c)=>d.bar(m,a,b,w,t,c);
 let stoneCourses=0;
 for(let a=-.11,i=0;a<foot-.003;i++){
  const b=Math.min(foot,a+.256+.118*R(i*13));
  face('limestone',-.005,1.005,a,b,-.002,tone('mortar',i,.05));
  const d0=.38+.23*R(i*19);
  for(const [j,[u,v]] of [[.006,d0-.011],[d0+.011,.994]].entries()){
   const lift=.028+.026*R(i*31+j*9);
   const a0=a+.012,b0=b-.012;
   const A=p(u,a0,-.005),B=p(v,a0,-.005),D=p(u,b0,-.005),E=p(v,b0,-.005);
   const c0=p(u+.017,a0+.012,lift),c1=p(v-.017,a0+.009,lift),c2=p(v-.019,b0-.008,lift),c3=p(u+.023,b0-.012,lift);
   const tint=tone('base',i*25+j*37,.24);
   q('limestone',c0,c1,c2,c3,tint);
   q('limestone',A,B,c1,c0,tint);q('limestone',B,E,c2,c1,tint);
   q('limestone',E,D,c3,c2,tint);q('limestone',D,A,c0,c3,tint);
  }
  stoneCourses++;a=b;
 }
 const L=.25,U=.74,depth=-.192;
 face('plaster',0,1,foot,low,0,tone('lime',14,.07));
 face('plaster',0,L,low,high,0,tone('lime',41,.06));
 face('plaster',U,1,low,high,0,tone('lime',56,.06));
 face('plaster',0,1,high,h,0,tone('lime',60,.07));
 face('glass',L+.028,U-.028,low+.019,high-.028,depth,tone('glass',17));
 for(const u of [L,U])q('limestone',p(u,low,0),p(u,high,0),p(u,high,depth),p(u,low,depth),tone('base',61+u));
 for(const y of [low,high])q('limestone',p(L,y,0),p(U,y,0),p(U,y,depth),p(L,y,depth),tone('base',129+y));
 for(const y of [foot-.073,low-.013,high+.013]){
  const over=y<foot?.011:.026;const a=y<foot?.014:L-.07,b=y<foot?.986:U+.07;
  beam('limestone',p(a,y,over),p(b,y,over),y<foot?.143:.108,.134,tone('lip',51+y));
 }
 beam('oak',p(.49,low+.065,depth+.02),p(.49,high-.05,depth+.02),.064,.057,tone('timber',57));
 for(const t0 of [.35,.68]){
  const y=T.MathUtils.lerp(low,high,t0);
  beam('oak',p(L+.021,y,depth+.021),p(U-.026,y,depth+.021),.057,.061,tone('timber',64+t0));
 }
 // Shade the upper recessed work light under a closed soffit without
 // changing the host eave or creating a floating wall cap.
 const A=p(0,h-.019,0),B=p(1,h-.019,0),F=[x+shape.west,h-.019,z];
 d.add('oak',surf([...A,...B,...F],[0,1,2,0,2,1]),tone('timber',77),null,.018);
 const ground=[];
 for(const [dx,dz] of [[-.16,-.13],[-.35,-.13],[-.13,-.31]]){
  const px=x+dx,pz=z+dz,y=floorY(px,pz);
  if(y===null)throw Error('Lost original support at Main Street corner');
  ground.push([px,y,pz]);
 }
 return {lot:id,corner:'north-west',stoneCourses,cutAtFoot:draft(0),cutAtEave:draft(h),westReachAtEave:(draft(h)-shape.west)/shape.Zscale,worklight:[low,high,depth],ground,visualOnly:true,doorAndRoofKept:true};
}
