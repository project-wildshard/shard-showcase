import {planSkyrimeMoraine} from './skyrime-moraine-trail.mjs';
import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {skyrimeSeat} from './skyrime-glacial-trough.mjs';
const tau=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const cold=C('#bbc9cb'),spruce=C('#4b6964'),moss=C('#718577'),bark=C('#566057');
export function skyrimeFirSeats(){
 const q=[],seed=661672,path=planSkyrimeMoraine()?.points??[];
 const clean=(x,z)=>{
  for(let j=1;j<path.length;j++){
   const a=path[j-1],b=path[j],dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));
   if(Math.hypot(x-a.x-dx*t,z-a.z-dz*t)<6.6)return false;
  }
  return true;
 };
 for(let j=0;j<34;j++)for(let i=0;i<35;i++){
  const h=(k)=>hash(i+41*j,j+29*i,seed+k),u=-608+i*35.55+(h(11)-.5)*31.7,v=86+j*28.8+(h(19)-.5)*25;
  const edge=Math.abs(u-38*Math.sin(v*.012)),weight=.52+.25*Math.cos(u*.020+2.9*Math.sin(v*.009))+.21*Math.sin(v*.019);
  if(edge<99||edge>535||h(27)>weight*.72)continue;
  const a=skyrimeSeat(u,v),y=groundAtWalk(a.x,a.z),hi=groundAtWalk(a.x+3.4,a.z-2.2);
  if(y<111||y>209||Math.abs(y-hi)>1.96||!clean(a.x,a.z))continue;
  q.push({...a,y,u,v,variant:(j+i)%2,angle:h(48)*tau,size:3.8+7.5*h(51)**1.22,snow:.40+.60*h(55)});
 }
 return q;
}
function geometry(seed,tier=8){
 const P=[],K=[],F=[],N=[];
 const tri=(a,b,c,h0,h1=h0,h2=h0)=>{
  const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),i=P.length/3;
  [a,b,c].forEach((x,k)=>{P.push(...x.toArray());N.push(...n.toArray());K.push(...[h0,h1,h2][k].toArray());});F.push(i,i+1,i+2);
 };
 for(let i=0;i<10;i++){
  const a=i*tau/10,b=(i+1)*tau/10;
  const v=(q,h,r)=>V(r*Math.cos(q),h,r*Math.sin(q));
  tri(v(a,0,.034),v(b,0,.034),v(b,.94,.008),bark);tri(v(a,0,.034),v(b,.94,.008),v(a,.94,.008),bark);
 }
 for(let j=0;j<tier;j++){
  const H=.21+.69*j/(tier-1),rad=(1-H)**.80*.39*(.92+.26*hash(seed,j,550713)),k=j===tier-1?4:6;
  for(let i=0;i<k;i++){
   const a=tau*i/k+j*2.399963+seed*.57,sv=V(Math.sin(a),0,Math.cos(a)),s0=V(sv.z,0,-sv.x);
   const start=V(0,H+.065,0),end=sv.clone().multiplyScalar(rad*(.86+.28*hash(i,j,198717)));end.y=H-.085+hash(i,j,631179)*.065;
   let prev=[];
   for(let s=0;s<=5;s++){
    const t=s/5.0,x=start.clone().lerp(end,t);x.y+=.040*Math.sin(t*Math.PI)+.021*t*t;
    const o=rad*(.16+.42*Math.sin(t*Math.PI*.92))*(1-.77*t),tint=spruce.clone().lerp(moss,.16+.36*hash(s,i,45151+j));
    const top=cold.clone().lerp(moss,.37+hash(j,i,51612)*.29);
    const mid=x.clone().add(V(0,.021+.026*Math.sin(t*Math.PI),0));
    const row=[x.clone().addScaledVector(s0,-o),mid,x.clone().addScaledVector(s0,o),x.clone().add(V(0,-.017,0))];
    if(s){
     tri(prev[0],row[0],row[1],tint,tint,top);tri(prev[0],row[1],prev[1],tint,top,top);
     tri(prev[1],row[1],row[2],top,top,tint);tri(prev[1],row[2],prev[2],top,tint,tint);
     tri(prev[0],prev[3],row[0],tint);tri(row[0],prev[3],row[3],tint);
     tri(prev[2],row[2],prev[3],tint);tri(row[2],row[3],prev[3],tint);
    }
    prev=row;
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3)).setIndex(F);
 g.computeBoundingSphere();return g;
}
const high=[geometry(0),geometry(1)],low=[geometry(0,5),geometry(1,5)];
const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
export function makeSkyrimeFirGrove(){
 const o=skyrimeSeat(0,419),root=new T.Group(),trees=skyrimeFirSeats(),instance=new T.Object3D(),c=new T.Color();
 root.position.set(o.x,0,o.z);root.name='Skyrime snowline fir groves';
 for(let k=0;k<2;k++){
  const list=trees.filter(q=>q.variant===k),m=new T.InstancedMesh(high[k],mat,list.length);
  for(const [i,s] of list.entries()){
   instance.position.set(s.x-o.x,s.y-.09,s.z-o.z);instance.rotation.y=s.angle;instance.scale.set(s.size*.97,s.size,s.size*1.04);instance.updateMatrix();
   m.setMatrixAt(i,instance.matrix);m.setColorAt(i,c.setRGB(.83+.21*s.snow,.92+.10*s.snow,1.09*s.snow*.19+.88));
  }
  m.computeBoundingSphere();m.castShadow=m.receiveShadow=true;root.add(m);
 }
 let held=false;
 return {root,stats:{firs:trees.length,batches:2},update(simple=false){if(simple===held)return;held=simple;for(let i=0;i<2;i++){
  const k=root.children[i];k.geometry=(simple?low:high)[i];k.computeBoundingSphere();
 }},
 clear(s,x,z){return !trees.some(a=>Math.abs(s.y-a.y)<a.size*.61&&Math.hypot(x-a.x,z-a.z)<a.size*.059
   &&Math.hypot(x-a.x,z-a.z)<Math.hypot(s.x-a.x,s.z-a.z));},dispose(){for(const m of root.children)m.dispose();}};
}
