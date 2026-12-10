import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
const C=k=>new T.Color(k);
const R=i=>{const u=Math.sin(i*81.079+15.123)*49403.967;return u-Math.floor(u);};

export function buildCivicBoardShelter({d,t,w,name}){
 const broad=name==='Trophies';
 if(!broad&&name!=='Contracts')throw Error('Unmeasured plaza stand shelter');
 const gap=broad?.091:.069,wide=w*.5+.075,inner=broad?.435:.361,outer=broad?.385:.352;
 const side=broad?3.383:3.371,main=broad?3.684:3.836;
 const z0=-.190;
 const truss=C(broad?'#675946':'#6c604a'),ash=C('#949178'),iron=C('#6b7266'),steel=C(broad?'#646d63':'#6b7168'),woods=C('#51493c');
 const ridge=u=>main-(broad?.091:.060)*(Math.abs(u)/wide)**1.6+(broad?.025:0)*Math.cos(u*.77);
 const profile=(u,z)=>{
  const f=z>=z0?Math.abs(z-z0)/(outer-z0):Math.abs(z-z0)/(z0+inner);
  const q=Math.max(0,1-f);
  return side+(ridge(u)-side)*(broad?q:.68*q+.32*q*q);
 };
 const bounds={loY:Infinity,hiY:-Infinity,depth:0};
 const add=(m,g,col)=>{
  g.computeBoundingBox();const b=g.boundingBox;
  bounds.loY=Math.min(bounds.loY,b.min.y);bounds.hiY=Math.max(bounds.hiY,b.max.y);bounds.depth=Math.max(bounds.depth,Math.abs(b.min.z),Math.abs(b.max.z));
  if(b.min.y<3.119||b.max.y>3.945||b.min.x<-w*.5-.148||b.max.x>w*.5+.148||b.min.z<-.604||b.max.z>.494)
   throw Error('Civic stand art leaves protected readable envelope '+name+' '+JSON.stringify([b.min.toArray(),b.max.toArray()]));
  d.add(m,g,col,t,.023);
 };
 const box=(kind,x,y,z,w,h,k,c)=>add(kind,new T.BoxGeometry(w,h,k).translate(x,y,z),c);
 const plane=(m,p,indices,c)=>add(m,surf(p.flat(),indices),c);
 // Continuous fitted boards at the bottom of the folded roof. The
 // existing front face is untinted and untouched below its top beam.
 box('oak',0,3.212,.011,w+.090,.137,.251,truss);
 for(const s of [-1,1]){
  const z=s<0?-inner:outer;
  box('oak',0,side-.034,z-s*.019,w+.149,.107,.106,truss.clone().lerp(woods,.31));
 }
 const segments=Math.ceil(w/(broad?.421:.33));
 let slates=0,rafters=0;
 for(let i=0;i<segments;i++){
  const lo=(i/segments-.5)*wide*2,hi=((i+1)/segments-.5)*wide*2-.011,k=i*179+segments*311;
  for(const s of [-1,1]){
   const limit=s<0?-inner:outer;
   for(let j=0;j<(broad?3:4);j++){
    const n=broad?3:4,a=z0+(limit-z0)*j/n,b=z0+(limit-z0)*(j+1)/n;
    const y=(u,z)=>profile(u,z);
    const color=steel.clone().lerp(ash,(j/(n-1))*.14+.13*R(k+j*79+s)).multiplyScalar(.84+.30*R(k+j*11+s));
    plane('tile',[[lo,y(lo,a)+.015,a],[hi,y(hi,a)+.015,a],[lo,y(lo,b)+.007,b],[hi,y(hi,b)+.013,b]],
     s<0?[0,1,2,1,3,2]:[0,2,1,1,2,3],color);
    slates++;
   }
  }
  box('iron',(lo+hi)*.5,ridge((lo+hi)*.5)+.031,z0,hi-lo+.002,.061,.09,iron.clone().multiplyScalar(.87+.18*R(k+31)));
  if(i%3===0)for(const s of [-1,1]){
   const x=(lo+hi)*.5,z=s<0?-inner:outer;
   const v0=[x,ridge(x)-.068,z0],v1=[x,side-.072,z];
   const a=new T.Vector3(...v0),b=new T.Vector3(...v1),path=b.clone().sub(a);
   const g=new T.BoxGeometry(.075,path.length()+.028,.072).applyQuaternion(
    new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),path.normalize())).translate(...a.lerp(b,.5).toArray());
   add('oak',g,truss.clone().multiplyScalar(.89+.20*R(k+83+s)));rafters++;
  }
 }
 for(const x of [-wide+.028,wide-.028]){
  const face=[[-inner,side-.063],[outer,side-.063],[z0,ridge(x)-gap]];
  const sideG=prism(face,-.030,.034).rotateY(-Math.PI*.5).translate(x,0,0);
  add('oak',sideG,truss.clone().multiplyScalar(.88));
 }
 return {name,variant:broad?'broad shallow slate saddle':'high folded canopy',slates,rafters,bounds,sourceFaceKept:true,originalLabelsKept:true};
}
