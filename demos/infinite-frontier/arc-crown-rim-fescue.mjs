import * as T from 'three';
import {crownTrailAt,crownTrailLength,nearestCrownTrail} from './arc-crown-rim-trail.mjs';
import {groundAtWalk,hash} from './world.mjs';
const M=Math.PI*2,base=crownTrailAt(0),seed=181866;
const inks=['#343e2e','#566045','#7c7b54','#877d56','#a59464','#aa9067'].map(c=>new T.Color(c));
const H=(n,k)=>hash(n,k,seed);
export const crownFescueNear=(x,z)=>nearestCrownTrail(x,z).distance<595;
export function surveyCrownFescue(){
 const sites=[];
 const batchCount=8;let lower=0;
 for(let i=0;i<batchCount;i++){
  const out=[],lo=i*crownTrailLength/batchCount,L=crownTrailLength/batchCount;
  for(let j=0;j<530;j++){
   const n=530*i+j,at=lo+H(n,1)*L,p=crownTrailAt(at),sign=j%2?1:-1;
   const width=2.30+86*H(n,2)**3.1;
   const off=sign*width,x=p.x+p.uz*off,z=p.z-p.ux*off;
   const cl=.43+.24*Math.sin(.113*at-sign*.58)+.20*Math.cos(.19*at+.231*width)+.13*Math.cos(.36*width);
   if(H(n,5)>cl||nearestCrownTrail(x,z).distance<2.31)continue;
   const y=groundAtWalk(x,z),rich=.36+.84*H(n,8);
   const gradient=Math.hypot(groundAtWalk(x+1,z)-y,groundAtWalk(x,z+1)-y);
   if(gradient>.55)continue;
   if(width<9)lower++;
   out.push({n,x,y,z,at,rich});
  }
  sites.push({lo,L,out});
 }
 return {sites,nearTrail:lower};
}
export function buildCrownFescue(){
 const {sites,nearTrail}=surveyCrownFescue(),root=new T.Group(),time={value:0},geometries=[];
 root.position.set(base.x,0,base.z);root.name='Crown fescue, feathered slope breaks';
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96});
 mat.onBeforeCompile=s=>{
  s.uniforms.crownBreeze=time;s.vertexShader='attribute float flex; uniform float crownBreeze;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float a=.21*sin(crownBreeze*1.67+position.x*.06+position.z*.071)+.07*sin(crownBreeze*2.97+position.z*.27);
   transformed.x+=a*flex; transformed.z+=.37*a*flex; transformed.y-=.13*abs(a)*flex;`);
 };
 let plants=0,leaves=0;
 for(const {lo,L,out} of sites){
  const p=[],c=[],v=[],i=[];
  const vertex=(x,y,z,color,flex)=>{const n=p.length/3;p.push(x-base.x,y,z-base.z);c.push(...color.toArray());v.push(flex);return n;};
  for(const {n,x,y,z,rich} of out){
   for(let j=0;j<7;j++){
    const a=M*H(n,j+21),co=Math.cos(a),si=Math.sin(a),tip=.42+.68*H(n,j+71),len=tip*rich;
    const w0=.016+.027*H(n,j+61),grow=rich*(.22+.31*H(n,j+31)),edge=inks[(n+j)%4+1];
    const ox=x+.20*co*H(n,j+91),oz=z+.20*si*H(n,j+91),k=p.length/3;
    for(let q=0;q<=4;q++){
     const t=q/4,bend=grow*t*(.18+.82*t),h=y-.055+len*(1.42*t-.52*t*t);
     const px=ox+bend*co+.19*rich*t*t,pz=oz+bend*si;
     const ink=inks[0].clone().lerp(edge,Math.sqrt(t)).multiplyScalar(.80+.29*H(n,j+41));
     const blade=w0*(.82+.40*Math.sin(Math.PI*t))*(1-.97*t);
     vertex(px-blade*si,h,pz+blade*co,ink,len*t*t);
     vertex(px+blade*si,h+.006,pz-blade*co,ink,len*t*t);
     if(q){const f=k+(q-1)*2;i.push(f,f+1,f+3,f,f+3,f+2);}
    }leaves++;
   }plants++;
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
   .setAttribute('color',new T.Float32BufferAttribute(c,3)).setAttribute('flex',new T.Float32BufferAttribute(v,1)).setIndex(i);
  geo.computeVertexNormals();geo.computeBoundingSphere();geo.boundingSphere.radius+=.6;
  const mesh=new T.Mesh(geo,mat);mesh.receiveShadow=true;root.add(mesh);geometries.push({geo,mesh,lo,L});
 }
 return {root,receipt:{fescuePlants:plants,fescueLeaves:leaves,fescueMargins:nearTrail},
  tick(t,x,z){time.value=t;const p=nearestCrownTrail(x,z);for(const b of geometries)b.mesh.visible=p.distance<370&&p.metre>=b.lo-320&&p.metre<=b.lo+b.L+320;},
  dispose(){for(const b of geometries)b.geo.dispose();mat.dispose();}};
}
