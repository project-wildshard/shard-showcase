import * as T from 'three';
import {hash,SEED,groundAtWalk} from './world.mjs';
import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
import {windGarden,lower,upper,stroke,windLiftY} from './coralglass-lift-route.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),TAU=Math.PI*2,lerp=T.MathUtils.lerp;
const ochre=[C('#926a4c'),C('#ad8156'),C('#b9936c'),C('#cdb28e'),C('#b68c6f')];
const wood=[C('#5b5140'),C('#725c41'),C('#8c6d47'),C('#95856b')];
const copper=new T.MeshStandardMaterial({color:'#5b776d',roughness:.68,metalness:.46});
const pin=new T.MeshStandardMaterial({color:'#b48654',metalness:.59,roughness:.52});
const baseMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
const timber=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}),{abrasion:.92});
const sailMat=sailWeave(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}));
const coal=new T.MeshStandardMaterial({color:'#3c3c34',roughness:.87});
const running=new T.MeshBasicMaterial({color:'#e9bd6e'});
const Cn=(x,j,arr=ochre)=>arr[Math.floor(hash(x,j,SEED+3067)*arr.length)].clone().multiplyScalar(.86+.26*hash(j,x,SEED+3069));
function agedRock(m){
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 duneCut;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n duneCut=position;');
  s.fragmentShader=`varying vec3 duneCut;
   float wfH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
   float wfN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wfH(i),wfH(i+vec2(1.,0.)),f.x),mix(wfH(i+vec2(0.,1.)),wfH(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
  #include <normal_fragment_begin>
  {
   vec3 p=duneCut;vec2 q=vec2(p.x*.65+p.z*.76,p.y*.83-p.z*.08);
   float bend=wfN(q*.32),grit=wfN(q*5.34+vec2(29.3,14.6));
   float ink=wfN(vec2(q.x*.39+.43*sin(q.y),p.y*.19));
   float stratum=.5+.5*sin(q.y*3.92+2.03*bend);
   diffuseColor.rgb*=.78+.23*bend+.21*ink+.14*grit+.12*stratum;
   roughnessFactor=mix(roughnessFactor,.92-.15*grit,.78);
  }
  `);
 };
 m.customProgramCacheKey=()=>'coralglass-sandstone-2';
 return m;
}
agedRock(baseMat);
function builder(root,m,label){
 const p=[],c=[],indices=[];
 const v=(P,k)=>{const a=p.length/3;p.push(...P.toArray());c.push(...k.toArray());return a;};
 const q=(a,b,c,d)=>indices.push(a,b,c,a,c,d);
 const draw=(a,b,c,d,t)=>q(v(a,t),v(b,t),v(c,t),v(d,t));
 function bake(cast=true){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(indices);
  g.computeVertexNormals();g.computeBoundingSphere();const o=new T.Mesh(g,m);o.name=label;o.castShadow=cast;o.receiveShadow=true;root.add(o);return o;
 }
 return {v,q,draw,bake};
}
function part(root,g,m,p){
 const o=new T.Mesh(g,m);if(p)o.position.copy(p);o.receiveShadow=true;root.add(o);return o;
}
function braced(root,a,b,w,m,n=8){
 const d=b.clone().sub(a),o=part(root,new T.CylinderGeometry(w*.92,w,d.length(),n),m,a.clone().addScaledVector(d,.5));
 o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
}
function ring(root,r,y,th,m,axis=false){
 const o=part(root,new T.TorusGeometry(r,th,12,102),m,V(0,y,0));if(!axis)o.rotation.x=Math.PI*.5;return o;
}
function carvedColumn(g,x,z,h,seed){
 let last=null;
 const beds=[[0,1.06],[.4,1.14],[.9,1.05],[1.29,.83],[2.40,.74],[4.90,.61],[9.70,.54],[h-2.30,.59],[h-1.43,.65],[h-.65,.94],[h,1.20]];
 for(let j=0;j<beds.length;j++){
  const [y,r]=beds[j],now=[];
  for(let i=0;i<14;i++){
   const a=i/14*TAU,p=r*(.93+.09*Math.sin(i*2.69+seed));now.push(g.v(V(x+Math.sin(a)*p,y,z+Math.cos(a)*p),Cn(i,seed)));
   if(last&&i)g.q(last[i-1],last[i],now[i],now[i-1]);
  }
  if(last)g.q(last[13],last[0],now[0],now[13]);last=now;
 }
}
function foundation(root){
 const stone=builder(root,baseMat,'Cut sandstone, open arches and double circular floors');
 const R=windGarden.deckRadius;
 const place=(u,v)=>groundAtWalk(windGarden.x+u,windGarden.z+v)-lower;
 for(let y of [0,stroke]){
  for(let row=0;row<13;row++){
   const a=windGarden.platformRadius+.032+(row/13)*(R-windGarden.platformRadius-.02),b=a+(R-windGarden.platformRadius-.02)/13-.013;
   const n=60;
   for(let j=0;j<n;j++){
    const th=j/n*TAU+.001,T=(j+1)/n*TAU-.001,pt=(r,a,y)=>V(Math.sin(a)*r,y,Math.cos(a)*r);
    stone.draw(pt(a,th,y),pt(b,th,y),pt(b,T,y),pt(a,T,y),Cn(row,j,row%5===3?wood:ochre));
    if(row===0)stone.draw(pt(a,th,y-.38),pt(a,T,y-.38),pt(a,T,y),pt(a,th,y),Cn(j,row));
    if(row===12)stone.draw(pt(b,th,y-.49),pt(b,T,y-.49),pt(b,T,y),pt(b,th,y),Cn(j,row));
   }
  }
 }
 for(const [j,[x,z]] of [[5.76,5.76],[-5.76,5.76],[-5.76,-5.76],[5.76,-5.76]].entries()){
  carvedColumn(stone,x,z,stroke-.11,j*61);
 }
 for(let i=0;i<4;i++){
  const t=i*Math.PI*.5,of=(u,y,z)=>V(u*Math.cos(t)+z*Math.sin(t),y,-u*Math.sin(t)+z*Math.cos(t));
  const steps=32;for(let j=0;j<steps;j++){
   const a=j/steps*Math.PI+.003,b=(j+1)/steps*Math.PI-.003;
   const pos=(r,a,s)=>of(Math.cos(a)*r,11.20+Math.sin(a)*r,5.74+s);
   for(const w of [-.72,.72])stone.draw(pos(5.00,a,w),pos(5.76,a,w),pos(5.76,b,w),pos(5.00,b,w),Cn(j,i));
   stone.draw(pos(5.0,a,-.72),pos(5.0,b,-.72),pos(5.0,b,.72),pos(5.0,a,.72),Cn(j,i,wood));
  }
 }
 for(let j=0;j<26;j++){
  const z=windGarden.deckRadius+(j/26)*6.43,b=windGarden.deckRadius+((j+1)/26)*6.43-.011;
  for(let i=0;i<13;i++){
   const a=lerp(-5.66,5.66,i/13),c=lerp(-5.66,5.66,(i+1)/13)-.021;
   const y=(u,z)=>windLiftY(windGarden.x+u,windGarden.z+z,place(u,z)+lower,lower,0)-lower+.054;
   stone.draw(V(a,y(a,z),z),V(c,y(c,z),z),V(c,y(c,b),b),V(a,y(a,b),b),Cn(j,i));
  }
 }
 stone.bake();
 for(let i=0;i<26;i++){
  const a=(i/26)*TAU,r=8.78,x=r*Math.sin(a),z=r*Math.cos(a);
  braced(root,V(x,stroke-.02,z),V(x,stroke+.99,z),.085,copper);
 }
 ring(root,8.78,stroke+.96,.067,copper);ring(root,8.78,stroke+.46,.052,copper);
 ring(root,8.78,stroke-.30,.11,pin);
}
function carriage(root){
 const raft=new T.Group();root.add(raft);
 const p=builder(raft,timber,'Counterweighted lift deck');
 const R=windGarden.platformRadius-.031;
 for(let i=0;i<33;i++){
  const z=lerp(-R,R,i/33),Z=lerp(-R,R,(i+1)/33)-.016;
  const w=Math.sqrt(Math.max(0,R*R-z*z)),W=Math.sqrt(Math.max(0,R*R-Z*Z));
  p.draw(V(-w,-.019,z),V(w,-.019,z),V(W,-.019,Z),V(-W,-.019,Z),Cn(i,77,wood));
 }
 p.bake(true);
 ring(raft,R,-.11,.085,pin);ring(raft,R,-.29,.07,copper);
 braced(raft,V(-1.38,0,-1.90),V(-1.38,1.33,-1.90),.113,pin);
 const knob=part(raft,new T.TorusGeometry(.33,.044,8,32),pin,V(-1.38,1.38,-1.83));
 const box=new T.Mesh(new T.CylinderGeometry(.18,.19,.30,9),running);box.position.set(-1.38,1.78,-1.90);raft.add(box);
 const wires=[];
 for(const [x,z] of [[-2.68,-.18],[2.68,.18]]){
  const m=new T.Mesh(new T.CylinderGeometry(.025,.025,1,7),coal);m.position.set(x,8,z);root.add(m);wires.push(m);
 }
 function update(h){
  raft.position.y=h;
  for(const a of wires){a.position.y=(h+stroke+1.06)*.5;a.scale.y=Math.max(.17,stroke+1.06-h);}
  knob.rotation.z=h*.51;
 }
 return {update};
}
function windWheel(root){
 const halo=new T.Group();halo.position.set(0,stroke+10.35,-.80);root.add(halo);
 const axle=part(halo,new T.CylinderGeometry(.41,.41,2.3,16),pin,V(0,0,-.17));axle.rotation.x=Math.PI*.5;
 const y=stroke+10.24;
 for(const x of [-2.52,2.52]){
  braced(root,V(x,stroke-.34,-5.44),V(0,y,-1.42),.155,copper);
  braced(root,V(x,stroke+.43,-4.10),V(0,y,-1.72),.103,pin);
 }
 const p=builder(halo,sailMat,'Weather sails stitched around an octant wheel');
 for(let i=0;i<5;i++){
  const a=i/5*TAU,T=V(Math.cos(a),Math.sin(a),0),U=V(-T.y,T.x,0);
  const loom=(s,u)=>T.clone().multiplyScalar(.69+s*7.94).addScaledVector(U,u*(.76+1.09*Math.sin(s*Math.PI*.81))-.35*s*s)
     .add(V(0,0,.76*Math.sin(u*Math.PI)*Math.sin(s*Math.PI)-.20*s*s+.12*u));
  braced(halo,loom(0,0),loom(1,0),.098,copper);
  braced(halo,loom(.21,.0),loom(.76,1),.054,pin);
  const D=[C('#ac653e'),C('#be8756'),C('#754638'),C('#c8a477'),C('#846f51')];
  for(let j=0;j<24;j++)for(let k=0;k<14;k++){
   const r=j/24,q=(j+1)/24,a=k/14,b=(k+1)/14;
   const col=D[(k<2||k>11)?2:(j===6||j===17)?3:i%2?0:1].clone().multiplyScalar(.95+.11*hash(j,k,SEED+3099));
   p.draw(loom(r,a),loom(q,a),loom(q,b),loom(r,b),col);
  }
 }
 p.bake(true);
 return {update(t){halo.rotation.z=-.22*t-.097*Math.sin(t*.61)+.20;}};
}
export function buildWindGarden(){
 const root=new T.Group();root.name='Coralglass Wind Garden';root.position.set(windGarden.x,lower,windGarden.z);
 foundation(root);const lift=carriage(root),wind=windWheel(root);lift.update(0);wind.update(0);
 return {root,update(t,h){wind.update(t);lift.update(h);},receipt:{carriageHeight:stroke,stoneArches:4,wovenSails:5,platformDiameter:windGarden.platformRadius*2}};
}
