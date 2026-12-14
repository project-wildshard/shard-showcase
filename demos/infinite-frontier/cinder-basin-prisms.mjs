import {softenRockNormals} from './frontier-rock-normals.mjs';
import * as T from 'three';
import {groundAtWalk,hash,WATER} from './world.mjs';
import {cinderBasinSeat} from './cinder-basin-field.mjs';
const C=x=>new T.Color(x),tau=2*Math.PI;
const basalt=[[.132,.145,.151],[.192,.176,.169],[.238,.243,.246],[.114,.126,.138],[.202,.176,.171]].map(k=>new T.Color(...k));
const rawSites=[
 [-163,344], [161,371],[-195,419],[193,472],[-109,478],[110,516],[-182,540],[153,552],
 [-141,579],[148,609],[-173,652],[189,656],[-109,690],[121,704],[-158,755],[213,764],
 [-195,806],[147,821],[-138,860],[126,877],[-230,893],[205,920]
];
export function cinderPrismSites(){
 const seed=845523,out=[];
 for(const [j,[u0,v0]] of rawSites.entries()){
  const pos=cinderBasinSeat(u0,v0),y0=groundAtWalk(pos.x,pos.z);
  if(y0<WATER+4||y0>126)continue;
  const N=4+Math.floor(hash(j,16,seed)*4);
  for(let i=0;i<N;i++){
   const s=hash(j,i,seed+51),t=hash(i,j,seed+61),angle=i*2.399963+j*.89,r=i===0?0:3.5+i*2.3+s*4;
   const k=cinderBasinSeat(u0+r*Math.cos(angle),v0+r*Math.sin(angle)),y=groundAtWalk(k.x,k.z);
   const grade=Math.max(Math.abs(groundAtWalk(k.x+2,k.z)-y),Math.abs(groundAtWalk(k.x,k.z+2)-y));
   if(y<WATER+3.8||grade>1.76||Math.abs(y-y0)>17)continue;
   const h=(i===0?16.0+s*15.0:5.1+s*13.8)*(1.-grade*.095),width=(i===0?2.43:1.45)+1.35*t;
   if(out.some(p=>Math.hypot(p.x-k.x,p.z-k.z)<(p.r+width)*.61))continue;
   out.push({...k,y,r:width,h,rotation:t*tau,tilt:.41*s-.18,idx:j*13+i,tone:(i+j)%basalt.length});
  }
 }
 return out;
}
const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.81});
m.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 prismStone;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nprismStone=position;');
 s.fragmentShader='varying vec3 prismStone;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 pp=prismStone;
 float fractures=pow(max(.01,sin(pp.y*1.26+pp.x*.097+sin(pp.z*.82)*.37)),7.);
 float courses=.56*sin(pp.y*.41+pp.x*.31)+.25*sin(pp.z*3.75+pp.y*.88);
 float mineral=sin(pp.z*11.3+pp.y*7.1+pp.x*6.7);
 diffuseColor.rgb*=1.02+.13*courses-.22*fractures+.032*mineral;
 `);
};
m.customProgramCacheKey=()=>'cinder-basin-prism-stone-1';
export function buildCinderPrisms(smooth=true){
 const seats=cinderPrismSites(),o=cinderBasinSeat(0,610),P=[],RGB=[],N=[],I=[];
 function tri(a,b,c,h){
  const U=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),V=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),W=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),q=Math.hypot(U,V,W)||1,n=P.length/3;
  for(const p of [a,b,c]){P.push(...p);N.push(U/q,V/q,W/q);RGB.push(...h.toArray());}I.push(n,n+1,n+2);
 }
 function quad(a,b,c,d,h){tri(a,b,c,h);tri(a,c,d,h);}
 for(const s of seats){
  const X=s.x-o.x,Z=s.z-o.z,ring=6+s.idx%2,rows=[];
  const shape=Array.from({length:ring},(_,i)=>.81+.34*hash(i,s.idx,846111)),capTilt=.20*s.h;
  for(let j=0;j<=10;j++){
   const t=j/10,r=s.r*(j===0?1.13:1.-.24*t+.10*Math.sin(t*3.9)),row=[];
   rows.push(row);
   for(let i=0;i<ring;i++){
    const a=i*tau/ring+s.rotation,g=shape[i],end=capTilt*(hash(s.idx,i,973715)-.45)*t*t;
    row.push([X+r*Math.cos(a)*g+s.tilt*t*t*s.h*.4,s.y-.88+t*s.h+end,Z+r*Math.sin(a)*g+.08*t*s.h*Math.sin(s.rotation)]);
   }
   if(j)for(let i=0;i<ring;i++){
    const k=(i+1)%ring;
    const c=basalt[s.tone].clone().multiplyScalar(.73+.31*hash(s.idx,i,769719)+.088*Math.sin(j*.87+s.rotation));
    quad(rows[j-1][i],rows[j-1][k],row[k],row[i],c);
   }
  }
  const a=rows.at(-1),top=basalt[s.tone].clone().multiplyScalar(1.12);
  for(let i=1;i<a.length-1;i++)tri(a[0],a[i],a[i+1],top);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3))
 .setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(I);
 if(smooth)softenRockNormals(g);
 g.computeBoundingSphere();
 const mesh=new T.Mesh(g,m);mesh.name='Weathered basalt organ pipes';mesh.position.set(o.x,0,o.z);mesh.castShadow=mesh.receiveShadow=true;
 return {root:mesh,seats,status:{columns:seats.length,highestPrism:Math.max(...seats.map(x=>x.h)),drawBatches:1},
  clear(s,x,z){return !seats.some(a=>Math.abs(s.y-a.y)<a.h+.6&&Math.hypot(x-a.x,z-a.z)<a.r*.77&&Math.hypot(x-a.x,z-a.z)<Math.hypot(s.x-a.x,s.z-a.z));},
  dispose(){g.dispose();}};
}
