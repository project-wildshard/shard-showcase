import {softenRockNormals} from './frontier-rock-normals.mjs';
import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const rocks=['#424647','#535150','#56595a','#363d40','#635952'].map(C);
const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86});
mat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 cinderArchMesh;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n cinderArchMesh=position;');
 s.fragmentShader='varying vec3 cinderArchMesh;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 q=cinderArchMesh;
   float plates=sin(q.y*1.64+q.x*.23+sin(q.z*.49)*.91);
   float pores=sin(q.x*16.11-q.z*3.9+q.y*6.47)*sin(q.z*7.61+q.y*2.12);
   float detailLimit=1.-smoothstep(.03,.38,length(dFdx(q))+length(dFdy(q)));
   diffuseColor.rgb*=.88+.17*plates+.09*detailLimit*pores;
 `);
};
mat.customProgramCacheKey=()=>'basalt-arch-patina-1';
export function cinderArchSite(trail){
 const e=cliffPathSeat(trail,415),n=cliffPathSeat(trail,420),v=Math.atan2(n.x-e.x,n.z-e.z);
 return {...e,yaw:v,width:24.6,rise:16.8,depth:4.15};
}
export function buildCinderFaultArch(trail,smooth=true){
 const a=cinderArchSite(trail),root=new T.Group();root.name='Natural basalt span beside the Cinder fault';root.rotation.y=a.yaw;root.position.set(a.x,0,a.z);
 const coords=(x,z)=>({x:a.x+x*Math.cos(a.yaw)+z*Math.sin(a.yaw),z:a.z-x*Math.sin(a.yaw)+z*Math.cos(a.yaw)});
 const ground=(x,z)=>{const p=coords(x,z);return groundAtWalk(p.x,p.z);};
 const p=[],RGB=[],N=[],I=[];
 function tri(A,B,D,tone){
  const n=B.clone().sub(A).cross(D.clone().sub(A)).normalize(),j=p.length/3;
  for(const q of [A,B,D]){p.push(...q.toArray());RGB.push(...tone.toArray());N.push(...n.toArray());}
  I.push(j,j+1,j+2);
 }
 const row=[],M=48,L=13,lower=[ground(-12.3,0)-.4,ground(12.3,0)-.4];
 const crown=Math.max(...lower,a.y+2)+a.rise;
 for(let j=0;j<=M;j++){
  const q=j/M*Math.PI,r=j/M;const X=-a.width/2*Math.cos(q),Y=lower[0]*(1-r)+lower[1]*r;
  const slope=Math.sin(q)**.68,base=V(X,Y+slope*(crown-Y),.72*Math.sin(q*3.2+.17));
  const localOut=V(-Math.cos(q),.89*Math.sin(q),0).normalize(),rr=[];
  for(let i=0;i<L;i++){
   const phi=tau*i/L,co=Math.cos(phi),si=Math.sin(phi),warp=.78+.30*hash(i,j>>2,884841)+.13*Math.sin(i*5.1+j*.63);
   rr.push(base.clone().addScaledVector(localOut,co*warp*(1.83+1.62*(1-slope))).add(V(0,.095*Math.sin(j*.73+i*.58),si*warp*a.depth)));
  }
  row.push(rr);
 }
 for(let j=1;j<row.length;j++)for(let i=0;i<L;i++){
  const k=(i+1)%L,col=rocks[(i+j/5|0)%rocks.length].clone().multiplyScalar(.77+.38*hash(i,j,765129));
  tri(row[j-1][i],row[j-1][k],row[j][k],col);tri(row[j-1][i],row[j][k],row[j][i],col);
 }
 // The shoulders are keyed to actual terrain with split tors at each foot.
 for(const [idx,sign] of [-1,1].entries())for(let j=0;j<4;j++){
  const x=sign*(10.7+j*1.22),z=2.98*Math.sin(j*3.6+sign),y=ground(x,z)-.4,H=4.3+6.6*hash(j,idx,99183),w=1.4+1.1*hash(j,idx,99186);
  const n=7;
  for(let i=0;i<n;i++){
   const U=i*tau/n,V0=(i+1)*tau/n,c=rocks[(j+i)%rocks.length].clone().multiplyScalar(.86+.21*hash(j,i,123849));
   const K=(q,v,r)=>V(x+Math.cos(q)*r+sign*.41*v,y+v*H,z+Math.sin(q)*r);
   tri(K(U,0,w),K(V0,0,w),K(V0,1,w*.68),c);tri(K(U,0,w),K(V0,1,w*.68),K(U,1,w*.68),c);
   tri(V(x+sign*.41,y+H,z),K(U,1,w*.68),K(V0,1,w*.68),c);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3))
  .setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(I);
 if(smooth)softenRockNormals(g);
 g.computeBoundingSphere();
 const arch=new T.Mesh(g,mat);arch.castShadow=arch.receiveShadow=true;root.add(arch);
 const patches=[coords(-12.30,0),coords(12.30,0)];
 return {root,status:{openingWidth:a.width-5.1,peakY:crown,terrainFeet:lower,x:a.x,z:a.z},clear(old,x,z){
  return !patches.some(q=>Math.hypot(x-q.x,z-q.z)<2.75&&Math.hypot(x-q.x,z-q.z)<Math.hypot(old.x-q.x,old.z-q.z));
 },dispose(){g.dispose();}};
}
