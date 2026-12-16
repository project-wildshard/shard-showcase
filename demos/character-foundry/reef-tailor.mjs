import * as T from 'three';
import {finish} from './garment-finish.mjs';

export const REEF_TAILORED=Object.freeze(['body','shoulders','gloves']);
const shellColors=[0x8aada6,0x9bb8af,0xacc3b8,0x739791].map(c=>new T.Color(c));
let shellTile;
function scaleTile(){
 if(shellTile)return shellTile;
 const p=[],f=[],q=14,r=12;
 for(let j=0;j<=r;j++)for(let i=0;i<=q;i++){
  const u=2*i/q-1,v=j/r,w=.66+.33*Math.sin(Math.PI*v)**.83;
  const y=-.54+v-.13*(1-u*u)*(1-v)**2;
  const ridge=.19*Math.max(0,1-u*u)*Math.sin(Math.PI*v)**.76;
  const grain=.016*Math.cos(10*u+3*v)*Math.sin(v*Math.PI);
  p.push(u*.5*w,y,ridge+grain+.024*v);
 }
 for(let j=0;j<r;j++)for(let i=0;i<q;i++){const a=j*(q+1)+i,b=a+q+1;f.push(a,a+1,b,b,a+1,b+1);}
 shellTile=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(f);
 shellTile.computeVertexNormals();return shellTile;
}
function tileField(parent,shape,cols,rows,w,h,offset){
 const m=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.51,metalness:.12,clearcoat:.24,clearcoatRoughness:.57,
  side:T.DoubleSide,iridescence:.16,iridescenceIOR:1.37,iridescenceThicknessRange:[122,246]});
 const padded=new T.InstancedMesh(scaleTile(),m,cols*rows),tmp=new T.Object3D();
 const q=new T.Vector3(),x=new T.Vector3(),y=new T.Vector3(),z=new T.Vector3(),basis=new T.Matrix4();
 let index=0;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const u=(i+.27+(j%2?.43:0))/cols,v=(j+.48)/rows;
  q.fromArray(shape(u,v));x.fromArray(shape(u+.003,v)).sub(q).normalize();y.fromArray(shape(u,v+.003)).sub(q).normalize();z.crossVectors(x,y).normalize();
  if(z.z<0)z.negate();x.crossVectors(y,z).normalize();basis.makeBasis(x,y,z);
  tmp.position.copy(q).addScaledVector(z,offset);
  tmp.quaternion.setFromRotationMatrix(basis);
  const tint=(i*19+j*13)%shellColors.length,variation=.94+.10*Math.sin(i*9.21+j*4.19);
  tmp.scale.set(w*variation,h*(1+.08*Math.sin(j*7+i*10)),w*.72);tmp.updateMatrix();padded.setMatrixAt(index,tmp.matrix);padded.setColorAt(index++,shellColors[tint]);
 }
 padded.computeBoundingSphere();padded.castShadow=true;parent.add(padded);return padded;
}
export function fitReefCoast(slot,rig,draw){
 const {spine,b,L,trunk,arms}=rig,{loft,row,fit,surface,strip,ball,material}=draw;
 const cotton=finish(0x304e51,'linen'),moss=finish(0x3c6b62,'hide'),nacre=finish(0xacc8c4,'pearl'),copper=material(0xb69d76,.56,.24),dark=material(0x294247,.88);
 const rowOf=(fn,v)=>Array.from({length:23},(_,i)=>fn(i/22,v));
 if(slot==='body'){
  loft(spine,cotton,fit(trunk.slice(0,-1),.017,.019));
  const chest=(u,v)=>{
   const q=2*u-1,a=q*1.59,r=b.waist+.037+.042*Math.sin(v*Math.PI*.68);
   const fold=.005*Math.cos(17*a+4*v)*Math.sin(Math.PI*v);
   return [(r+fold)*Math.sin(a),(-.059+.394*v-.041*q*q*v-.026*(1-q*q)*v**3)*L,.018+(.143+fold)*Math.cos(a)];
  };
  surface(spine,moss,chest,54,24);
  tileField(spine,(u,v)=>chest(.055+.89*u,.14+.76*v),10,9,.037,.036,.014);
  for(const v of [.085,.965])strip(spine,copper,rowOf(chest,v),.0026);
  const cowl=(u,v)=>{
   const a=(u-.5)*2*Math.PI,c=Math.cos(a),out=.067+.051*v;
   return [out*Math.sin(a),(.371-.077*v-.043*Math.max(0,c))*L,.006+(.050+.067*v)*c];
  };
  surface(spine,cotton,cowl,46,18);strip(spine,moss,rowOf(cowl,.16),.0029);
  loft(spine,moss,[row(-.059*L,b.hip+.024,.122),row(-.025*L,b.hip+.027,.132),row(.019*L,b.waist+.046,.124)]);
  const gem=ball(spine,nacre,0,-.005*L,.138,.025,.018,.009);
  gem.rotation.z=.08;
  strip(spine,copper,[[-.024,-.006*L,.141],[-.013,-.019*L,.145],[.011,-.020*L,.145],[.024,-.006*L,.141]],.0028);
 }else if(slot==='shoulders'){
  for(const a of arms){
   const s=a.s;
   for(let k=0;k<3;k++){
    const shell=(u,v)=>{
     const q=2*u-1,t=q*(1.81-.15*k),taper=Math.sin(Math.PI*v);
     const radius=b.arm*(1.28+.53*taper-.084*k), fan=.0069*Math.cos(q*12.8-.42*k)*taper;
     const wing=.031*Math.max(0,s*q)**1.75*Math.sin(v*Math.PI);
     return [s*(.016+.030*v)+(radius+fan)*Math.sin(t),(.105-.131*v-.038*k-.030*q*q+wing)*L,.007+(.082+k*.003+fan)*Math.cos(t)];
    };
    surface(a.arm,k===2?moss:nacre,shell,41,22);
    strip(a.arm,k===1?dark:copper,rowOf(shell,.91),.0023);
    for(const u of [.15,.36,.59,.81]){
     const carve=(v)=>{const [x,y,z]=shell(u,v);return [x,y,z+.002];};
     strip(a.arm,k===2?dark:nacre,Array.from({length:19},(_,j)=>carve(j/18)),.00115);
    }
   }
   const lower=(u,v)=>{
    const q=(2*u-1)*1.15;
    return [a.s*.028+(b.arm*1.12+.011*v)*Math.sin(q),(-.063-.077*v-.013*q*q)*L,.058*Math.cos(q)+.012*v];
   };
   surface(a.arm,cotton,lower,29,14);strip(a.arm,moss,rowOf(lower,.92),.0024);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,moss,fit(a.forearm.slice(0,-1),.016,.017));
   const shell=(u,v)=>{
    const q=2*u-1,t=q*1.48,r=b.arm*.62+.035*v,fl=.0047*Math.cos(q*13.)*Math.sin(Math.PI*v);
    return [(r+fl)*Math.sin(t),(-.235+.172*v+.030*v*(1-q*q))*L,.013+(.044+.027*v+fl)*Math.cos(t)];
   };
   surface(a.fore,nacre,shell,37,22);
   tileField(a.fore,(u,v)=>shell(.11+.78*u,.16+.67*v),4,4,.027,.028,.011);
   for(const v of [.08,.928])strip(a.fore,copper,rowOf(shell,v),.0028);
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.031-.009*v),(-.042-.043*v+.008*a.s*q)*L,.023+.006*(1-q*q)];
   };
   surface(a.hand,moss,hand,23,13);strip(a.hand,copper,rowOf(hand,.82),.0017);
  }
 }
}
