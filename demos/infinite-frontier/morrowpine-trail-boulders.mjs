import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {morrowSeat,morrowTrail,morrowLocal} from './morrowpine-basin-field.mjs';
import {WALK_CANOPY} from './morrowpine-walk-canopy-field.mjs';
const R=(a,b)=>hash(a,b,59232);
const veins=[[-2256,11,1.73],[-2237,20,1.98],[-2172,18,2.81],[-2159,18,2.19],
 [-2145,23,2.33],[-2104,22,3.6],[-2094,30,2.0],[-2055,29,1.6],[-2028,15,2.95],[-1940,20,3.15]];
const basePoint=morrowSeat(-2110,morrowTrail(-2110));
export function morrowTrailRockNear(x,z){return Math.hypot(x-basePoint.x,z-basePoint.z)<480;}
export function trailRockSeats(sample=groundAtWalk){
 const out=[];
 for(const [i,[s,side,size]] of veins.entries()){
  const count=i%3===1?2:3;
  for(let k=0;k<count;k++){
   const shift=k?((k%2?1:-1)*(1.8+.42*k)*size):0,q=morrowSeat(s+shift,morrowTrail(s+shift)+side+(k?1.9*k:0)),
    scale=size*(k?.39+.21*R(i,k+8):1),y=sample(q.x,q.z);
   if(y<8.1||Math.abs(morrowLocal(q.x,q.z).v-morrowTrail(s+shift))<=scale+4||
    WALK_CANOPY.some(v=>Math.hypot(v.x-q.x,v.z-q.z)<scale+.85))continue;
   out.push({...q,y,scale,id:i*13+k,tall:scale*(.38+.37*R(i,15+k)),yaw:.76+.44*(R(i,27)-.5)});
  }
 }
 return out;
}
export function buildMorrowTrailRocks(){
 const root=new T.Group();root.position.set(basePoint.x,0,basePoint.z);root.name='Morrowpine · layered trail granite';
 const P=[],C=[],F=[];
 const points=trailRockSeats();
 const basalts=['#555b54','#393f42','#6a7167','#86877a'].map(v=>new T.Color(v));
 for(const p of points){
  const n=12,rings=6,seat=P.length/3,rx=p.scale,rz=(.54+.31*R(p.id,20))*p.scale;
  for(let j=0;j<rings;j++)for(let i=0;i<n;i++){
   const phase=i/n*Math.PI*2,a=phase+p.yaw,level=[-.24,.0,.21,.43,.73,.92][j],spread=[.59,.91,1.,.95,.64,.28][j],
    profile=spread*(.86+.13*R(p.id,i+8)+.16*Math.sin(3*phase+p.id)),
    x=(rx*Math.cos(phase)*Math.cos(p.yaw)-rz*Math.sin(phase)*Math.sin(p.yaw))*profile,
    z=(rx*Math.cos(phase)*Math.sin(p.yaw)+rz*Math.sin(phase)*Math.cos(p.yaw))*profile,
    y=p.y+p.tall*level+.19*x-.075*z+p.tall*.051*Math.sin(2*phase+p.id)*Math.min(1,j);
   P.push(p.x-basePoint.x+x,y,p.z-basePoint.z+z);
   const ink=basalts[(j+Math.floor(R(p.id,i+19)*2))%4].clone().multiplyScalar(.74+.35*R(p.id,i+j*13));
   if(j>2)ink.lerp(basalts[2],.23+.18*Math.sin(a));
   C.push(...ink.toArray());
   if(j){const a=seat+j*n+i,c=seat+j*n+(i+1)%n;F.push(a-n,c-n,a,a,c-n,c);}
   if(j===rings-1&&i>1)F.push(seat+j*n,seat+j*n+i,seat+j*n+i-1);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 g.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide});
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 graniteLocal;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n graniteLocal=position;');
  sh.fragmentShader='varying vec3 graniteLocal;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=graniteLocal;
   float x=dot(p,vec3(-.19,1.,.075))*18.;
   float grain=sin(p.x*9.15+p.z*6.42+sin(p.y*9.1+p.z*.6)*1.24);
   float aa=1.-smoothstep(.23,1.72,fwidth(x));
   float grainAA=1.-smoothstep(.15,1.4,fwidth(grain));
   float seam=smoothstep(.89,1.,sin(x+.21*grain))*(.45+.55*aa);
   float lichen=smoothstep(.72,1.19,sin(p.x*.93+p.y*.4)*cos(p.z*.74-p.y*.56)+.31*sin(p.x*3.78+p.z*2.1));
   diffuseColor.rgb*=.84+.18*grainAA*grain+.30*seam;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.195,.214,.109),lichen*.49);
  `);
 };
 const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{count:points.length,faces:F.length/3},allows(s,x,z){
  for(const p of points){
   if(s.y>p.y+p.tall+.24||Math.abs(x-p.x)>p.scale+1.3||Math.abs(z-p.z)>p.scale+1.3)continue;
   const dx=x-p.x,dz=z-p.z,c=Math.cos(p.yaw),q=Math.sin(p.yaw),
    u=(dx*c+dz*q)/(p.scale*.89),v=(dz*c-dx*q)/(p.scale*(.54+.31*R(p.id,20))*.89);
   if(u*u+v*v<1)return false;
  }
  return true;
 },dispose(){g.dispose();mat.dispose();}};
}
