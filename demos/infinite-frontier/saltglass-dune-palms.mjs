import {softenRockNormals} from './frontier-rock-normals.mjs';
import * as T from 'three';
import {saltglassSeat,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {groundAtWalk,WATER,hash} from './world.mjs';
const center=saltglassSeat(483,-620),tau=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
const seed=730294,clusters=[[493,-530,89,59,27],[511,-716,82,61,25],[597,-636,76,42,15],[426,-685,59,50,10],[425,-540,59,40,9]];
const palms=[];
const tone=['#767052','#b2a583','#514e36','#355c3e','#688849','#78994d'].map(c=>new T.Color(c));
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
export function saltglassPalmSites(){
 if(palms.length)return palms;
 for(const [j,[baseU,baseV,rx,rz,n]] of clusters.entries()){
  for(let i=0;i<n;i++){
   const a=hash(j,i,seed)*tau,r=Math.sqrt(hash(i,j,seed+1)),u=baseU+Math.cos(a)*r*rx,v=baseV+Math.sin(a)*r*rz;
   if(Math.abs(v+620)<27&&u<511||Math.hypot(u-475,v+598)<15)continue;
   const p=saltglassSeat(u,v),y=groundAtWalk(p.x,p.z);
   if(y<WATER+3.4||y>54||palms.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<7.2))continue;
   palms.push({...p,u,v,y,h:8+12*hash(i,j,seed+2),twist:.13+.21*hash(j,i,seed+3),
     lean:2.3+6.2*hash(i,j,seed+4),angle:a+i*.4,seed:i+j*150});
  }
 }
 return palms;
}
export function saltglassPalmsClear(x,z){
 if(Math.hypot(x-center.x,z-center.z)>255)return true;
 return !saltglassPalmSites().some(t=>(x-t.x)**2+(z-t.z)**2<.54**2);
}
export function buildSaltglassDunePalms(){
 const root=new T.Group();root.name='East Spit fan-palm coppices';root.position.set(center.x,0,center.z);
 const P=[],C=[],I=[];
 const add=(v,c)=>{P.push(...v.toArray());C.push(...c.toArray());return P.length/3-1;};
 const f=(a,b,c,d,t)=>{const x=add(a,t),y=add(b,t),z=add(c,t),w=add(d,t);I.push(x,y,z,x,z,w);};
 const selected=saltglassPalmSites();let leaves=0;
 for(const a of selected){
  const origin=V(a.x-center.x,a.y,a.z-center.z),vec=V(Math.cos(a.angle),0,Math.sin(a.angle));
  const at=t=>origin.clone().addScaledVector(vec,a.lean*t**1.72).add(V(0,a.h*t,0));
  const RAD=18,ST=37;
  const vertex=(t,j)=>{const q=j*tau/RAD+t*a.twist,r=(.59-.39*t)*(.965+.034*Math.sin(t*106+a.angle)+.014*Math.cos(j/RAD*tau*4.1+t*14.));
   return at(t).add(V(Math.cos(q)*r,0,Math.sin(q)*r));};
  for(let s=0;s<ST;s++)for(let j=0;j<RAD;j++){
   const t=s/ST,u=(s+1)/ST,mixed=.38+.14*Math.sin(t*101+.31*Math.sin(j*.46+a.angle))
      +.15*Math.sin(j*.46+a.angle+t*32)+.10*hash(j,s,a.seed+seed+9),
      c=tone[0].clone().lerp(tone[1],mixed).multiplyScalar(.85+.13*Math.sin(t*16+a.angle)**2);
   f(vertex(t,j),vertex(t,j+1),vertex(u,j+1),vertex(u,j),c);
  }
  const crown=at(1);
  for(let k=0;k<12;k++){
   const phi=k*tau/12+a.angle+.3*hash(k,a.seed,seed+13),D=V(Math.cos(phi),0,Math.sin(phi)),S=V(-D.z,0,D.x);
   const len=(3.11+2.16*hash(k,a.seed,seed+14)),bow=1.4+.83*hash(a.seed,k,seed+15),fall=.9+2.05*hash(k,a.seed,seed+16);
   const frond=t=>crown.clone().addScaledVector(D,len*t).add(V(0,bow*Math.sin(t*Math.PI*.91)-fall*t*t,0));
   for(let i=1;i<=9;i++){
    const p=i/10,R=frond(p),U=frond(p+.071),spread=(.14+.82*Math.sin((p+.14)*Math.PI))*len*.24;
    for(const b of [-1,1]){
     const tip=frond(p+.147).addScaledVector(S,b*spread).add(V(0,-.29-.38*p,0)),near=R.clone().lerp(tip,.44).add(V(0,.088,0));
     const c=tone[(i+k)%3+3].clone().multiplyScalar(.66+.32*hash(a.seed+k,i,seed+17));
     f(R,near,tip,U,c);leaves++;
    }
   }
  }
 }
 const G=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 G.computeVertexNormals();softenRockNormals(G,.87,.62);G.computeBoundingSphere();const mesh=new T.Mesh(G,mat);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 return {root,receipt:{palms:selected.length,frondLeaflets:leaves,clusterSites:clusters.length,draws:1},dispose(){G.dispose();}};
}
