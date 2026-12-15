import * as T from 'three';
import {OPAL_PUNT,opalPuntBob} from './opal-punt-route.mjs';
import {hash} from './world.mjs';
const ink=['#795540','#643e34','#a56d4d','#a18863','#bd9d66','#523f35','#ba7853'].map(c=>new T.Color(c));
const r=(i,j)=>hash(i,j,651103);
export function buildOpalPunt(){
 const root=new T.Group();root.name='Opal · lacquered reed punt';const P=[],C=[],I=[];
 const tint=(i,j)=>ink[j].clone().multiplyScalar(.89+.19*r(i,j));
 function face(a,b,c,d,t){
  const n=P.length/3;for(const v of [a,b,c,d]){P.push(...v);C.push(...t.toArray());}I.push(n,n+1,n+2,n,n+2,n+3);
 }
 const Q=[[-3.28,.09],[-2.54,.47],[-1.58,.81],[-.54,.93],[.82,.90],[1.95,.65],[2.79,.35],[3.32,.065]];
 for(let j=0;j<Q.length-1;j++){
  const [a,u]=Q[j],[b,v]=Q[j+1];
  const h=q=>.44+.0059*q*q;
  for(const side of [-1,1])for(let k=0;k<4;k++){
   const c=k/4,e=(k+1)/4;
   const profile=(v,t)=>side*v*(.57+.43*t**.68),depth=(x,t)=>-.27+(h(x)+.27)*t;
   face([profile(u,c),depth(a,c),a],[profile(v,c),depth(b,c),b],[profile(v,e),depth(b,e),b],[profile(u,e),depth(a,e),a],tint(j*7+k,k===3?2:k+1));
  }
  face([-u*.57,-.265,a],[u*.57,-.265,a],[v*.57,-.265,b],[-v*.57,-.265,b],tint(j,5));
  for(const side of [-1,1]){
   face([u*side,h(a),a],[v*side,h(b),b],[(v-.072)*side,h(b)+.035,b],[(u-.072)*side,h(a)+.035,a],tint(j,6));
   face([.53*u*side,-.16,a],[.53*v*side,-.16,b],[(v-.074)*side,h(b)-.075,b],[(u-.074)*side,h(a)-.075,a],tint(j,3));
  }
 }
 for(let j=0;j<22;j++){
  const a=-2.48+j*.22,b=a+.212,w=.60*(1-.30*Math.abs(a/2.5)**2);
  face([-w,-.118,a],[w,-.118,a],[w,-.12,b],[-w,-.12,b],tint(j,3+j%2));
 }
 for(const s of [-1.52,-.16,1.14]){
  face([-.76,.26,s-.17],[.76,.26,s-.17],[.76,.26,s+.17],[-.76,.26,s+.17],tint(s*23,4));
  face([-.74,.26,s+.17],[.74,.26,s+.17],[.74,.18,s+.17],[-.74,.18,s+.17],tint(s*17,2));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.82}),boat=new T.Mesh(g,m);boat.castShadow=true;boat.receiveShadow=true;root.add(boat);
 const brass=new T.MeshStandardMaterial({color:'#ae905f',metalness:.42,roughness:.63});
 const lanternGeo=new T.CylinderGeometry(.094,.105,.205,8),lantern=new T.Mesh(lanternGeo,brass);lantern.position.set(0,.539,2.53);root.add(lantern);
 const grip=new T.MeshStandardMaterial({color:'#a98661',roughness:.64}),stick=new T.CylinderGeometry(.034,.047,2.9,7),blade=new T.SphereGeometry(1,9,6),paddles=[];
 for(const side of [-1,1]){
  const pivot=new T.Group();pivot.position.set(side*.74,.32,-.32);root.add(pivot);
  const shaft=new T.Mesh(stick,grip);shaft.position.x=side*.57;shaft.rotation.z=side*Math.PI/2;pivot.add(shaft);
  const paddle=new T.Mesh(blade,grip);paddle.position.x=side*2.05;paddle.scale.set(.27,.025,.087);pivot.add(paddle);paddles.push({pivot,side});
 }
 return {root,receipt:{opalPuntHullFaces:I.length/3,opalPuntFloorBoards:22,opalPuntOars:paddles.length},
  tick(x,z,yaw,t,speed,r){root.position.set(x,OPAL_PUNT.waterY+opalPuntBob(x,z,t),z);root.rotation.set(.024*Math.sin(t*2.88),yaw,.034*Math.sin(t*3.41)+r*.054);
   for(const {pivot,side} of paddles){
    const amplitude=Math.min(1,Math.abs(speed)/11);
    pivot.rotation.y=(.17+.40*amplitude*Math.sin(t*4.62))*side;
    pivot.rotation.z=(.22+.19*amplitude*Math.cos(t*4.62))*side;
   }},
  dispose(){g.dispose();m.dispose();brass.dispose();lanternGeo.dispose();grip.dispose();stick.dispose();blade.dispose();}};
}
