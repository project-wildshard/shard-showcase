import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const finish='#86624b';
const pelt=new T.MeshStandardMaterial({color:'#a37552',roughness:.92,side:T.DoubleSide});
const trim=new T.MeshStandardMaterial({color:'#dbc097',roughness:.88,side:T.DoubleSide});
const metal=new T.MeshStandardMaterial({color:'#a68348',metalness:.58,roughness:.42});
const lens=new T.MeshStandardMaterial({color:'#517f87',metalness:.32,roughness:.11,emissive:'#2c4649',emissiveIntensity:.38});
const wood=new T.MeshStandardMaterial({color:'#514438',roughness:.89});
const stone=new T.MeshStandardMaterial({color:finish,roughness:.89});
export function russetCourtSite(path,market){
 const q=path.points.at(-1),az=Math.atan2(market.x-q.x,market.z-q.z);
 const y=groundAtWalk(q.x,q.z),base={x:q.x,z:q.z,y,yaw:az};
 return {...base,pitch:Math.atan2(market.y+2.8-y-1.72,Math.hypot(market.x-q.x,market.z-q.z))};
}
export const nearRussetScope=(a,s)=>!!a&&Math.hypot(a.x-s.x,a.z-s.z)<5.8&&Math.abs(a.y-s.y)<2.9;
export function buildRussetSurveyCourt(site){
 const g=new T.Group(),heap=[];g.name='Russet survey court · shelter and brass scope';g.position.set(site.x,site.y,site.z);g.rotation.y=site.yaw;
 const foot=(x,z)=>groundAtWalk(site.x+x*Math.cos(site.yaw)+z*Math.sin(site.yaw),site.z-x*Math.sin(site.yaw)+z*Math.cos(site.yaw))-site.y;
 function part(h,m,p){
  const x=new T.Mesh(h,m);x.position.copy(p);g.add(x);heap.push(h);x.castShadow=x.receiveShadow=true;return x;
 }
 function spar(A,B,r0,r1,m,n=9){
  const d=B.clone().sub(A),k=part(new T.CylinderGeometry(r1,r0,d.length(),n),m,A.clone().addScaledVector(d,.5));
  k.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return k;
 }
 const pts=[],F=[],k=17,l=13;
 for(let j=0;j<=l;j++)for(let i=0;i<=k;i++){
  const u=(i/k-.5)*2,v=j/l;
  pts.push(-3.75+u*2.66,3.03-(1-u*u)*(v*(1-v))*.81+.51*Math.cos(v*2.49)+.13*Math.sin(u*15.4+v*2.8),-5.2+v*5.18);
  const q=j*(k+1)+i,d=q-k-1;if(i&&j)F.push(d-1,q-1,d,d,q-1,q);
 }
 const cloth=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setIndex(F);cloth.computeVertexNormals();part(cloth,pelt,V(0,0,0));
 for(const x of [-6.35,-1.15])for(const z of [-5.2,-.12]){
  const y=foot(x,z),p=V(x,y-.16,z),a=V(x,z<-4?3.54:2.59,z);
  spar(p,a,.135,.094,wood);
  spar(p,V(x,y+.41,z),.37,.32,stone,8);
  spar(V(x,y+.63,z),V(x+(x<-3?.89:-.89),a.y-.21,z),.059,.063,wood);
  const b=new T.PlaneGeometry(.28,.74,2,6);const mesh=part(b,trim,V(x+.12,a.y-.56,z));mesh.rotation.y=.27;
 }
 for(let j=0;j<14;j++){
  const x=-7.21+j*.425,z=-6.09+.15*Math.sin(j*.63),y=foot(x,z);
  for(let k=0;k<2;k++){
   const w=.24+.10*hash(k,j,87519);
   const m=part(new T.DodecahedronGeometry(w,0),stone,V(x,y+k*.28,z));
   m.scale.set(1.19,.72,.85);m.rotation.set(.1*j,1.6*j,.1*Math.cos(j));
  }
 }
 const scopeX=-1.5,scopeZ=2.45,Y=foot(scopeX,scopeZ);
 const point=(x,y,z)=>V(scopeX+x,Y+y,scopeZ+z);
 const A=point(0,1.64,0);
 for(let j=0;j<3;j++){
  const a=j*Math.PI*2/3,x=scopeX+.62*Math.cos(a),z=scopeZ+.62*Math.sin(a);
  spar(V(x,foot(x,z)+.04,z),A,.061,.039,wood,8);
 }
 spar(point(0,1.64,-.45),point(0,1.78,.59),.094,.125,metal,17);
 spar(point(0,1.78,.525),point(0,1.792,.65),.112,.143,metal,18);
 spar(point(0,1.792,.65),point(0,1.798,.695),.109,.108,lens,20);
 spar(point(0,1.633,-.57),point(0,1.644,-.44),.093,.093,lens,14);
 return {root:g,site,dispose(){heap.forEach(x=>x.dispose());}};
}
