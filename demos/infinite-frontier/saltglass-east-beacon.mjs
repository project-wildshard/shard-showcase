import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {saltglassSeat,saltglassLocal,SALTGLASS} from './saltglass-archipelago-field.mjs';
const site={u:475,v:-598},rise=28.78;
export const saltglassBeacon=saltglassSeat(site.u,site.v);
const tau=2*Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z);
const palette=['#877374','#a38c80','#d4bd9c','#bf9e83','#684d45','#817f62','#a79467'].map(c=>new T.Color(c));
const M=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
const brass=new T.MeshStandardMaterial({vertexColors:true,roughness:.46,metalness:.50,side:T.DoubleSide});
function baked(mat){
 const pos=[],col=[],normal=[];
 function tri(a,b,c,t){
  const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
  for(const p of [a,b,c]){pos.push(...p.toArray());col.push(...t.toArray());normal.push(...n.toArray());}
 }
 const face=(a,b,c,d,t)=>{tri(a,b,c,t);tri(a,c,d,t);};
 function mesh(name){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('normal',new T.Float32BufferAttribute(normal,3)).setAttribute('color',new T.Float32BufferAttribute(col,3));
  g.computeBoundingSphere();const out=new T.Mesh(g,mat);out.name=name;out.castShadow=out.receiveShadow=true;return out;
 }
 return {tri,face,mesh};
}
export function saltglassBeaconClear(x,z){
 const a=saltglassLocal(x,z);return Math.hypot(a.u-site.u,a.v-site.v)>5.9;
}
export function buildSaltglassEastBeacon(){
 const root=new T.Group();root.position.set(saltglassBeacon.x,0,saltglassBeacon.z);root.rotation.y=SALTGLASS.yaw;
 root.name='Saltglass East Spit navigational beacon';
 const seam=baked(M),copper=baked(brass),g=(u,v)=>{const p=saltglassSeat(site.u+u,site.v+v);return groundAtWalk(p.x,p.z);};
 const base=Math.max(g(5,0),g(-5,0),g(0,5),g(0,-5)),side=15;
 let placed=0;
 const P=(a,r,y)=>V(Math.cos(a)*r,y,Math.sin(a)*r);
 for(let i=0;i<34;i++){
  const s=i/34,e=(i+1)/34,r=5.70-2.87*s**.72,R=5.70-2.87*e**.72,t=i%2===0?.21:0;
  for(let k=0;k<side;k++){
   const a=k*tau/side+t,b=(k+1)*tau/side+t-.015,
    y=base+i*.608,z=base+(i+1)*.608-.018;
   const hue=(i<4?0:i>28?1:2+((i>>2)+k)%2);
   seam.face(P(a,r,y),P(b,r,y),P(b,R,z),P(a,R,z),palette[hue].clone().multiplyScalar(.79+.26*hash(k,i,895417)));placed++;
  }
 }
 // Grounded basalt sill avoids floating on the sloping dune.
 for(let k=0;k<side;k++){
  const a=k*tau/side,b=(k+1)*tau/side,r=5.78,p=P(a,r,0),q=P(b,r,0);
  p.y=g(p.x,p.z)-.20;q.y=g(q.x,q.z)-.20;
  seam.face(p,q,P(b,r,base+.23),P(a,r,base+.23),palette[0]);
 }
 const mount=base+20.42,lanternY=mount+2.64;
 for(let i=0;i<side;i++){
  const a=i*tau/side,b=(i+1)*tau/side,step=palette[1].clone().multiplyScalar(.82+.16*hash(i,92,1568));
  seam.face(P(a,3.94,mount),P(b,3.94,mount),P(b,4.10,mount+.22),P(a,4.10,mount+.22),step);
  seam.face(P(a,4.10,mount+.22),P(b,4.10,mount+.22),P(b,4.07,mount+.62),P(a,4.07,mount+.62),palette[4]);
 }
 for(let i=0;i<10;i++){
  const a=i*tau/10,b=(i+1)*tau/10-.039,y=mount+.6;
  for(const r of [2.5,2.76])
   copper.face(P(a,r,y),P(a+.069,r,y),P(a+.069,r,y+4.0),P(a,r,y+4.0),palette[6]);
  for(const [s,t] of [[.55,.71],[3.76,3.99]])
   copper.face(P(a,2.76,y+s),P(b,2.76,y+s),P(b,2.76,y+t),P(a,2.76,y+t),palette[4]);
 }
 const pieces=[[0,3.27],[1.43,2.05],[3.32,.73],[3.84,.32]];
 for(let i=0;i<20;i++)for(let j=1;j<pieces.length;j++){
  const a=i*tau/20,b=(i+1)*tau/20,[s,r]=pieces[j-1],[t,R]=pieces[j],y=mount+4.52;
  copper.face(P(a,r,y+s),P(b,r,y+s),P(b,R,y+t),P(a,R,y+t),palette[5].clone().multiplyScalar(.69+.28*hash(i,j,58015)));
 }
 const lamp=new T.Mesh(new T.SphereGeometry(.57,18,10),new T.MeshBasicMaterial({color:'#ffe4a7'}));lamp.position.y=lanternY;
 const lit=new T.Group();lit.position.y=lanternY;
 const lampShell=new T.Mesh(new T.CylinderGeometry(.74,.91,1.85,14,1,true, -.68,1.36),
  new T.MeshStandardMaterial({color:'#b69666',roughness:.5,metalness:.5,side:T.DoubleSide}));lit.add(lampShell);
 const g0=seam.mesh('Weathered chalk masonry'),g1=copper.mesh('Worked brass lantern room and verdigris cap');
 const sweep=new T.SpotLight('#ffcc91',0,375,.224,.74,1.52);
 sweep.position.y=lanternY;sweep.target.position.set(35,lanternY-8,110);root.add(sweep,sweep.target);
 const light=new T.PointLight('#ffb46a',0,22,2);light.position.y=lanternY+.18;
 root.add(g0,g1,lamp,lit,light);
 return {root,receipt:{height:rise,stones:placed,rootHeight:base,lampAltitude:lanternY},
  tick(t,{blue=false}={}){
   const a=t*.39;
   lit.rotation.y=a;light.intensity=blue?12+7*Math.sin(a)**2:0;
   sweep.intensity=blue?3500:0;
   sweep.target.position.set(Math.sin(a)*290,lanternY-47,Math.cos(a)*290);
  },
  dispose(){for(const x of [lamp,lampShell]){x.geometry.dispose();x.material.dispose();}g0.geometry.dispose();g1.geometry.dispose();}};
}
