import * as T from 'three';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
import {hash,groundAtWalk,WATER} from './world.mjs';
const tau=Math.PI*2,Y=new T.Vector3(0,1,0),V=(x,y,z)=>new T.Vector3(x,y,z);
const bark=new T.Color('#6d5242'),loam=new T.Color('#74583e'),leaf=new T.Color('#63794d'),newLeaves=new T.Color('#8d9b5a');
let cached;
export function saltglassGroveSites(){
 if(cached)return cached;
 const down=[];
 for(let j=-130;j<=130;j++)for(let i=-77;i<=77;i++){
  const u=(i+(hash(i,j,51037)-.5)*.87)*16.5,v=(j+(hash(i,j,51039)-.5)*.87)*14.5;
  if(Math.abs(v+620)<41&&(u> -540&&u<430))continue;
  const p=saltglassSeat(u,v),h=groundAtWalk(p.x,p.z);
  if(h<WATER-.45||h>WATER+2.35)continue;
  if(hash(i,j,51041)>.50+.21*Math.sin(u*.007-v*.004))continue;
  const s=Math.hypot(groundAtWalk(p.x+3.2,p.z)-h,groundAtWalk(p.x,p.z+3.2)-h)/3.2;
  if(s>.37)continue;
  const size=.63+.63*hash(i,j,51043),yaw=hash(j,i,51047)*tau;
  down.push({...p,h,size,yaw,i,j});
 }
 return cached=down;
}
export function buildSaltglassMangroves(){
 const sites=saltglassGroveSites(),anchor=saltglassSeat(0,0),root=new T.Group();
 root.name='Saltglass red mangrove belt';root.position.set(anchor.x,0,anchor.z);
 const cylinder=new T.CylinderGeometry(.39,.53,1,6),crown=new T.IcosahedronGeometry(1,1),lite=new T.IcosahedronGeometry(1,0);
 const material=new T.MeshStandardMaterial({roughness:.92}),foliage=new T.MeshStandardMaterial({roughness:.85,side:T.DoubleSide});
 const groups=new Map(),o=new T.Object3D(),q=new T.Quaternion();
 let target;
 const grounded=(x,z)=>groundAtWalk(x,z);
 function beam(a,b,th,tone){
  const s=b.clone().sub(a);target.wood.push({at:a.clone().lerp(b,.5),s:V(th,s.length(),th),r:q.setFromUnitVectors(Y,s.normalize()).clone(),tone});
 }
 function canopy(bank,at,s,r,tone){bank.push({at,s,r:new T.Quaternion().setFromAxisAngle(Y,r),tone});}
 for(const a of sites){
  const bx=Math.floor(a.x/768),bz=Math.floor(a.z/768),id=bx+':'+bz;
  if(!groups.has(id))groups.set(id,{x:bx*768+384,z:bz*768+384,wood:[],leaves:[],sails:[]});
  target=groups.get(id);
  const site=V(a.x-anchor.x,a.h,a.z-anchor.z),sw=.72*Math.sin(a.yaw),cw=.72*Math.cos(a.yaw),k=a.size;
  const elbow=site.clone().add(V(sw*.88*k,2.15*k,cw*.88*k)),top=site.clone().add(V(sw*1.04*k,5.25*k,cw*1.04*k));
  beam(site.clone().add(V(0,-.36,0)),elbow,.40*k,bark);beam(elbow,top,.30*k,bark);
  for(let j=0;j<5;j++){
   const b=a.yaw+j*tau/5,dx=Math.cos(b),dz=Math.sin(b),r=k*(1.4+.5*hash(j,a.i,56818)),g=grounded(a.x+r*dx,a.z+r*dz);
   const f=site.clone().add(V(r*dx,g-a.h-.16,r*dz)),toe=f.clone().add(V(-r*dx*.30,.41*k,-r*dz*.30));
   beam(f,toe,.17*k,loam);beam(toe,elbow,.20*k,bark);
  }
  for(let j=0;j<6;j++){
   const b=j*tau/6+a.yaw,dx=Math.sin(b),dz=Math.cos(b),r=(1.1+hash(a.j,j,85510))*k;
   const tip=top.clone().add(V(r*dx,(.22-.37*hash(j,a.i,77636))*k,r*dz));
   beam(elbow,tip,.13*k,bark);
   if(j%2===0)canopy(target.leaves,tip,V(1.53*k,1.06*k,1.54*k),b,leaf.clone().lerp(newLeaves,hash(a.i+j,a.j,28675)*.71));
  }
  canopy(target.sails,top,V(3.26*k,1.86*k,2.83*k),a.yaw,leaf.clone().lerp(newLeaves,hash(a.i,a.j,84032)*.54));
 }
 function bake(g,m,stuff){
  const mesh=new T.InstancedMesh(g,m,stuff.length);
  stuff.forEach(({at,s,r,tone},i)=>{o.position.copy(at);o.scale.copy(s);o.quaternion.copy(r);o.updateMatrix();
   mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,tone);});
  mesh.castShadow=mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);return mesh;
 }
 const regions=[...groups.values()].map(a=>({x:a.x,z:a.z,
  detail:[bake(cylinder,material,a.wood),bake(crown,foliage,a.leaves)],
  low:bake(lite,foliage,a.sails)}));
 let visibleDetailed=0;
 return {root,receipt:{trees:sites.length,roots:sites.length*5,closeCrowns:sites.length*3,aerialCrowns:sites.length,clusterGroups:regions.length},
  useFar(flag,x,z){
   visibleDetailed=0;
   for(const a of regions){
    const close=!flag&&Math.hypot(a.x-x,a.z-z)<530;
    a.detail.forEach(m=>m.visible=close);a.low.visible=!close;
    if(close)visibleDetailed++;
   }
  },
  get visibleDetailed(){return visibleDetailed;},
  dispose(){for(const a of regions)[...a.detail,a.low].forEach(m=>m.dispose());[cylinder,crown,lite,material,foliage].forEach(x=>x.dispose());}};
}
