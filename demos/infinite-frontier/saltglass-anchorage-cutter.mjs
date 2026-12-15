import * as T from 'three';
import {saltglassSeat,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {WATER,hash,groundAtWalk} from './world.mjs';
const anchor=saltglassSeat(273,-483),yaw=SALTGLASS.yaw+.58;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const colours=['#3c2a27','#62493a','#8b6550','#ae8661','#76503c','#d9ccaa','#b8a17a','#59736f','#b48e53'].map(c=>new T.Color(c));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide});
const sailMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
export const saltglassCutter={x:anchor.x,z:anchor.z,length:32,width:8.8};
export function saltglassCutterClear(x,z){
 const a=x-anchor.x,b=z-anchor.z;if(Math.hypot(a,b)>18.1)return true;
 const c=Math.cos(yaw),s=Math.sin(yaw);
 return (a*c-b*s)**2/4.72**2+(a*s+b*c)**2/16.7**2>=1;
}
function batch(material){
 const P=[],C=[],I=[];
 const add=(a,m)=>{P.push(...a.toArray());C.push(...m.toArray());return P.length/3-1;};
 function tri(a,b,c,m){I.push(add(a,m),add(b,m),add(c,m));}
 const quad=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m);};
 function mesh(label){
  const G=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  G.computeVertexNormals();G.computeBoundingSphere();const m=new T.Mesh(G,material);m.name=label;m.castShadow=m.receiveShadow=true;return m;
 }
 return {tri,quad,mesh};
}
export function buildSaltglassAnchorageCutter(){
 const root=new T.Group();root.position.set(anchor.x,WATER,anchor.z);root.rotation.y=yaw;root.name='Saltglass anchored lateen cutter';
 const W=batch(mat),F=batch(sailMat),sections=40,boards=12;
 let hullPlanks=0,clothPanels=0;
 const breadth=z=>Math.max(.08,4.35*Math.max(0,1-(z/16.35)**2)**.74*(1-.16*z/16));
 const sheer=z=>1.55+.98*(Math.abs(z)/16)**2.69+(z>0?.22*(z/16)**3:0);
 for(let j=0;j<sections;j++){
  const z=-16+32*j/sections,n=z+32/sections;
  for(const side of [-1,1])for(let k=0;k<boards;k++){
   const q=k/boards,r=(k+1)/boards;
   const at=(z,t)=>V(side*breadth(z)*(.055+.945*Math.sqrt(t)),sheer(z)-3.7*(1-t),z);
   const c=colours[(k<3?0:k>10?4:2)].clone().lerp(colours[3],.12+.22*hash(k,j,26988)).multiplyScalar(.71+.31*hash(j,k,28341));
   W.quad(at(z,q),at(n,q),at(n,r-.008),at(z,r-.008),c);hullPlanks++;
  }
  for(let k=0;k<17;k++){
   const a=k/17*2-1,b=(k+1)/17*2-1,c=colours[2].clone().lerp(colours[3],.30+.47*hash(k,j,26677));
   const D=(z,t)=>V(breadth(z)*t,sheer(z)-.17+.09*(1-t*t),z);
   W.quad(D(z,a),D(n,a),D(n,b-.014),D(z,b-.014),c);
  }
 }
 const rope=(a,b,r,c,N=8)=>{
  const axis=b.clone().sub(a).normalize(),U=(Math.abs(axis.y)>.85?V(0,0,1):V(0,1,0)).cross(axis).normalize();
  const Q=axis.clone().cross(U),at=(p,k)=>p.clone().addScaledVector(U,r*Math.cos(k*2*Math.PI/N)).addScaledVector(Q,r*Math.sin(k*2*Math.PI/N));
  for(let k=0;k<N;k++)W.quad(at(a,k),at(a,k+1),at(b,k+1),at(b,k),c);
 };
 for(const m of [{z:-3.9,h:18.2,base:-12.6,fore:8.6,fall:7.6},{z:7.9,h:12.7,base:2.1,fore:15.2,fall:5.8}]){
  rope(V(0,1.6,m.z),V(.16,m.h+1.65,m.z-.42),m.h*.019,colours[1],12);
  const P0=V(.29,m.h,m.z-.8),P1=V(.38,m.fall+4.1,m.fore),P2=V(.44,m.fall,m.base);
  rope(P0,P1,.145,colours[2]);rope(V(.42,m.fall+.14,m.base),V(.38,m.fall-.07,m.base+4.0),.155,colours[2]);
  const point=(i,j)=>{
   const u=i/20,v=j/20,d=1-u-v;
   return P0.clone().multiplyScalar(d).addScaledVector(P1,u).addScaledVector(P2,v).add(V(2.9*(Math.max(0,u*v*d)*27)**.63 +
     .14*Math.sin((v+u*.21)*47)*Math.sin(Math.PI*d),0,-.15*Math.sin(Math.PI*u)*v));
  };
  for(let i=0;i<20;i++)for(let j=0;j<20-i;j++){
   const c=colours[(i%6===0&&j%3!==2)?6:5].clone().multiplyScalar(.78+.21*hash(i,j,92779+m.h*10));
   F.tri(point(i,j),point(i+1,j),point(i,j+1),c);clothPanels++;
   if(i+j<19){F.tri(point(i+1,j),point(i+1,j+1),point(i,j+1),c);clothPanels++;}
  }
  for(const side of [-1,1]){
   rope(V(side*2.94,sheer(m.z)+.13,m.z-2.9),V(.16,m.h-.37,m.z-.37),.044,colours[6],5);
   rope(V(side*2.54,sheer(m.z)+.14,m.z+3.5),V(.16,m.h-.37,m.z-.37),.039,colours[6],5);
  }
 }
 for(let j=0;j<22;j++){
  const z=-14.6+j*1.33,n=z+1.33;
  for(const side of [-1,1]){
   const at=(z,y)=>V(side*breadth(z)*.97,sheer(z)+y,z);
   rope(at(z,-.06),at(z,.94),.084,colours[1],6);
   rope(at(z,.91),at(n,.91),.073,colours[2],6);
  }
 }
 rope(V(0,-.36,15.92),V(.16,-.89,20.9),.049,colours[8],6);
 const hull=W.mesh('Hand-laid clinker hull and drawing spars'),canvas=F.mesh('Two curved stitched lateen sails');
 root.add(hull,canvas);
 return {root,receipt:{hullPlanks,clothPanels,sails:2,waterDepth:WATER-groundAtWalk(anchor.x,anchor.z)},
  tick(t){root.position.y=WATER+.095*Math.sin(t*.63);root.rotation.x=.019*Math.cos(t*.77);root.rotation.z=.024*Math.sin(t*.72);},
  dispose(){hull.geometry.dispose();canvas.geometry.dispose();}};
}
