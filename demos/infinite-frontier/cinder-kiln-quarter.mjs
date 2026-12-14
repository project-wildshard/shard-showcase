import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {cinderBasinSeat,cinderBasinLocal,cinderBasin} from './cinder-basin-field.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=2*Math.PI;
const paint={slate:C('#555462'),clay:C('#a37556'),pale:C('#b3a688'),timber:C('#55483c'),fired:C('#85533d'),brass:C('#a89153'),dark:C('#362d29')};
const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87});
const fire=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,emissive:'#a66239',emissiveIntensity:.47,roughness:.61});
const layouts=[{u:-10.6,v:42.7,w:7.7,l:14.0,r:4.84},{u:11.7,v:55.5,w:8.3,l:13.4,r:4.35}];
function rootAt(a,b){
 const p=cinderBasinSeat(a,b);
 return groundAtWalk(p.x,p.z);
}
function buildBuffer(){
 const P=[],RGB=[],N=[],F=[];
 function tri(a,b,c,m){
  const t=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),j=P.length/3;
  for(const q of [a,b,c]){P.push(...q.toArray());RGB.push(...m.toArray());N.push(...t.toArray());}F.push(j,j+1,j+2);
 }
 const quad=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m);};
 function beam(a,b,r,R,tone,n=8){
  const Y=b.clone().sub(a).normalize(),U=(Math.abs(Y.y)>.9?V(0,0,1):V(0,1,0)).cross(Y).normalize(),W=Y.clone().cross(U);
  const point=(p,q,w)=>p.clone().addScaledVector(U,Math.sin(q)*w).addScaledVector(W,Math.cos(q)*w);
  for(let i=0;i<n;i++){
   const x=i*tau/n,y=(i+1)*tau/n,col=tone.clone().multiplyScalar(.88+.16*Math.sin(x+.25));
   const A=point(a,x,r),B=point(a,y,r),E=point(b,y,R),D=point(b,x,R);
   quad(A,B,E,D,col);tri(a,B,A,tone);tri(b,D,E,tone);
  }
 }
 function bake(name,m){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3)).setIndex(F);
  g.computeBoundingSphere();const x=new T.Mesh(g,m);x.name=name;x.castShadow=x.receiveShadow=true;return x;
 }
 return {tri,quad,beam,bake};
}
export function cinderKilnsClear(old,x,z){
 const p=cinderBasinLocal(x,z),last=cinderBasinLocal(old.x,old.z);
 for(const a of layouts){
  const s=Math.sign(a.u),u=p.u-a.u,v=p.v-a.v,d=u*s,e=(last.u-a.u)*s;
  if(Math.abs(v)>a.l*.53+.36||Math.abs(u)>a.w*.63+.40)continue;
  if(d>a.w*.49-.19&&d<a.w*.51+.22&&e<d)return false;
  if(Math.abs(v)>a.l*.49-.18&&Math.abs(v)<a.l*.52+.13&&d> -a.w*.31)return false;
  for(const q of [-2.9,3.10])if((d-a.w*.24)**2+(v-q)**2<1.60**2)return false;
 }
 return true;
}
export function buildCinderKilnQuarter(){
 const origin=cinderBasinSeat(0,49),root=new T.Group();root.position.set(origin.x,0,origin.z);root.rotation.y=Math.atan2(cinderBasin.s,cinderBasin.c);root.name='Cinder kiln quarter · river-fired ceramics';
 const M=buildBuffer(),G=buildBuffer();let tiles=0,ovenLayers=0,groundSeats=0;
 const P=(u,v,y)=>V(u,y,v-49),foot=(u,v)=>{groundSeats++;return rootAt(u,v);};
 for(const [id,a] of layouts.entries()){
  const s=Math.sign(a.u),far=a.u+s*a.w*.51,front=a.u-s*a.w*.56;
  const y=Math.max(foot(front,a.v-6.8),foot(front,a.v+6.6),foot(far,a.v-6.8),foot(far,a.v+6.6));
  // Elliptical vault. The vent spine lifts above the street as a
  // recognizable silhouette, while the deep arcade stays open.
  function R(t,b){
   const u=front+(far-front)*t,v=a.v+b*a.l*.62,S=Math.max(0,Math.sin(Math.PI*t));
   return P(u,v,y+2.70+a.r*S**.69*(.89+.11*Math.cos(b*1.8))+.29*b*b+.12*Math.sin(t*25+b*9.4));
  }
  for(let j=0;j<38;j++)for(let i=0;i<20;i++){
   const t0=i/20,t1=(i+1.01)/20,v0=j/38*2-1,v1=(j+1.013)/38*2-1,
    tint=paint.slate.clone().lerp(paint.fired,.15+.59*hash(i,j+id*9,918371)).multiplyScalar(.68+.35*hash(j,i,884101));
   M.quad(R(t0,v0),R(t1,v0),R(t1,v1),R(t0,v1),tint);tiles++;
  }
  for(const b of [-.86,-.43,0,.43,.86]){
   let q=R(0,b);
   for(let k=1;k<=16;k++){const a=R(k/16,b);M.beam(q,a,.078,.072,paint.timber);q=a;}
   const z=a.v+b*a.l*.622;
   for(const u of [front,far]){
    const g=foot(u,z);
    M.beam(P(u,z,g-.18),R(u===front?0:1,b),.159,.122,paint.timber);
    M.beam(P(u,z,g-.1),P(u,z,g+.53),.27,.235,paint.slate);
   }
  }
  for(let j=0;j<27;j++){
   const z=a.v-a.l*.50+(j+.5)*(a.l/27),g=foot(far,z),high=y+2.8;
   const n=a.l/27;
   M.quad(P(far,z-n*.46,g),P(far,z+n*.46,g),P(far,z+n*.46,high),P(far,z-n*.46,high),
          paint.pale.clone().multiplyScalar(.77+.27*hash(j,id,79115)));
   M.beam(P(far-s*.028,z,g+.15),P(far-s*.028,z,high),.039,.031,paint.timber,6);
  }
  for(const shift of [-2.9,3.10]){
   const x=a.u+s*a.w*.24,z=a.v+shift,h=foot(x,z);
   for(let l=0;l<15;l++){
    const t=l/15,q=(l+1)/15,r0=1.54*(.88+.14*Math.sin(Math.PI*t)-.55*t**3),r1=1.54*(.88+.14*Math.sin(Math.PI*q)-.55*q**3);
    for(let k=0;k<18;k++){
     const h0=k*tau/18+.08*(l%2),h1=(k+.97)*tau/18+.08*(l%2),f=(v,r,y)=>P(x+r*Math.cos(v),z+r*Math.sin(v),h+y);
     M.quad(f(h0,r0,t*2.34),f(h1,r0,t*2.34),f(h1,r1,q*2.34-.019),f(h0,r1,q*2.34-.019),
        paint.fired.clone().multiplyScalar(.71+.31*hash(k,l,26573+id)));ovenLayers++;
    }
   }
   const base=P(x,z,h+2.16),out=P(x+s*.09,z-.16,R(.60,shift/a.l).y+2.3);
   M.beam(base,out,.41,.29,paint.slate,11);M.beam(out.clone().add(V(0,-.21,0)),out,.36,.35,paint.clay,11);
   const door=x-s*1.414;
   for(let k=0;k<10;k++){
    const u=k*Math.PI/10,v=(k+1)*Math.PI/10,f=(p,r)=>P(door,z+Math.cos(p)*r,h+.52+Math.sin(p)*r);
    M.quad(f(u,.51),f(v,.51),f(v,.65),f(u,.65),paint.dark);
    G.tri(P(door-s*.038,z,h+.52),f(u,.51),f(v,.51),paint.fired);
   }
  }
 }
 const shapes=[M.bake('Open ceramics vaults and black clay towers',mat),G.bake('Warm faces of the clay ovens',fire)];
 root.add(...shapes);
 return {root,stats:{vaults:layouts.length,ovenCount:4,roofTiles:tiles,ovenCourses:ovenLayers,terrainSeats:groundSeats,batches:2},
  dispose(){shapes.forEach(x=>x.geometry.dispose());}};
}
