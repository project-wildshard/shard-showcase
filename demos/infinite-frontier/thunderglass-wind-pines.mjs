import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {THUNDER,thunderLocal,thunderSeat,thunderBench,blueFaultV} from './thunderglass-basin-field.mjs';
const W=496,T0=-1540,T1=1980,H=(x,z,k=0)=>hash(x,z,640017+k),tau=2*Math.PI;
const C=s=>new T.Color(s),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const floor=(s,v)=>{const p=thunderSeat(s,v);return groundAtWalk(p.x,p.z);};
export function thunderPineBand(x,z){
 const q=thunderLocal(x,z);
 return q.s>T0-514&&q.s<T1+541&&q.v>-1220&&q.v<585?Math.floor((q.s-T0)/W):null;
}
export function seedThunderPines(tile){
 const data=[];
 for(let i=0;i<77;i++){
  const key=tile*97+i,S=T0+tile*W+(i+H(key,1))*W/77;
  if(S<T0||S>T1)continue;
  const path=S<440?thunderBench(S):blueFaultV(S),edge=i%3?1:-1,shelter=.5+.5*Math.sin(S*.0089+edge*1.07);
  const d=14.5+(24+91*H(key,91))*(.40+.60*shelter);
  const v=path+edge*d+8.7*Math.cos(S*.053);
  if((S<1050&&Math.abs(v-thunderBench(S))<11.4)||(S>290&&Math.abs(v-blueFaultV(S))<11.4))continue;
  if(H(key,8)>.51+.38*shelter)continue;
  const y=floor(S,v),e=[floor(S+2.1,v),floor(S-2.1,v),floor(S,v+2.1),floor(S,v-2.1)];
  const span=Math.max(y,...e)-Math.min(y,...e);
  if(y<54||y>217||span>1.46)continue;
  const age=H(key,19),size=.51+1.25*age**1.53;
  data.push({s:S,v,y:y-.36,scale:size,variant:Math.floor(H(key,13)*3),yaw:.19+.43*(H(key,17)-.5),shelter});
 }
 // A handful of small combed stands flank the route at the constricted
 // lip. Their trunks are outside the clear lane but readable at eye height.
 for(let i=0;i<13;i++){
  const k=tile*23+i,s=T0+tile*W+19+i*36+H(k,82)*8.9;
  if(s<560||s>1690||H(k,84)<.21)continue;
  const v=blueFaultV(s)+(i%4===1?-1:1)*(12.05+3.56*H(k,87)),y=floor(s,v);
  if(y<57||y>123||Math.max(Math.abs(floor(s+2,v)-y),Math.abs(floor(s,v+2)-y))>1.21)continue;
  data.push({s,v,y:y-.35,scale:.78+.59*H(k,96),variant:Math.floor(H(k,97)*3),yaw:.18+.24*H(k,99),shelter:.65});
 }
 return data;
}
function pineGeometry(profile){
 const pos=[],col=[],ix=[];
 const brown=C('#51473a'),dry=C('#8c7863'),green=C('#263c37'),needle=C('#5f775e'),dark=C('#28352e');
 const push=(p,c)=>{pos.push(p.x,p.y,p.z);col.push(c.r,c.g,c.b);return pos.length/3-1;};
 const bend=s=>V(.55*s**1.47+.15*Math.sin(4.2*s+profile)*s,.35+4.95*s,.18*Math.sin(5.8*s+.7*profile)*s+.78*s*s);
 function stem(from,to,width,seed,trunk=false){
  const dir=to.clone().sub(from),len=dir.length(),up=dir.clone().normalize();
  const one=new T.Vector3().crossVectors(up,Math.abs(up.y)>.85?V(1,0,0):V(0,1,0)).normalize();
  const two=new T.Vector3().crossVectors(up,one).normalize(),rings=trunk?10:4,N=trunk?12:7,base=pos.length/3;
  for(let i=0;i<=rings;i++)for(let k=0;k<N;k++){
   const u=i/rings,a=k*tau/N,spread=width*(1-.89*u)*(1+.22*Math.sin(5*a+.6*i)+.10*H(seed,7+k));
   const p=trunk?bend(u):from.clone().addScaledVector(up,u*len).addScaledVector(V(.48,-.61,.62),Math.sin(Math.PI*u)*len*.15);
   if(trunk&&i===0)p.y=-.10;
   p.addScaledVector(one,Math.cos(a)*spread).addScaledVector(two,Math.sin(a)*spread);
   const c=brown.clone().lerp(dry,H(seed+k,31+i)*.68).multiplyScalar(.77+.22*Math.cos(a*5+i*.16)+.22*u);
   push(p,c);
   if(i){const j=base+i*N+k,n=base+i*N+(k+1)%N;ix.push(j-N,n-N,j,n-N,n,j);}
  }
 }
 function plume(center,dir,length,width,seed){
  const g=dir.clone().normalize(),side=new T.Vector3().crossVectors(g,V(0,1,0)).normalize();
  const lift=new T.Vector3().crossVectors(side,g).normalize(),N=9,rows=4,b=pos.length/3;
  for(let i=0;i<=rows;i++)for(let j=0;j<N;j++){
   const t=i/rows,a=j*tau/N+.21*i,radius=width*(.095+.84*Math.sin(Math.PI*(.06+.90*t))**.87),q=.75+.26*H(seed+j,49+i);
   const p=center.clone().addScaledVector(g,length*(t-.33)).addScaledVector(side,Math.cos(a)*radius*q).addScaledVector(lift,Math.sin(a)*radius*(.23+.14*H(seed,51))*q);
   p.y+=.19*t*t*Math.sin(seed*1.7);
   const k=.31+.47*H(seed+j,20+i)+.17*Math.sin(3*a+t*8);
   const ink=dark.clone().lerp(green,.65).lerp(needle,k).multiplyScalar(.81+.16*t+.12*Math.max(0,Math.sin(a)));
   push(p,ink);
   if(i){const u=b+i*N+j,w=b+i*N+(j+1)%N;ix.push(u-N,w-N,u,w-N,w,u);}
  }
  // Individual wisps break the crown outline at the ends of the branches.
  for(let j=0;j<6;j++){
   const u=H(seed,j+81),angle=(j*.45-.97)+.13*profile;
   const dir=g.clone().addScaledVector(side,angle).addScaledVector(lift,.08*H(seed,j+101)).normalize();
   const root=center.clone().addScaledVector(g,length*(u*.56-.22)).addScaledVector(side,(H(seed,j+125)-.5)*width);
   const tangent=width*(.21+.3*H(seed,j+141)),v=root.clone().addScaledVector(dir,length*(.28+.39*u));
   const colr=green.clone().lerp(needle,.27+.55*u),x=push(root,colr),y=push(v.clone().addScaledVector(side,tangent),colr),z=push(v.clone().addScaledVector(side,-tangent).addScaledVector(lift, .04),colr),w=push(v.clone().addScaledVector(dir,.23).addScaledVector(lift,.079),colr);
   ix.push(x,y,z,y,w,z);
  }
 }
 stem(V(0,-.1,0),bend(1),.178+.017*profile,profile+401,true);
 for(let i=0;i<10;i++){
  const u=.30+i*.064,alpha=i*2.39996+.72*profile,w=.25+.80*(1-u)+.23*H(i,profile+201),a=bend(u);
  const dir=V(Math.sin(alpha)*.71+.42,-.34+.21*(u>.72),Math.cos(alpha)*.84+.34).normalize();
  const tip=a.clone().addScaledVector(dir,.46+1.48*w);
  stem(a,tip,.047*(1-u)+.013,i+profile*37);
  plume(a.clone().lerp(tip,.79),dir,.55+1.10*w,.15+.19*w,seed(i,profile,3));
  plume(a.clone().lerp(tip,.53).add(V(-.13,.048,.08)),dir.clone().add(V(-.24,.14,.24)),.59+w*.82,.14+.18*w,seed(i,profile,83));
 }
 for(let i=0;i<4;i++){
  const d=V((i-1.6)*.22,.10+.04*i,.74),a=bend(.93+.018*i);
  plume(a,d,.64,.16,seed(i,profile,213));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setIndex(ix);g.computeVertexNormals();return g;
}
const seed=(a,b,c)=>Math.round(40000*H(a,b,c));
export function buildThunderPines(band){
 const root=new T.Group(),all=[band-1,band,band+1].flatMap(seedThunderPines),mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93});
 root.position.set(THUNDER.x,0,THUNDER.z);root.rotation.y=THUNDER.yaw;root.name='Thunderglass · wind-combed pines';
 const groups=[0,1,2].map(v=>{
  const p=all.filter(a=>a.variant===v),g=pineGeometry(v),m=new T.InstancedMesh(g,mat,p.length),o=new T.Object3D();
  p.forEach((a,i)=>{o.position.set(a.s,a.y,a.v);o.rotation.y=a.yaw;o.scale.set(a.scale,a.scale*(.72+.20*a.shelter),a.scale);o.updateMatrix();m.setMatrixAt(i,o.matrix);});
  m.computeBoundingSphere();m.receiveShadow=true;root.add(m);return m;
 });
 return {root,band,receipt:{nearbyPines:all.length,varieties:3,draws:3,span:3*W},dispose(){for(const m of groups){m.geometry.dispose();m.dispose();}mat.dispose();}};
}
