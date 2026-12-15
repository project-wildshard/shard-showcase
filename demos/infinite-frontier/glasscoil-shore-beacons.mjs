import {finishArcMasonry} from './arc-worked-stone.mjs';
import * as T from 'three';
import {glassCoilSeat,GLASSCOIL} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const U=-550,V=169,seed=920689,site=glassCoilSeat(U,V),M=Math.PI*2;
const colors=['#3e5351','#536058','#6f7768','#937d53','#caa56a','#789b95'].map(x=>new T.Color(x));
const H=(u,v)=>{const p=glassCoilSeat(U+u,V+v);return groundAtWalk(p.x,p.z);};
export const glassShoreNear=(x,z)=>Math.hypot(x-site.x,z-site.z)<840;
export function buildGlassShoreBeacons(){
 const root=new T.Group();root.name='Glasscoil south shelf · basalt beacons and copper drift marks';
 root.position.set(site.x,0,site.z);root.rotation.y=GLASSCOIL.yaw;
 const P=[],C=[],I=[];let marks=0;
 function face(a,b,c,d,ink){
  const u=P.length/3;for(const p of [a,b,c,d]){P.push(...p);C.push(...ink.toArray());}
  I.push(u,u+1,u+2,u,u+2,u+3);
 }
 const paint=(a,b,i)=>colors[i].clone().multiplyScalar(.79+.31*hash(a,b,seed));
 for(let j=0;j<8;j++)for(const side of [-1,1]){
  const u=side*(15.4+2.2*hash(j,side,seed+1)),v=-22+j*10.9,ground=H(u,v)-.12;
  const tall=1.4+hash(j,side,seed+2)*2.1,r=1.06+.53*hash(j,side,seed+3);
  const sit=(a,h,w)=>[u+Math.cos(a)*r*w,ground+tall*h,v+Math.sin(a)*r*.84*w+side*.18*h];
  for(let k=0;k<9;k++){
   const a=k*M/9,b=(k+1)*M/9;
   for(const [i,ys] of [[0,[0,.23,1.0,.92]],[1,[.23,.81,.92,.67]],[2,[.81,.92,.67,.62]],[3,[.92,1.03,.62,.36]]]){
    const [y,z,f,g]=ys;face(sit(a,y,f),sit(b,y,f),sit(b,z,g),sit(a,z,g),paint(j+k,side,i===2?3:i===3?4:1));
   }
   face(sit(a,1.03,.36),sit(b,1.03,.36),sit(b,1.06,.015),sit(a,1.06,.015),paint(j,k,3));
  }
  marks++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const material=finishArcMasonry(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86,metalness:.14}),{patina:.51,weather:1.2});
 const mesh=new T.Mesh(g,material);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{shoreBeacons:marks,clearLane:27.5},dispose(){g.dispose();material.dispose();}};
}
