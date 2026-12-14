import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
const Y=new T.Vector3(0,1,0),blue=new T.Color('#435d68'),limestone=new T.Color('#a59373');
export function buildIvoryRimMarks(path){
 const root=new T.Group();root.name='Ivory Gorge · indigo rim survey waymarks';
 const start=path.points[0];root.position.set(start.x,0,start.z);
 const seeds=[];let travelled=0,next=19;
 for(let i=1;i<path.points.length;i++){
  const a=path.points[i-1],b=path.points[i],dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz);
  for(;next<travelled+l;next+=23){
   const j=seeds.length,part=(next-travelled)/l,side=(j%6===3?-1:1)*3.9;
   const x=a.x+dx*part+dz/l*side,z=a.z+dz*part-dx/l*side,y=groundAtWalk(x,z);
   // Keep posts away from every other leg at tight switchbacks.
   if(path.points.some((q,k)=>{if(!k)return false;const p=path.points[k-1],vx=q.x-p.x,vz=q.z-p.z,
    t=Math.max(0,Math.min(1,((x-p.x)*vx+(z-p.z)*vz)/(vx*vx+vz*vz)));return Math.hypot(x-p.x-t*vx,z-p.z-t*vz)<1.8;}))continue;
   seeds.push({x,y,z,dir:Math.atan2(dx,dz),j});
  }
  travelled+=l;
 }
 const stone=new T.CylinderGeometry(.125,.255,1,6),cloth=new T.PlaneGeometry(.55,.79,4,5),mat=new T.MeshStandardMaterial({roughness:.89}),
  tint=new T.MeshStandardMaterial({roughness:.95,side:T.DoubleSide});
 const a=cloth.attributes.position;
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i);
  a.setZ(i,.057*Math.sin(x*7.5+y*5.2)+.035*Math.sin(y*10.5-x));
  if(y<-.3)a.setY(i,y- .12*(1-Math.abs(x)/.275));
 }
 cloth.computeVertexNormals();
 const posts=new T.InstancedMesh(stone,mat,seeds.length),pennants=new T.InstancedMesh(cloth,tint,seeds.length),pose=new T.Object3D();
 seeds.forEach(({x,y,z,dir,j},i)=>{
  const r=hash(j,701,574721),h=1.65+.28*r;
  pose.position.set(x-start.x,y+h*.42,z-start.z);pose.rotation.set(.09*(r-.5),dir,0);pose.scale.set(1,h,1);pose.updateMatrix();
  posts.setMatrixAt(i,pose.matrix);posts.setColorAt(i,limestone.clone().multiplyScalar(.68+.37*r));
  pose.position.set(x-start.x+.28*Math.cos(dir),y+h- .49,z-start.z-.28*Math.sin(dir));pose.rotation.setFromQuaternion(new T.Quaternion().setFromAxisAngle(Y,dir+.17));
  pose.scale.set(1,1,1);pose.updateMatrix();pennants.setMatrixAt(i,pose.matrix);pennants.setColorAt(i,blue.clone().multiplyScalar(.64+.46*r));
 });
 posts.castShadow=posts.receiveShadow=pennants.castShadow=pennants.receiveShadow=true;
 posts.computeBoundingSphere();pennants.computeBoundingSphere();root.add(posts,pennants);
 return {root,cairns:seeds.length,dispose(){posts.dispose();pennants.dispose();stone.dispose();cloth.dispose();mat.dispose();tint.dispose();}};
}
